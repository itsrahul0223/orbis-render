# asm.py EP : cuts the voice requests into lines, pitch-shifts pets, lays them out -> /tmp/stEP/voice.wav + lines.json
import json,sys,re,subprocess,difflib,wave
import numpy as np
EP=sys.argv[1];D=f'/tmp/st{EP}/';SR=48000
exec(open(D+'voice.py').read())   # FX{role:(semitones,tempo)}, GAP{index:seconds before line}, REQ
L=[l.rstrip('\n').split('|') for l in open(f'/tmp/lines{EP}.txt')]
nz=lambda s:re.sub(r'[^a-z0-9]','',s.lower())
clips={}
for k,g in enumerate(REQ):
    idx=[i for i,(r,t) in enumerate(L) if r in g]
    idx=globals().get('ORD',{}).get(k,idx)
    raw=json.load(open(D+f'v/e{EP}_{k}.json'));T=[(i,w) for i in idx for w in L[i][1].split()]
    sm=difflib.SequenceMatcher(None,[nz(w) for i,w in T],[nz(x['w']) for x in raw],autojunk=False);o=[None]*len(T)
    for a,b,c in sm.get_matching_blocks():
        for q in range(c): o[a+q]=raw[b+q]
    for op,a1,a2,b1,b2 in sm.get_opcodes():
        if op=='replace':
            for q in range(a1,a2): o[q]=raw[min(b2-1,b1+(q-a1)*(b2-b1)//(a2-a1))]
        if op!='equal': print(EP,k,op,[w for i,w in T[a1:a2]],[x['w'] for x in raw[b1:b2]],raw[min(b1,len(raw)-1)]['s'])
    subprocess.run(['ffmpeg','-v','error','-y','-i',D+f'v/e{EP}_{k}.wav','-ar',str(SR),'-ac','1',D+f'v/r{k}.wav'],check=True)
    r=wave.open(D+f'v/r{k}.wav');v=np.frombuffer(r.readframes(r.getnframes()),np.int16).astype(np.float32)/32768
    h=int(.01*SR);env=np.array([np.sqrt((v[j:j+h]**2).mean()) for j in range(0,len(v)-h,h)])
    P=[]
    for i in idx:
        ws=[(w,o[j]) for j,(ii,w) in enumerate(T) if ii==i];ok=[x for w,x in ws if x]
        if not ok and i not in globals().get('CUT',{}): print('MISSING',i,L[i]);P.append((i,None,None,ws));continue
        P.append((i,ok[0]['s'],ok[-1]['e'],ws) if ok else (i,0,0,[(w,None) for w,x in ws]))
    if 'CUT' in globals() and any(i in CUT for i in idx):
        P=[(i,*(CUT.get(i) or (s,e)),ws) for i,s,e,ws in P]
    for n,(i,s,e,ws) in enumerate(P):
        pe=P[n-1][2] if n else 0;ns=P[n+1][1] if n+1<len(P) else len(v)/SR
        if i in globals().get('CUT',{}): clips[i]=(k,s,e,[(w,None) for w,x in ws]);continue
        a=int(max(pe,s-.35)*100);b=int(min(ns,e+.6)*100);seg=env[a:b];q=np.where(seg>.012)[0]
        # keep only the energy island(s) from the line
        s2=(a+q[0])/100 if len(q) else s;e2=(a+q[-1]+1)/100 if len(q) else e
        s2=max(s2-.03,0);e2+=.06;clips[i]=(k,s2,e2,ws)
out=[];t=0.06;lines=[]
buf=np.zeros(int(120*SR),np.float32)
for i,(r,tx) in enumerate(L):
    k,s,e,ws=clips[i];st,tp=FX.get(r,(0,1.0));tp*=TEMPO.get(i,1) if 'TEMPO' in globals() else 1
    subprocess.run(['ffmpeg','-v','error','-y','-ss',str(s),'-t',str(e-s),'-i',D+f'v/r{k}.wav','-af',f'rubberband=pitch={2**(st/12)}:tempo={tp}:formant=shifted,afade=t=in:d=0.01,loudnorm=I=-17:TP=-2:LRA=11','-ar',str(SR),'-ac','1',D+'v/tmp.wav'],check=True)
    x=wave.open(D+'v/tmp.wav');c=np.frombuffer(x.readframes(x.getnframes()),np.int16).astype(np.float32)/32768
    q=np.where(np.abs(c)>.01)[0];c=c[max(0,q[0]-480):q[-1]+1900]
    t+=GAP.get(i,.07);d=len(c)/SR;buf[int(t*SR):int(t*SR)+len(c)]+=c
    W=[];n=len(ws)
    kn=[(j,(y['s']-s)/tp) for j,(w,y) in enumerate(ws) if y]
    for j,(w,y) in enumerate(ws):
        a=max(0,(y['s']-s)/tp) if y else (j/n*d);b=(y['e']-s)/tp if y else ((j+1)/n*d);W.append({'w':w,'s':round(t+min(a,d-.1),2),'e':round(t+min(max(b,a+.1),d),2)})
    for j in range(1,n): W[j]['s']=max(W[j]['s'],W[j-1]['s']+.05)
    lines.append({'i':i,'who':r,'a':round(t,2),'b':round(t+d,2),'words':W});print(i,r,round(t,2),round(d,2),tx);t+=d
buf=buf[:int((t+.6)*SR)];o=wave.open(D+'voice.wav','wb');o.setnchannels(1);o.setsampwidth(2);o.setframerate(SR);o.writeframes((np.clip(buf,-1,1)*32767).astype(np.int16).tobytes());o.close()
json.dump(lines,open(D+'lines.json','w'));print('END',round(t+.9,2))
