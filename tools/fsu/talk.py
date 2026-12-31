# talk.py EP : talking-pets builder. /tmp/stEP/{lines.json,ep.py,*.mp4} -> src/fsuEP + public/fsuEP + mix.wav
import json,sys,os,re,shutil,subprocess
EP=sys.argv[1];D=f'/tmp/st{EP}/';R='/home/user/orbis-render';P=f'{R}/public/fsu{EP}/';S=f'{R}/src/fsu{EP}/'
os.makedirs(P,exist_ok=True);os.makedirs(S,exist_ok=True)
L=json.load(open(D+'lines.json'));A=lambda i,k=0:round(L[i]['words'][k]['s'] if k else L[i]['a'],2);B=lambda i:L[i]['b'];END=round(L[-1]['b']+.9,2)
C={'A':A,'B':B,'END':END};exec(open(D+'ep.py').read(),C)
def dur(f): return float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',D+f]))
ratio={};used=[]
segs=C['SEGS']
for s in segs:
    out=[];c=s['cuts']
    for k,x in enumerate(c):
        t,fl,a,b,p,q,z=x[:7];ex=x[7] if len(x)>7 else {}
        nt=c[k+1][0] if k+1<len(c) else s['b'];assert nt>t,(fl,t,nt)
        rate=round(min(1.3,max(.45,(b-a)/(nt-t))),3);e=a+rate*(nt-t);fn=fl+'.mp4'
        if fn not in ratio:
            w,h=map(int,subprocess.check_output(['ffprobe','-v','error','-select_streams','v','-show_entries','stream=width,height','-of','csv=p=0',D+fn]).decode().split(',')[:2]);ratio[fn]=w/h;shutil.copy(D+fn,P+fn)
        assert e<=dur(fn)+.03,(fn,a,e)
        for g,u,v in used: assert not(g==fl and a<v-.05 and u<e-.05),('REPLAY',fl,a,round(e,2),u,v)
        used.append((fl,a,e));print(s['num'],fl,t,round(nt-t,2),'src',a,round(e,2),'x',rate)
        out.append(dict(t=t,file=fn,**{'from':a},rate=rate,p=p,q=q,z=z,**ex))
    s['cuts']=out
for nm,fl,t in C['STILLS']: subprocess.run(['ffmpeg','-v','error','-y','-ss',str(t),'-i',D+fl+'.mp4','-frames:v','1','-q:v','2',P+nm+'.jpg'],check=True)
shutil.copy(R+'/public/fsu15/qr.png',P+'qr.png')
lines=[]
for l in L:
    x=dict(who=l['who'],a=l['a'],b=l['b'],words=l['words'],**C['BUB'].get(l['i'],{}));lines.append(x)
ep=dict(dir=f'fsu{EP}',end=END,small='',big='',hookBig=C['HOOK'],lines=lines,segs=segs,out=C['OUT'],punch=C['PUNCH'],qr=C['QR'],mid=C['MID'],confetti=C['CONF'],ratio=ratio)
json.dump(ep,open(S+'ep.json','w'),ensure_ascii=False);json.dump(C['THUMB'],open(S+'thumb.json','w'),ensure_ascii=False)
open(S+f'Fsu{EP}.tsx','w').write(f"import React from 'react';\nimport {{Talk, TalkThumb}} from '../fsutalk/Talk';\nimport ep from './ep.json';\nimport th from './thumb.json';\nexport const FSU{EP}_TOTAL = Math.round(ep.end * 30);\nexport const Fsu{EP}: React.FC = () => <Talk ep={{ep as any}} />;\nexport const FsuThumb{EP}: React.FC = () => <TalkThumb d={{th as any}} />;\n")
rp=R+'/src/Root.tsx';r=open(rp).read();n=EP
if f'Fsu{n},' not in r:
    r=f"import {{Fsu{n}, FSU{n}_TOTAL, FsuThumb{n}}} from './fsu{n}/Fsu{n}';\n"+r
    r=r.replace('<Composition id="FsuThumb24"',f'<Composition id="FsuThumb{n}" component={{FsuThumb{n}}} width={{1080}} height={{1920}} fps={{30}} durationInFrames={{1}} />\n    <Composition id="Fsu{n}" component={{Fsu{n}}} width={{1080}} height={{1920}} fps={{30}} durationInFrames={{FSU{n}_TOTAL}} />\n    <Composition id="FsuThumb24"');open(rp,'w').write(r)
m=open('/tmp/st31/mix.py').read().replace('fsu31','fsu'+n).replace('/tmp/st31/',D).replace('v31r',f'v{n}r').replace('pre31','pre'+n)
m=m.replace("end=w[-1]['e']+1.3",f'end={END}').replace("w=json.load(open(repo+'/public/fsu%s/words.json'))"%n,'w=[]').replace('w[-1]','w')
a=m.index('for c in [');e=m.index('out=np.clip(out,-1,1)')
cards=[x['t'] for s in segs if s.get('card') for x in s['card']['ev']]
b=[s['a'] for s in segs[1:]]+[C['OUT']['a']]
extra='''def buzz():
    x=tt(0.45); return np.sign(np.sin(2*np.pi*140*x))*np.exp(-x*5)*0.5+np.sign(np.sin(2*np.pi*98*x))*np.exp(-x*5)*0.4
def sad():
    o=np.zeros(int(1.3*SR))
    for i,fq in enumerate([311,294,277,233]):
        x=tt(0.34 if i<3 else 0.6); s=np.sin(2*np.pi*fq*x+2.5*np.sin(2*np.pi*6*x)*(i==3))+0.4*np.sin(4*np.pi*fq*x); j=int(i*0.22*SR); o[j:j+len(s)]+=(s*np.exp(-x*4))[:len(o)-j]
    return o
def riser(d=1.0):
    x=tt(d); return np.sin(2*np.pi*(200*x+350*x*x/d))*(x/d)**2
def tada():
    x=tt(1.0); return sum(np.sin(2*np.pi*q*x) for q in(523,659,784,1046))*np.exp(-x*3.5)*0.5
'''
m=m[:a]+extra+f'''for c in {b}: add(c-0.22,whoosh(),0.55); add(c,thud(),0.5)
for c in {C['PUNCH']}: add(c,thud(),0.7)
for c in {cards}: add(c,ding(1046),0.16)
for c in {C['SFX'].get('buzz',[])}: add(c,buzz(),0.16)
for c in {C['SFX'].get('sad',[])}: add(c,sad(),0.13)
for c in {C['SFX'].get('riser',[])}: add(c,riser(),0.16)
for c in {C['SFX'].get('tada',[])}: add(c,tada(),0.16)
for c in {[round(l['a'],2) for l in L if l['who']!='N']}: add(c-.03,pop(),0.22)
for c in {[round(C['OUT']['fol']+.45,2)]}: add(c,pop(),0.4); add(c+.08,ding(),0.15)
'''+m[e:]
open(D+'mix.py','w').write(m);subprocess.run(['python3',D+'mix.py',R],check=True);print('FRAMES',round(END*30))
