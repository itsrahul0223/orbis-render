a=A
STILLS=[('d1','revenge',10.3),('d2','khusky',6.2),('d3','ycat',23.05),('d4','kpool2',5.2)]
HOOK=[{'t':0,'text':'HE WANTS REVENGE 😈'},{'t':a(1),'text':'3 PETS WHO ARGUE','c':'#fff'}]
card=lambda ev:dict(label='SASS LEVEL',icon='😾',of=5,ev=ev)
SEGS=[
 dict(a=0,b=a(2),num=0,name='',emoji='',who='Vengeance Meow, Nick T',bg='#7a2a12',cuts=[
  (0,'revenge',5.2,7.15,.5,.5,1,{'split':[dict(p=.15,q=.42,z=1.45),dict(p=.78,q=.5,z=1.45)]}),
  (a(1),'kpool2',3.55,4.2,.5,.4,1.05,{'who':'Relaxin Country Vibes'}),(a(1)+.72,'ycat',29.0,29.7,.55,.45,1.3,{'who':'BrooklynStray'}),(a(1)+1.44,'khusky',16.6,17.4,.5,.3,1.0,{'who':'Thor The Magnificent'})]),
 dict(a=a(2),b=a(7),num=4,name='POOL DOG',emoji='🐶',who='Relaxin Country Vibes',bg='#0f5f8a',card=card([dict(t=a(3),n=1),dict(t=a(5),n=2),dict(t=a(6),n=3,txt='MOVED IN')]),cuts=[
  (a(2),'kpool2',1.6,3.5,.5,.38,1.0),(a(3),'kpool2',4.3,5.9,.5,.37,1.0),(a(4),'kpool2',7.6,8.6,.5,.52,1.0),(a(5),'kpool2',10.0,11.3,.5,.33,1.3),(a(6),'kpool2',17.2,18.7,.5,.29,1.35)]),
 dict(a=a(7),b=a(10),num=3,name='THE CUSTOMER',emoji='😾',who='BrooklynStray',bg='#6b2f7a',card=card([dict(t=a(8),n=2),dict(t=a(8,5),n=3),dict(t=a(9),n=4,txt='NO TIP TODAY')]),cuts=[
  (a(7),'ycat',1.2,3.1,.42,.62,1.6),(a(8),'ycat',4.0,5.6,.42,.62,1.7),(a(8,5) ,'ycat',22.9,25.3,.5,.45,1.15),(a(9),'ycat',34.8,36.1,.65,.55,1.15,{'shake':True})]),
 dict(a=a(10),b=a(13),num=2,name='THE HUSKY',emoji='🐺',who='Thor The Magnificent',bg='#1d4a7a',card=card([dict(t=a(11),n=3),dict(t=a(11,2),n=5,txt='FULL DRAMA'),dict(t=a(12),n=4,txt='HAS FEELINGS')]),cuts=[
  (a(10),'khusky',21.5,23.6,.5,.28,1.0),(a(11),'khusky',1.8,3.0,.5,.2,1.0),(a(11,2),'khusky',5.4,7.4,.5,.24,1.08,{'shake':True}),(a(12),'khusky',13.4,15.8,.5,.25,1.0)]),
 dict(a=a(13),b=a(20),num=1,name='REVENGE',emoji='😈',who='Vengeance Meow, Nick T',bg='#8a3a10',card=card([dict(t=a(15),n=5,txt='HUMAN: 5 / 5'),dict(t=a(18),n=2,txt='CAT: SHOCKED'),dict(t=a(19),n=5,txt='WAR HAS STARTED')]),cuts=[
  (a(13),'revenge',.3,1.7,.7,.55,1.25),(a(14),'revenge',1.8,3.3,.72,.55,1.7),(a(14,6),'revenge',7.2,9.1,.2,.45,1.35),
  (a(15),'revenge',9.25,10.1,.5,.5,1,{'split':[dict(p=.3,q=.45,z=1.4),dict(p=.84,q=.4,z=1.7)],'shake':True}),
  (a(16),'revenge',13.2,15.2,.8,.45,1.1),(a(17),'revenge',11.0,11.5,.2,.45,1.35,{'shake':True}),(a(18),'revenge',17.0,19.4,.8,.45,1.15),(a(19),'revenge',30.0,31.9,.72,.42,1.15)])]
y1,y2=372,372
BUB={3:dict(x=540,y=365,tail='c',c='#CFF3FF'),5:dict(x=540,y=365,tail='c',c='#CFF3FF'),6:dict(x=540,y=365,tail='c',c='#CFF3FF'),
 8:dict(x=540,y=360,tail='c',c='#F6D9FF',size=54),9:dict(x=540,y=370,tail='r',c='#F6D9FF',shake=True,size=74),
 11:dict(x=540,y=370,tail='c',c='#D9E8FF',shake=True,size=70),12:dict(x=540,y=370,tail='c',c='#D9E8FF',size=54),
 15:dict(x=770,y=640,tail='l',c='#FFD23F',shake=True,size=150),16:dict(x=540,y=1080,up=True,tail='r',c='#FFE3CC',shake=True),17:dict(x=640,y=400,tail='l',c='#FFD23F',size=110),18:dict(x=540,y=1080,up=True,tail='r',size=60,c='#FFE3CC'),19:dict(x=540,y=1100,up=True,tail='r',c='#FFE3CC',size=72)}
OUT=dict(a=a(20),fol=a(20,3),ask='WHO WON? 😂',send='SEND THIS TO YOUR ALARM CLOCK ⏰',credits='Relaxin Country Vibes · BrooklynStray · Thor The Magnificent · Nick T',bg='#8a3a10',tiles=[dict(file='d4.jpg',name='#4 POOL DOG',px=50,py=42,z=1),dict(file='d3.jpg',name='#3 CUSTOMER',px=50,py=45,z=1.6),dict(file='d2.jpg',name='#2 HUSKY',px=50,py=35,z=1),dict(file='d1.jpg',name='#1 REVENGE',px=20,py=50,z=1)])
PUNCH=[a(9),a(11,2),a(15),a(16)]
QR=a(8);MID=a(4);CONF=a(20)
SFX=dict(riser=[a(15)-1.05],buzz=[a(9)+.9],sad=[a(18)+1.4],tada=[a(20)])
THUMB=dict(dir='fsu32',bg='#8a3a10',top='REVENGE! 😈',topSize=150,pics=[dict(file='d1.jpg',px=22,py=45,z=1.0,y=330,h=640),dict(file='d5.jpg',px=78,py=45,z=1.0,y=990,h=640)],bub=[dict(text='MEOW!',x=760,y=480,size=130,c='#FFD23F',tail=10),dict(text='WHAT?!',x=330,y=1110,size=110,c='#fff',tail=80)],foot='PETS WHO ARGUE BACK')
STILLS+=[('d5','revenge',14.0)]
