# scene starts and padded audio: each sentence gets the longer of its English and Hindi length
import json,re,subprocess
V='/mnt/project-files/channels/orbis/ep12/voice/'
EN=[0,4.3,7.4,11,15.1,16.9,20.7,22.2,25.6,32.7,36.3,41.9,44.2,47,53.3,56.5,60.4,65.4,69.4,72.4,74.4,76,80.2,85.4,88.1,90.5,93.3,96.9,101,102.8,104.7,110.9,113.8,117.9,123.4,126.7,130.1,133.8,136,140.2,144.3,149.2,153,158,161.6,166.4,169.8,173.4,174.9,179.5,181.4,185.7,187.8,193.7,199.3,201.2,204.1,207.7,211.7,215.1,217.7,220.2,221.9,226.1,228.4,232.6,234.7,243.1,246.7,250.9,254.7,257.3,264.6,267.6,270.2,273.7,278.4,281.6,286.3,290,293.3,295.3,297.1,302.8,307.3,310.5,314.7,317.9,322.5,325.4,329.3,331.5,332.7,334.9,338.6,341.2,347,351,352.2,356.5,358.7,363.9,370.7]
HI=[0,5,8,12.2,15.4,17.3,21.3,23.3,27.7,33.7,36.8,42.3,44.6,47.8,54.1,58,62.5,67.5,71.6,74.2,75.8,78.6,82.8,86.2,89.1,91,94.5,97.4,101.4,103.5,105.8,110.3,112.6,116.6,122.4,126.7,129.1,133,135,138,142.4,146.6,150.4,154.9,157.9,163.2,166.8,170.6,173,176.4,178.7,182.7,184.9,189.8,194.8,197.1,200.1,204.3,209.2,212.1,214.6,217.8,219.5,224.1,227.2,231.4,233.2,241.1,245.6,248.5,251.5,254.6,262.4,264.9,267.2,270.6,274.5,276.8,282.5,285.5,289,290.3,292.7,297.8,302.4,305.4,310.4,314.4,319.5,322,325.1,326.6,327.8,330.3,333.2,335,341.2,345.2,346.8,349.9,351.2,356,363.5]
assert len(EN)==len(HI)==103,(len(EN),len(HI))
def dur(f): return float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f],capture_output=True,text=True).stdout)
miss=[]
def snap(f,ts):
    e=subprocess.run(['ffmpeg','-i',f,'-af','silencedetect=n=-36dB:d=0.1','-f','null','-'],capture_output=True,text=True).stderr
    s=[float(x) for x in re.findall(r'silence_start: ([\d.]+)',e)]; z=[float(x) for x in re.findall(r'silence_end: ([\d.]+)',e)]
    out=[0.0]
    for t in ts[1:]:
        c=[(abs(b-t),(a+b)/2) for a,b in zip(s,z) if abs(b-t)<0.75]
        if not c: miss.append((f[-6:],t))
        out.append(min(c)[1] if c else t-0.1)
    return out+[dur(f)]
en=snap(V+'voice_en.mp3',EN); hi=snap(V+'voice_hi.mp3',HI)
for l,x in (('en',en),('hi',hi)): assert all(b>a for a,b in zip(x,x[1:])),(l,[(i,a,b) for i,(a,b) in enumerate(zip(x,x[1:])) if b<=a])
bad={i for i in range(1,103) if any(abs((EN if f.startswith('en') else HI)[i]-t)<1e-6 for f,t in miss)}
groups=[];i=0
while i<103:
    j=i+1
    while j<103 and j in bad: j+=1
    groups.append((i,j)); i=j
T=0.0; starts=[]; pc={'en':[],'hi':[]}
for i,j in groups:
    le,lh=en[j]-en[i],hi[j]-hi[i]; L=max(le,lh)
    for k in range(i,j): starts.append(T+L*((en[k]-en[i])/le+(hi[k]-hi[i])/lh)/2)
    pc['en'].append((en[i],en[j],L)); pc['hi'].append((hi[i],hi[j],L)); T+=L
total=T+2.5
for lang,p in pc.items():
    n=len(p); fc=f'[0]asplit={n}'+''.join(f'[i{k}]' for k in range(n))+';'+''.join(f'[i{k}]atrim={a:.3f}:{b:.3f},asetpts=N/SR/TB,apad=whole_dur={L:.3f}[o{k}];' for k,(a,b,L) in enumerate(p))+''.join(f'[o{k}]' for k in range(n))+f'concat=n={n}:v=0:a=1,apad=whole_dur={total:.3f},loudnorm=I=-14:TP=-1.5'
    subprocess.run(['ffmpeg','-v','error','-y','-i',V+f'voice_{lang}.mp3','-filter_complex',fc,'-ar','48000','-b:a','192k',V+f'synced_{lang}.mp3'],check=True)
json.dump({'starts':[round(x,3) for x in starts],'total':round(total,3)},open('src/ep12/timing.json','w'))
ls=[(round(b-a,1),i) for i,(a,b) in enumerate(zip(starts,starts[1:]+[T]))]
d=[(round((b-a)-(y-x),1),g[0]) for (a,b,_),(x,y,_),g in zip(pc['en'],pc['hi'],groups)]
print('total',total,'no-gap',miss,'\nlongest',sorted(ls)[-8:],'shortest',sorted(ls)[:6],'\nEN-HI diff',sorted(d)[:5],sorted(d)[-5:])
