# scene starts from word timings: script text is aligned to the heard words, cue phrases snap to the nearest pause,
# and each scene gets the longer of its English and Hindi length
import json,re,subprocess,sys
import numpy as np
from pathlib import Path
V=Path('/tmp/w/v13'); E=Path('/mnt/project-files/channels/orbis/ep13'); H=Path(__file__).parent
cues=[l.split('|') for l in (H/'cues.txt').read_text().strip().split('\n')]
TR=str.maketrans('','')
MAP={'India':'इंडिया','Iran':'इरान','Oman':'ओमान','LPG':'एलपीजी'}
def chunks(lang):
    ps=[p.strip() for p in (E/f'script/script_{lang}.txt').read_text().split('\n\n') if p.strip()]; o=[];c=''
    for p in ps:
        if c and len(c)+len(p)+2>(1500 if lang=='en' else 1800): o.append(c); c=p
        else: c=(c+'\n\n'+p).strip()
    return o+[c]
def norm(s): return ''.join(ch for ch in s.lower() if ch.isalnum() or '\u0900'<=ch<='\u097f')
def dur(f): return float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',str(f)],capture_output=True,text=True).stdout)
def align(a,b):   # global char alignment, returns map position in a -> position in b
    n,m=len(a),len(b); INF=1e9; prev=[j*.6 for j in range(m+1)]; bt=[bytearray(m+1) for _ in range(n+1)]; bt[0]=bytearray([2]*(m+1))
    for i in range(1,n+1):
        cur=[i*.6]+[0]*m; r=bt[i]; r[0]=1; ai=a[i-1]
        for j in range(1,m+1):
            d=prev[j-1]+(0 if ai==b[j-1] else 1); u=prev[j]+.6; l=cur[j-1]+.6
            if d<=u and d<=l: cur[j]=d
            elif u<=l: cur[j]=u; r[j]=1
            else: cur[j]=l; r[j]=2
        prev=cur
    p=[0]*(n+1); i,j=n,m
    while i or j:
        p[i]=j; k=bt[i][j]
        if i and j and k==0: i-=1;j-=1
        elif i and (k==1 or not j): i-=1
        else: j-=1
    return p,prev[m]/n
def quiet(f):  # loudness every 10 ms, smoothed over 90 ms
    x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',str(f),'-f','s16le','-ac','1','-ar','16000','-'],capture_output=True).stdout,np.int16).astype(np.float32)
    n=len(x)//160; r=np.sqrt((x[:n*160].reshape(n,160)**2).mean(1)+1); return np.convolve(20*np.log10(r),np.ones(9)/9,'same')
def starts(lang):
    k=0 if lang=='en' else 1; off=0.; out=[]; ci=0; offs=[]; sil=[]; flags=[]
    for n,c in enumerate(chunks(lang)):
        Q=quiet(V/f'{lang}-part{n:02d}.wav'); J=json.loads((V/f'{lang}-part{n:02d}.json').read_text()); a='';t=[]
        b='';
        for s,e,w in J['words']:
            x=norm(w); b+=x; t+=[s+(e-s)*q/max(1,len(x)) for q in range(len(x))]
        t.append(J['dur']); A=norm(c); p,err=align(A,b); print(lang,n,'mismatch %.2f'%err)
        pos=0
        while ci<len(cues):
            q=norm(cues[ci][k]); f=A.find(q,pos)
            if f<0: break
            x=t[min(p[f],len(t)-1)]; lo=max(0,int((x-.7)*100)); hi=min(len(Q),int((x+.3)*100)); w=np.arange(lo,hi)/100
            y=0. if f==0 else float(w[np.argmin(Q[lo:hi]+14*np.abs(w-(x-.1)))])
            if f and Q[int(y*100)]>np.percentile(Q,30): flags.append((lang,ci,cues[ci][0],round(x+off,1)))
            out.append(off+y); pos=f+1; ci+=1
        off+=J['dur']
    assert ci==len(cues),(lang,ci,cues[ci]); return out+[off],flags
if __name__=='__main__':
    for l in ('en','hi'):
        fs=sorted(V.glob(f'{l}-part*.wav')); (V/f'{l}.txt2').write_text(''.join(f"file '{f}'\n" for f in fs)); subprocess.run(['ffmpeg','-v','error','-y','-f','concat','-safe','0','-i',str(V/f'{l}.txt2'),'-c','copy',str(V/f'voice_{l}.wav')],check=True)
    en,f1=starts('en'); hi,f2=starts('hi'); print('no pause near:',f1+f2)
    for l,x in (('en',en),('hi',hi)): print(l,'order problems',[(i,cues[i][0],round(a,1),round(b,1)) for i,(a,b) in enumerate(zip(x,x[1:])) if b-a<.5])
    json.dump({'en':en,'hi':hi},open(V/'starts.json','w')); T=0.;st=[]
    pc={'en':[],'hi':[]}
    for i in range(len(cues)):
        L=max(en[i+1]-en[i],hi[i+1]-hi[i]); st.append(T); pc['en'].append((en[i],en[i+1],L)); pc['hi'].append((hi[i],hi[i+1],L)); T+=L
    total=T+2.5; ls=sorted((round(p[2],1),i) for i,p in enumerate(pc['en'])); print('total',round(total,1),'longest',ls[-14:],'shortest',ls[:6])
    d=sorted((round((p[1]-p[0])-(q[1]-q[0]),1),i) for i,(p,q) in enumerate(zip(pc['en'],pc['hi']))); print('EN-HI',d[:8],d[-6:])
    json.dump({'starts':[round(x,3) for x in st],'total':round(total,3)},open('/home/user/orbis-render/src/ep13/timing.json','w'))
    if 'audio' in sys.argv:
        for l,p in pc.items():
            n=len(p); fc=f'[0]asplit={n}'+''.join(f'[i{k}]' for k in range(n))+';'+''.join(f'[i{k}]atrim={a:.3f}:{b:.3f},asetpts=N/SR/TB,apad=whole_dur={L:.3f}[o{k}];' for k,(a,b,L) in enumerate(p))+''.join(f'[o{k}]' for k in range(n))+f'concat=n={n}:v=0:a=1,apad=whole_dur={total:.3f},loudnorm=I=-14:TP=-1.5:LRA=11[a]'
            subprocess.run(['ffmpeg','-v','error','-y','-i',str(V/f'voice_{l}.wav'),'-filter_complex',fc,'-map','[a]','-ar','48000','-b:a','192k',str(V/f'synced_{l}.mp3')],check=True)
