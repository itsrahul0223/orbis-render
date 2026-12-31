import json,subprocess,re
import numpy as np
O='/tmp/w/v16/orig/';V='/tmp/w/v16/v/'
nm=lambda s:re.sub('[^a-z0-9]','',s.lower())
def rms(f):
    x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-f','s16le','-ac','1','-ar','16000','-'],capture_output=True).stdout,np.int16).astype(float); n=len(x)//160
    return np.convolve(20*np.log10(np.sqrt((x[:n*160].reshape(n,160)**2).mean(1)+1)),np.ones(5)/5,'same')
for p,ph in ((1,'indiaalreadyhad'),(2,'ifyouenjoyseeing'),(5,'becausethatisthe')):
    f=f'en-part{p:02d}'; J=json.load(open(O+f+'.json')); W=J['words']
    h=[i for i in range(len(W)) if ''.join(nm(w[2]) for w in W[i:i+4]).startswith(ph)]
    i=h[1]; t0=W[i-1][1]; t1=W[i][0]; R=rms(O+f+'.wav'); a=int((t0-.3)*100); b=int((t1+.3)*100); q=R[a:b]; quiet=np.where(q<q.min()+6)[0]; cut=(a+quiet[len(quiet)//2])/100
    print(f,h,W[i-1],W[i],'cut',cut,'of',round(J['dur'],1),'quiet dB',round(q.min(),1))
    subprocess.run(['ffmpeg','-v','error','-y','-i',O+f+'.wav','-t',f'{cut:.2f}',V+f+'.wav'],check=True)
    json.dump({'dur':cut,'words':W[:i]},open(V+f+'.json','w'))
