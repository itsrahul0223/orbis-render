a=A
STILLS=[('d1','vet',7.2),('d2','bathb',59.0),('d3','ice',18.0),('d4','lemon',13.0),('d5','ice',17.0)]
HOOK=[{'t':0,'text':"IT KNOWS! 😱"},{'t':a(1),'text':'1-STAR REVIEWS ⭐','c':'#fff'}]
card=lambda lab,ev:dict(label=lab,icon='⭐',of=5,ev=ev)
SEGS=[
 dict(a=0,b=a(2),num=0,name='',emoji='',who='xDBA3x',bg='#1d4a7a',cuts=[
  (0,'vet',6.95,7.65,.5,.5,1,{'split':[dict(p=.36,q=.45,z=1.45),dict(p=.86,q=.72,z=1.7)]}),(a(0,5),'vet',7.68,8.3,.33,.35,1.35),(a(1),'lemon',14.0,14.6,.7,.45,1.5,{'who':'CharkFarkBark'}),(a(1)+.7,'bathb',13.9,14.6,.66,.4,1.05,{'br':1.28,'who':'Tigger, mackigger'}),(a(1)+1.4,'ice',26.6,27.4,.55,.6,1.05,{'who':'Napo TV','br':1.16})]),
 dict(a=a(2),b=a(5),num=4,name='ONE LEMON',emoji='🍋',who='CharkFarkBark',bg='#6b5a0f',card=card('REVIEW: LEMON',[dict(t=a(4,5),n=1,txt='"IT BIT ME"')]),cuts=[
  (a(2),'lemon',2.4,4.3,.45,.6,1.25,{'br':1.2}),(a(3),'lemon',5.0,6.1,.52,.55,1.5,{'br':1.2}),(a(4),'lemon',12.3,13.8,.62,.4,1.5,{'br':1.2}),(a(4,5),'lemon',24.7,25.8,.62,.4,1.3,{'shake':True,'br':1.2})]),
 dict(a=a(5),b=a(9),num=3,name='WARM BATH',emoji='🛁',who='Tigger, mackigger',bg='#0f5f8a',card=card('REVIEW: BATH',[dict(t=a(6,2),n=1,txt='NOOOOO!'),dict(t=a(8),n=0,txt='ZERO STARS')]),cuts=[
  (a(5),'bathb',28.0,29.6,.4,.5,1.0,{'br':1.28}),(a(6),'bathb',17.6,19.3,.45,.45,1.15,{'br':1.28,'shake':True}),(a(7),'bathb',15.0,16.8,.55,.4,1.05,{'br':1.28}),(a(7,4),'bathb',63.0,64.7,.6,.45,1.05,{'br':1.28}),(a(8),'bathb',58.0,59.4,.6,.4,1.05,{'br':1.28})]),
 dict(a=a(9),b=a(15),num=2,name='ICE CREAM',emoji='🍦',who='Napo TV',bg='#8a1d5a',card=card('REVIEW: ICE CREAM',[dict(t=a(10,1),n=4,txt='SO FAR, SO GOOD'),dict(t=a(11),n=0,txt='BRAIN FREEZE'),dict(t=a(12),n=1,txt='TERRIBLE'),dict(t=a(13),n=3,txt='WAIT...'),dict(t=a(14),n=5,txt='FIVE STARS')]),cuts=[
  (a(9),'ice',24.2,26.4,.5,.6,1.0,{'br':1.16}),(a(10),'ice',13.35,15.3,.5,.6,1.05,{'br':1.16}),(a(11),'ice',16.6,17.9,.45,.45,1.05,{'shake':True,'br':1.2}),(a(11,2),'ice',17.95,19.4,.45,.45,1.0,{'shake':True,'br':1.2}),(a(12),'ice',22.9,24.15,.5,.5,1.0,{'br':1.16}),(a(13),'ice',28.0,29.6,.55,.6,1.05,{'br':1.16}),(a(14),'ice',30.0,31.4,.55,.6,1.05,{'br':1.16})]),
 dict(a=a(15),b=a(19),num=1,name='A CAR RIDE',emoji='🚗',who='xDBA3x',bg='#1d4a7a',card=card('REVIEW: CAR RIDE',[dict(t=a(16),n=5,txt='BEST DAY EVER'),dict(t=a(17,5),n=3,txt='WAIT...'),dict(t=a(18),n=1,txt='IT WAS A TRAP')]),cuts=[
  (a(15),'vet',3.6,5.5,.62,.5,1.0),(a(16),'vet',11.6,12.9,.4,.4,1.1),(a(16,3),'vet',20.6,22.6,.32,.4,1.1),(a(17),'vet',15.8,17.0,.35,.4,1.15),(a(17,5),'vet',13.4,15.0,.4,.35,1.35,{'shake':True}),(a(18),'vet',24.9,27.4,.6,.5,1.05)])]
T=dict(x=540,y=360,tail='c');U=dict(x=540,y=1090,up=True,tail='c')
BUB={3:dict(T,c='#FFF3B0'),4:dict(T,c='#FFF3B0',shake=True,size=62),6:dict(U,y=1010,c='#CFF3FF',shake=True,size=80),7:dict(U,c='#CFF3FF',size=54),8:dict(U,y=1120,c='#CFF3FF'),
 10:dict(T,c='#FFD9EC'),11:dict(U,y=1060,c='#FFD9EC',shake=True,size=80),12:dict(T,c='#FFD9EC'),13:dict(T,c='#FFD9EC'),14:dict(T,c='#FFD9EC',size=110),
 16:dict(U,y=1080,c='#FFE3CC',size=54),17:dict(U,y=1080,c='#FFE3CC',size=54),18:dict(T,tail='r',c='#FFE3CC',shake=True,size=62)}
OUT=dict(a=a(19),fol=a(19,7),ask='YOUR PET GIVES 1 ⭐ TO...',send='SEND THIS TO A PET PARENT 🐾',credits='CharkFarkBark · mackigger · Napo TV · xDBA3x',bg='#1d4a7a',tiles=[dict(file='d4.jpg',name='#4 LEMON',px=70,py=40,z=1.3),dict(file='d2.jpg',name='#3 BATH',px=65,py=40,z=1),dict(file='d3.jpg',name='#2 ICE CREAM',px=45,py=45,z=1),dict(file='d1.jpg',name='#1 THE VET',px=30,py=35,z=1)])
PUNCH=[a(4,1),a(6,2),a(11),a(17,7)]
QR=a(6);MID=a(9);CONF=a(14)
SFX=dict(riser=[a(11)-1.05],buzz=[a(4,5),a(8)],sad=[a(18)+.2],tada=[a(14)+.2])
THUMB=dict(dir='fsu33',bg='#1d4a7a',top='THE VET?! 😱',topSize=140,pics=[dict(file='d1.jpg',px=30,py=35,z=1.0,y=330,h=660),dict(file='d5.jpg',px=45,py=50,z=1.0,y=1010,h=620)],bub=[dict(text='1 STAR!',x=740,y=460,size=120,c='#FFE3CC',tail=12),dict(text='MY BRAIN!',x=560,y=1100,size=100,c='#FFD9EC',tail=40)],foot='PETS LEAVE REVIEWS')
