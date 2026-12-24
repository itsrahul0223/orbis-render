# draft scene lengths from the script text alone, used until every voice part is recorded
import json,sys
from pathlib import Path
sys.path.insert(0,str(Path(__file__).parent)); import scenes
D=Path('/mnt/project-files/channels/orbis/ep14/script'); X=[]
for k,l,rate in ((0,'en',14.6),(1,'hi',13.0)):
    t=(D/f'script_{l}.txt').read_text(); p=[]; q=0
    for c in scenes.S: q=t.find(c[k],q); p.append(q); q+=1
    p.append(len(t)); X.append([(b-a)/rate for a,b in zip(p,p[1:])])
T=0; st=[]
for a,b in zip(*X): st.append(round(T,3)); T+=max(a,b,1.4)
json.dump({'starts':st,'total':round(T+2.5,3)},open('/home/user/orbis-render/src/ep14/timing.json','w')); print('total',T,'longest',sorted(((round(max(a,b),1),i) for i,(a,b) in enumerate(zip(*X))))[-14:])
