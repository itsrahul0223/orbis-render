# raw part -> trim to the first script word -> whisper words json; usage: tr15.py <raw dir> <out dir> <script dir> <part ids...>
import sys,json,subprocess,numpy as np,re,difflib
from pathlib import Path
from faster_whisper import WhisperModel
raw,out,scr=map(Path,sys.argv[1:4]); out.mkdir(exist_ok=True)
def chunks(lang):
    ps=[p.strip() for p in (scr/f'script_{lang}.txt').read_text().split('\n\n') if p.strip()]; o=[];c=''
    for p in ps:
        if c and len(c)+len(p)+2>(1500 if lang=='en' else 1800): o.append(c); c=p
        else: c=(c+'\n\n'+p).strip()
    return o+[c]
nm=lambda s:''.join(ch for ch in s.lower() if ch.isalnum() or '\u0900'<=ch<='\u097f')
def pcm(f): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',str(f),'-ac','1','-ar','16000','-f','s16le','-'],capture_output=True).stdout,np.int16).astype(np.float32)/32768
def words(m,x,l,f):   # short pieces cut at pauses, one decoding pass each
    e=subprocess.run(['ffmpeg','-i',str(f),'-af','silencedetect=n=-38dB:d=0.22','-f','null','-'],capture_output=True,text=True).stderr
    S=[float(v) for v in re.findall(r'silence_start: ([\d.]+)',e)]; Z=[float(v) for v in re.findall(r'silence_end: ([\d.]+)',e)]; cuts=[0.0]; D=len(x)/16000
    for s,z in zip(S,Z):
        if (s+z)/2-cuts[-1]>7: cuts.append((s+z)/2)
    W=[]
    for p,q in zip(cuts,cuts[1:]+[D]):
        if q-p<.4: continue
        g,_=m.transcribe(x[int(p*16000):int(q*16000)],language=l,beam_size=1,temperature=0,word_timestamps=True,condition_on_previous_text=False)
        W+=[[p+w.start,p+w.end,w.word] for s in g for w in s.words]
    return W
for a in sys.argv[4:]:
    l,n=a.split(':'); n=int(n); m=WhisperModel('small.en' if l=='en' else 'medium',compute_type='int8',cpu_threads=2)
    x=pcm(raw/f'{l}/part{n:02d}.wav'); W=words(m,x,l,raw/f'{l}/part{n:02d}.wav')
    tgt=nm(' '.join(chunks(l)[n].split()[:7])); best=(0,0)
    for i in range(min(len(W),110)):
        r=difflib.SequenceMatcher(None,nm(''.join(w[2] for w in W[i:i+7])),tgt).ratio()
        if r>best[0]+.02: best=(r,i)
    i=best[1]; cut=max(0,W[i][0]-.12) if i else 0
    if i:   # move the cut into the quietest spot before the first word
        s=int(max(0,W[i][0]-.5)*100); e=int((W[i][0]+.05)*100); rms=[float((x[k*160:k*160+160]**2).mean()) for k in range(s,e)]; cut=(s+int(np.argmin(rms)))/100
    subprocess.run(['ffmpeg','-v','error','-y','-ss',f'{cut:.2f}','-i',str(raw/f'{l}/part{n:02d}.wav'),str(out/f'{l}-part{n:02d}.wav')],check=True)
    W=[[round(s-cut,2),round(e-cut,2),w] for s,e,w in W[i:]]; json.dump({'dur':len(x)/16000-cut,'words':W},open(out/f'{l}-part{n:02d}.json','w'),ensure_ascii=False)
    print(a,'cut',cut,'match %.2f'%best[0],'dur',round(len(x)/16000-cut,1),'|',''.join(w[2] for w in W[:9]),'...',''.join(w[2] for w in W[-7:]),flush=True)
