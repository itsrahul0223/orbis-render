# Orbis signature sting (original synth, no samples). Usage: make_sting.py st.json out.wav
import json, sys, numpy as np
from scipy.signal import oaconvolve
from scipy.io import wavfile
SR=32000; data=json.load(open(sys.argv[1])); total=data['total']; n=int((total+2)*SR); y=np.zeros(n,np.float32)
rng=np.random.default_rng(5); nt=lambda m:440*2**((m-69)/12)
def bell(m,t0,g,dec=2.6):
    i=int(t0*SR); L=int(min(dec*2.2,n/SR-t0)*SR); t=np.arange(L)/SR; s=np.zeros(L)
    for r,a in ((1,1),(2.01,.45),(2.76,.25),(4.07,.12),(5.4,.06)): s+=a*np.sin(2*np.pi*nt(m)*r*t)*np.exp(-t*(1.3+r*0.9)/dec*1.6)
    y[i:i+L]+=(s*np.clip(t/0.004,0,1)*g).astype(np.float32)
def pad(ms,t0,dur,g):
    i=int(t0*SR); L=min(int(dur*SR),n-i); t=np.arange(L)/SR; s=np.zeros(L)
    for m in ms:
        for d in(-.06,0,.07):
            for h in range(1,5): s+=np.sin(2*np.pi*nt(m)*(1+d/100*6)*h*t+rng.uniform(0,6))/h**1.8
    y[i:i+L]+=(s*np.clip(t/(dur*.45),0,1)*np.clip((dur-t)/(dur*.4),0,1)*g*.05).astype(np.float32)
def sub(t0,dur,g):
    i=int(t0*SR); L=int(dur*SR); t=np.arange(L)/SR; f=np.linspace(36,50,L)
    y[i:i+L]+=(np.sin(2*np.pi*np.cumsum(f)/SR)*np.clip(t/(dur*.7),0,1)**2*np.clip((dur-t)/.8,0,1)*g).astype(np.float32)
sub(0,3.2,.5); pad([50,57,62,66,69],0.2,4.3,1.0)
for k,(m,t) in enumerate(((62,.9),(66,1.3),(69,1.7),(74,2.15))): bell(m,t,.22+.03*k,2.2)
bell(50,2.15,.3,3.5); bell(78,2.15,.1,3)
t0=data['endAt']+.3; d=min(9,total-t0)
sub(t0,min(5,d),.4); pad([38,50,57,62,66,69],t0,d,1.2)
for k,(m,t) in enumerate(((74,.4),(69,.95),(66,1.5),(62,2.2),(57,3.0))): bell(m,t0+t,.2,2.6)
bell(50,t0+3.0,.28,4.5)
# short transition accents: chapter cards + long voice pauses (no continuous music)
for t in data.get('sfx',[]):
    i=int((t-.25)*SR); L=int(.9*SR); tt=np.arange(L)/SR
    wh=np.cumsum(rng.standard_normal(L)); wh-=np.convolve(wh,np.ones(64)/64,'same'); wh/=np.abs(wh).max()
    y[i:i+L]+=(wh*np.sin(np.pi*np.clip(tt/.9,0,1))**2*.10).astype(np.float32)
    bell(74,t,.12,1.0)
L=int(2.2*SR); ir=rng.standard_normal(L)*np.exp(-np.arange(L)/SR*2.4); ir/=np.abs(ir).sum()*.35
y=(y*.6+oaconvolve(y,ir)[:n]*.9).astype(np.float32); y/=max(1e-6,np.abs(y).max())/0.8
wavfile.write(sys.argv[2],SR,np.stack([y,y],1)[:int(total*SR)])
