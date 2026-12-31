# original background bed and light accents, made in code (no samples, no licences), then mixed under each voice
import json,re,subprocess,sys
import numpy as np
from pathlib import Path
sys.path.insert(0,str(Path(__file__).parent)); import scenes
SR=48000; V=Path('/tmp/w/v16/v'); T=json.load(open('/home/user/orbis-render/src/ep16/timing.json')); N=int(T['total']*SR); st=T['starts']; R=np.random.default_rng(16)
def lp(x,f):   # gentle low pass by FFT
    X=np.fft.rfft(x); q=np.fft.rfftfreq(len(x),1/SR); return np.fft.irfft(X/(1+(q/f)**4),len(x))
bed=np.zeros((2,N),np.float32); C=12.0   # one chord every 12 s, crossfaded
chords=[(55,110,164.81,220,261.63),(43.65,87.31,174.61,220,261.63),(65.41,130.81,196,246.94,329.63),(49,98,146.83,196,293.66)]
n=int((C+4)*SR); t=np.arange(n)/SR; env=np.clip(t/4,0,1)*np.clip((C+4-t)/4,0,1); env=env*env*(3-2*env)
P=[]
for ch in chords:
    o=[]
    for side in (-1,1):
        x=sum(a*np.sin(2*np.pi*f*(1+side*.0009)*t+k)*(1+.25*np.sin(2*np.pi*(.07+.03*k)*t+side)) for k,(f,a) in enumerate(zip(ch,(1,.7,.32,.26,.16))))
        o.append(x*env)
    P.append(np.array(o,np.float32)*.12)
for k in range(int(T['total']/C)+1):
    a=int(k*C*SR); b=min(N,a+n); bed[:,a:b]+=P[k%4][:,:b-a]
w=int(.7*SR); u=np.arange(w)/w; wh=lp(R.standard_normal(w),900)*np.sin(np.pi*u)**2; wh=wh/np.abs(wh).max()*.10
h=int(1.4*SR); v=np.arange(h)/SR; bo=np.sin(2*np.pi*(48*v+10*(1-np.exp(-v*9))))*np.exp(-v*3.6)*.30
CH=('First, why does India','But not every submarine','India already had','Now change just one','So how do you fire something','It breaks out of','And now, in open air','India did not start','Then came the harder','So is the K Four ready',"Now let's look at",'But this is not the end','So, what is real, and','Because that is the strange'); hits=0
for s,c in zip(st,scenes.S):
    if c[0].startswith(CH) and s>.4: a=int((s-.35)*SR); bed[:,a:a+w]+=wh; hits+=1
    if c[2].startswith('[Num') or 'big' in c[2]: a=int((s+.25)*SR); bed[:,a:a+h]+=bo; hits+=1
f=int(2.5*SR); bed[:,-f:]*=np.linspace(1,0,f); bed[:,:SR]*=np.linspace(0,1,SR)
(V/'bed.f32').write_bytes(bed.T.astype('<f4').tobytes()); subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','2','-i',str(V/'bed.f32'),str(V/'bed.wav')],check=True); (V/'bed.f32').unlink(); print('accents',hits,'peak',np.abs(bed).max())
for l in ('en','hi'):   # voice first, bed about 24 dB under it and ducked while the voice speaks
    subprocess.run(['ffmpeg','-v','error','-y','-i',str(V/f'synced_{l}.mp3'),'-i',str(V/'bed.wav'),'-filter_complex','[0]aresample=48000,pan=stereo|c0=c0|c1=c0,asplit=2[v][k];[1]volume=-13dB[b];[b][k]sidechaincompress=threshold=0.03:ratio=2.5:attack=40:release=500[d];[v][d]amix=inputs=2:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=11[a]','-map','[a]','-ar','48000','-b:a','192k',str(V/f'mix_{l}.mp3')],check=True)
    print(l,subprocess.run(['ffmpeg','-hide_banner','-i',str(V/f'mix_{l}.mp3'),'-af','ebur128','-f','null','-'],capture_output=True,text=True).stderr.split('Summary')[1].split()[3:6])
