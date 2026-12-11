import json
FPS=30
S=json.load(open('/tmp/sent_times.json'))
T=[x['t'] for x in S]
M=dict(hook_timer=0,hook_claim=2,hook_gap=5,hook_q=9,c2=12,math=13,race=17,ledger=22,promise=26,window=27,notmagic=33,problem=35,c4=37,speed=38,ramjet=39,ramjet_need=42,c5=44,scram=45,booster=50,c6=54,doc_pib=55,twenty=58,c6b=60,tests=61,rungs=64,doc_air=69,c7=71,margin=72,heat=76,notflight=80,c8=83,cards=85,hard=90,c9=93,check=94,bm=99,no=101,watch=104,fin=105,src=110)
P=json.load(open('/tmp/plan_v1.json'));sc=P['scenes'];END=P['total']
st=[]
for s in sc:
    if s['id']=='end': st.append(max(T[-1]+14,END/FPS-4.5)*FPS if False else (END/FPS-4.5)*FPS)
    else: st.append(round(T[M[s['id']]]*FPS) if M[s['id']]>0 else 0)
for i in range(1,len(sc)-1):
    mn=150 if sc[i-1]['comp']=='Chapter' else 60
    st[i]=max(st[i],st[i-1]+(mn if sc[i-1]['comp']=='Chapter' else 60))
for i,s in enumerate(sc):
    a=st[i];b=st[i+1] if i+1<len(sc) else END
    r=(b-a)/s['dur']
    s['cues']={k:round(v*r) for k,v in s['cues'].items()}
    s['chips']=[[round(c[0]*r),c[1]] for c in s['chips']]
    s['from_']=int(a);s['dur']=int(b-a)
bad=[(s['id'],s['dur']) for s in sc if s['dur']<60]
print('short:',bad)
json.dump(P,open('src/orb06/plan.json','w'))
