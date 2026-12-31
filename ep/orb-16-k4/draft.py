# rough scene times from text length, only for stills before the voices exist
import sys,json; from pathlib import Path; sys.path.insert(0,str(Path(__file__).parent)); import scenes
n=lambda s:''.join(c for c in s.lower() if c.isalnum() or '\u0900'<=c<='\u097f'); R=[]
for k,l,r in ((0,'en',12.4),(1,'hi',11.6)):
    T=n(open(f'/mnt/project-files/channels/orbis/ep16/script/script_{l}.txt').read()); pos=0;L=[]
    for c in scenes.S:
        f=T.find(n(c[k]),pos); assert f>=0,c[k]; L.append(f); pos=f+1
    L.append(len(T)); R.append([(b-a)/r+.25 for a,b in zip(L,L[1:])])
d=[max(a,b) for a,b in zip(*R)]; st=[];t=0
for x in d: st.append(round(t,3)); t+=x
json.dump({'starts':st,'total':round(t+2.5,3)},open('/home/user/orbis-render/src/ep16/timing.json','w')); print(round(t),[(i,round(x,1),scenes.S[i][0]) for i,x in enumerate(d) if x>7])
