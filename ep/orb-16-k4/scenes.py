# every scene of ep16: English cue | Hindi cue | what is on screen. Cues are exact words of the two scripts, in order.
import json
CL=[]   # (name, source file, start second, extra ffmpeg filter)
PX=lambda i,cr,flt='':(f'px15/{i}',flt,'Pexels')
DV=lambda f,cr='US Navy / DVIDS',flt='':(f'k4/{f}',flt,cr)
LB='crop=640:360:0:0'
DV=lambda f,cr='US Navy / DVIDS',flt='':(f'k4/{f}',flt,cr)
LB='crop=640:360:0:0'
DV=lambda f,cr='US Navy / DVIDS',flt='':(f'k4/{f}',flt,cr)
LB='crop=640:360:0:0'
DV=lambda f,cr='US Navy / DVIDS',flt='':(f'k4/{f}',flt,cr)
LB='crop=640:360:0:0'
DV=lambda f,cr='US Navy / DVIDS',flt='':(f'k4/{f}',flt,cr)
LB='crop=640:360:0:0'
DV=lambda f,cr='US Navy / DVIDS',flt='':(f'k4/{f}',flt,cr)
LB='crop=640:360:0:0'
DV=lambda f,cr='US Navy / DVIDS',flt='':(f'k4/{f}',flt,cr)
LB='crop=640:360:0:0'
DV=lambda f,cr='US Navy / DVIDS',flt='':(f'k4/{f}',flt,cr)
LB='crop=640:360:0:0'
DV=lambda f,cr='US Navy / DVIDS',flt='':(f'k4/{f}',flt,cr)
LB='crop=640:360:0:0'
SRC={'cork':PX(8967895,''),'eleph':PX(9983862,''),'dark':PX(4916726,''),'foam':PX(36426742,''),'truck':PX(13001921,''),'flag':PX(12122571,''),'news':PX(7263305,''),'news2':PX(19494259,'','gblur=sigma=5'),
 'tun':PX(37854833,''),'beach':PX(14118513,''),'coast':PX(31298142,''),'hill':PX(20277761,''),'batt':PX(3771711,''),'phone':PX(18877213,''),'think':PX(4718410,''),'under':PX(854357,''),'delhi':PX(20794145,''),'deep':PX(32515216,''),
 'dish':PX(4590191,''),'weld':PX(38415765,''),'hide':PX(5263822,''),'tunin':PX(16035050,''),'shal':PX(13408629,''),'apron':PX(33418128,''),'sat':PX(41906440,'')}
SRC.update(rhoz=DV('rho',flt='crop=800:450:60:130'),tri=DV('tri',flt='crop=640:366:0:57'),rho=DV('rho'),pen=DV('pen1',flt='crop=950:534:20:0'),ken=DV('ken'),ctl=DV('ctl',flt='crop=850:478:87:40'),dive=DV('dive'),okc=DV('okc'),ind=DV('ind',flt='crop=640:360:0:60'),old=DV('old',flt='crop=700:394:160:90'),min=DV('min'),
 raj=DV('raj'),viz=DV('viz','US Marine Corps / DVIDS'),shk=DV('shk'),mal=DV('mal'),nim=DV('nim'),jack=DV('jack',flt='crop=930:523:40:0'),geo=DV('geo',flt='crop=800:450:112:0'),ten=DV('ten',flt='crop=800:450:112:0'),per=DV('per'),p8i=DV('p8i'),p8t=DV('p8t'),how=DV('how'))
US='Shown: a US Navy submarine'
def js(**k): return '{'+', '.join(f'{a}: {json.dumps(b,ensure_ascii=False)}' for a,b in k.items() if b is not None)+'}'
def cut(src,at): n=f'c{len(CL):02d}'; f,flt,cr=SRC[src]; CL.append((n,f,at,flt)); return n,cr
def C(src,at,title=None,k=None,note=None,**x): n,cr=cut(src,at); return f"[Clip, {js(clip=n,credit=cr,title=title,k=k,note=note,**x)}]"
def P(img,cr,title=None,k=None,note=None,**x): return f"[Photo, {js(img=img,credit=cr,title=title,k=k,note=note,**x)}]"
def D(comp,bg=None,**k):   # a diagram, over a moving clip when bg=(source, second)
    if isinstance(bg,tuple): n,cr=cut(*bg); k={'bg':'clip:'+n,'cr':cr,**k}
    elif bg: k={'bg':bg,**k}
    return f'[{comp}, {js(**k)}]'
def Nu(img,cr,**k): return f"[Num, {js(img=img,credit=cr,**k)}]"
G,R,GO,B='#6ff0a0','#ff5a48','#ffb347','#4fb6ff'
S=[
('How do you fire a missile','चार हाथियों',C('eleph',2,'A missile as heavy as four elephants',big='17 tons')),
('from under the sea','समुद्र के नीचे से',C('rhoz',5.25,'Fired from under the sea',note='Shown: a US Navy missile test')),
('without sinking your','अपनी ही submarine',D('Deep',None,head='Without sinking your own submarine?',mode='sink',foot='Simplified drawing')),
('India has been working','India पंद्रह साल',C('viz',21,'India has worked on this for 15 years',note='Shown: Indian Navy sailors, Visakhapatnam')),
('The answer is called','इसका जवाब है',D('Shot',None,head='The answer: the K-4',a=1,b=2,nose=True,foot='Simplified drawing')),
('It can fly about three','यह करीब साढ़े',D('RMap',None,head='About 3,500 kilometres',cam0=[1180,640,.6],cam1=[1180,560,.6],circ=['sea3500',None,.3],ride=['bobn',None,'sub'],labels=[['3,500 km',150,900,130,GO,1.2]],foot='Circle drawn from the northern Bay of Bengal, for scale')),
('And on paper','और कागज़ पर',D('RMap',None,head='On paper, it changes the whole map',cam0=[1180,560,.6],cam1=[1180,440,.6],circ=['sea3500',None,-2],ride=['bobn',None,'sub'],hi=[['PAK','#b63a34'],['CHN','#b63a34']],foot='Circle drawn from the northern Bay of Bengal, for scale')),
('But one question','लेकिन एक सवाल',C('ken',8,'But is it really ready?',note=US)),
("Let's separate what",'चलिए, सच को',C('phone',1,'What is real, and what is hype?',k='LET’S CHECK')),
('First, why does India','सबसे पहले, India',C('mal',41,'Why does India want a missile under water?',k='THE REASON',note='Shown: Exercise Malabar 2022, with India')),
('Think about where a','सोचिए, कोई देश',D('Hide',None,head='Where can you keep your most powerful weapons?',upto=0,foot='Illustration')),
('A base on land','ज़मीन के base',C('sat',0,'A base can be photographed from space',note='Computer animation')),
('An airfield can be','हवाई अड्डे पर',C('apron',1,'An airfield can be bombed')),
('A truck or a train','truck या train',C('truck',0,'A truck can hide, but it is still on the map')),
('A submarine is different','submarine अलग है',C('pen',56,'A submarine is different',note=US)),
('It goes down','वह नीचे जाती',C('pen',92,'It goes down. It goes quiet.',note=US)),
('and nobody knows','और किसी को पता',D('Deep',None,head='And nobody knows where it is',mode='quiet',foot='Simplified drawing')),
('India has promised','India ने वादा',D('Paper',('flag',0),head='India’s promise: no first use',lines=['India’s stated nuclear policy','Will not be the first','to use a nuclear weapon'],foot='Summary of the stated policy')),
('So its missiles','इसलिए उसकी missile',C('ken',20,'One job: to still be there afterwards',note=US)),
('If an enemy knows','अगर दुश्मन',D('Chain',('dark',0),head='Why hiding keeps the peace',items=['AN ANSWER WILL COME','FROM SOMEWHERE UNSEEN','SO DO NOT START'])),
('That is the whole','पूरी बात बस',C('dive',482,'It works best when it is never fired',note=US)),
('But not every submarine','लेकिन हर submarine',C('mal',52.5,'Not every submarine can do this job',note='Shown: a Japanese submarine and a US carrier')),
('An ordinary submarine runs','आम submarine battery',D('Deep',None,head='An ordinary submarine runs on batteries',mode='battery',foot='Simplified drawing')),
('Every few days','हर कुछ दिन',D('Deep',None,head='It must come up for air, and charge',mode='snorkel',foot='Simplified drawing')),
('That is the moment','यही वह पल',D('Deep',None,head='That is when it can be caught',mode='caught',foot='Simplified drawing')),
('A nuclear submarine makes','nuclear submarine अपनी',D('Deep',None,head='A nuclear submarine makes its own power',mode='reactor',foot='Simplified drawing')),
('It does not need air','उसके engine को',C('min',1722,'Its engine does not need air',note='Shown: inside a US nuclear submarine')),
('It can stay down','वह हफ़्तों',D('Deep',None,head='It can stay down for weeks',mode='reactor',foot='Simplified drawing')),
('and the real limit','और असली सीमा',C('ind',232,'The real limit is food for the crew',note='Shown: crew meal on a US submarine')),
('Very few countries','बहुत कम देश',D('WMap',None,head='Very few countries can build one',eng=True,tint=[['USA','#2b5aa8',.4],['RUS','#2b5aa8',.8],['CHN','#2b5aa8',1.1]],foot='Countries that built and run nuclear submarines')),
('India already had','India के पास इसके',D('Boats',None,head='India already had one: Arihant',rows=[['ARIHANT',4,'joined the navy in 2016',.2,True]],foot='Simplified drawing. No detailed official photo is shown here')),
('But there was a problem','लेकिन एक परेशानी',C('ctl',124,'But there was a big problem',note=US)),
('It is called the K Fifteen','उसका नाम है K',D('Reach',('mal',98),head='The first missile: K-15',rows=[['K-15 missile',700,R,'about 700 km'],['Delhi to Mumbai',1150,'#c9d6ee','about 1,150 km',True]],max=1700,foot='Source: Nuclear Notebook 2026')),
('Look at the map','नक्शा देखिए',D('RMap',None,head='700 kilometres from the sea',cam0=[1230,560,.8],cam1=[1190,520,1.05],circ=['sea700a',None,.6],ride=['arab',None,'sub'],hi=[['PAK','#b63a34']],pts=[['karachi','Karachi',1.8]],foot='Circle drawn from the Arabian Sea, for scale')),
('It does not reach Islamabad','Islamabad तक नहीं',D('RMap',None,head='It does not reach Islamabad',cam0=[1190,520,1.05],cam1=[1220,430,1.15],circ=['sea700a',None,-2],ride=['arab',None,'sub'],hi=[['PAK','#b63a34']],pts=[['islamabad','Islamabad',.3]],foot='Circle drawn from the Arabian Sea, for scale')),
('And it does not come close','और China के बड़े',D('RMap',None,head='And nowhere near China’s big cities',cam0=[1200,480,.7],cam1=[1345,380,.67],circ=['sea700a',None,-2],ride=['arab',None,'sub'],hi=[['CHN','#b63a34']],pts=[['beijing','Beijing',.5],['guangzhou','Guangzhou',1]])),
('To use it, the submarine','उसे इस्तेमाल',D('Deep',None,head='It would have to go near the enemy coast',mode='chase',foot='Simplified drawing')),
('That is like hiding','यह ऐसा है',D('Hide',None,head='The best hiding place in the house…',room=True,stay=True,foot='Illustration')),
('and then having to walk','और फिर अपनी बात',D('Hide',None,head='…and then you must step into the middle',room=True,foot='Illustration')),
('Now change just one','अब सिर्फ़ एक',D('Swap',None,head='Change just one number',a='700 km',b='3,500 km')),
('Look at the same map','वही नक्शा फिर',D('RMap',None,head='The same map, with 3,500 kilometres',cam0=[1500,520,.75],cam1=[1180,560,.6],circ=['sea700','sea3500',-2,.3],ride=['bobn',None,'sub'],foot='Circles drawn for scale')),
('The submarine can stay','submarine बंगाल',D('RMap',None,head='It can stay in the northern Bay of Bengal',cam0=[1676,640,1.2],cam1=[1640,680,1.9],labels=[['BAY OF BENGAL',1790,805,42,'#9fd8ff',.3]],ride=['bobn',None,'sub'],pts=[['visak','Visakhapatnam',1]],circ=['dot0',None,-2],foot='Illustration, not a real position')),
("close to India's own",'India के अपने तट',C('shk',31,'Close to its coast, with its own ships',note='Shown: INS Shakti, Exercise Malabar 2020')),
('and aircraft around','और विमानों',C('p8i',17.5,'And India’s own aircraft',note='Shown: an Indian Navy P-8I')),
('And from there, researchers','और researcher कहते',D('RMap',None,head='All of Pakistan, most of China',cam0=[1180,500,.6],cam1=[1180,420,.6],circ=['sea3500',None,-2],ride=['bobn',None,'sub'],hi=[['PAK','#b63a34'],['CHN','#b63a34']],pts=[['islamabad','Islamabad',.6],['beijing','Beijing',1.4]],foot='Researchers’ estimate: Nuclear Notebook 2026')),
('The submarine did not get','submarine तेज़',C('jack',0.5,'Not faster. Not quieter.',note=US)),
('The missile simply','बस missile उसे',C('coast',0,'The missile simply lets it stay home',note='Shown: the coast at Visakhapatnam')),
('That is why this one','इसीलिए यह एक',C('rho',13,'That is why this one weapon matters',note='Shown: a US Navy missile test')),
('So how do you fire something','तो ऐसी चीज़',C('tri',76.75,'So how do you fire it under water?',k='HOW IT WORKS',note='Shown: a US Navy missile test, 2014')),
('The missile is about','missile करीब',D('Tall',None,head='As tall as a four floor building',foot='Drawing, sizes approximate')),
('And it weighs about','और वज़न करीब',C('eleph',8.5,'And it weighs about 17 tons',big='17 tons')),
('You cannot light a','submarine के अंदर rocket',D('Shot',None,head='You cannot light a rocket inside',a=0,b=0,fire=True,foot='Simplified drawing')),
('The fire would destroy','आग उस नली',D('Deep',None,head='It would destroy the tube, and maybe the boat',mode='sink',foot='Simplified drawing')),
('So the first push','इसलिए पहला धक्का',D('Shot',None,head='The first push is not fire. It is gas.',a=0,b=.35,gas=True,tag=[['GAS',900,760,'#dff3ff',.8]],foot='Simplified drawing')),
('Think of a cork','bottle के ढक्कन',C('cork',0,'Think of a cork in a bottle')),
('High pressure gas','तेज़ दबाव वाली',D('Shot',None,head='Gas throws the missile out of its tube',a=.35,b=1.1,gas=True,foot='Simplified drawing')),
('For a moment, seventeen','एक पल के लिए',D('Shot',None,head='17 tons, moving with no main engine',a=1.1,b=1.32,tag=[['MAIN ENGINE: OFF',560,760,R,.5]],foot='Simplified drawing')),
('Then a small motor','फिर नाक के पास',D('Shot',None,head='A small motor near the nose pulls it up',a=1.32,b=2.0,nose=True,tag=[['SMALL MOTOR',640,480,GO,.4]],foot='Simplified drawing')),
('It breaks out of','वह समुद्र से बाहर',C('tri',12.3,'It breaks out of the sea',note='Shown: a US Navy missile test')),
('The small motor drops','छोटी motor गिर',D('Shot',None,head='The small motor drops away',a=3,b=3.06,drop=True,foot='Simplified drawing')),
('And now, in open air','और अब, खुली हवा',D('Shot',None,head='In open air, the main engine lights',a=3.06,b=3.9,main=True,bald=True,d=.5,foot='Simplified drawing')),
('All of that has to','यह सब कुछ ही',D('Steps',('foam',0),head='All in a few seconds, in the right order',items=['GAS PUSH','NOSE MOTOR','OUT OF THE SEA','MAIN ENGINE'])),
('If you enjoy seeing','अगर आपको यह',C('dive',572,'Follow for how things really work',note=US)),
('Because now we come','क्योंकि अब वह',C('ctl',243,'The part most videos skip',k='NEXT',note=US)),
('India did not start','India ने शुरुआत',D('Pontoon',None,head='It started with a kind of box',foot='Simplified drawing')),
('In the early tests','शुरुआती test में',C('hill',0,'Near Visakhapatnam, on the east coast',note='Shown: the coast at Visakhapatnam')),
('and fired the missile from','और missile वहाँ',D('Pontoon',None,head='Fired from 50 metres under the sea',go=.8,foot='Simplified drawing')),
('If something went wrong','कुछ गड़बड़ होती',D('Pontoon',None,head='If it went wrong, no crew was in danger',safe=True,foot='Simplified drawing')),
('Researchers count at least','researcher अब तक',D('Tests',('shal',0),head='At least ten tests so far',n=10,foot='Source: Nuclear Notebook 2026')),
('Then came the harder','फिर आया ज़्यादा',C('min',1800,'A real submarine, with real people inside',note='Shown: a US Navy crew')),
('The latest launch was','सबसे ताज़ा launch',D('Boats',None,head='December 2025: a launch from Arighaat',rows=[['ARIGHAAT',4,'launch reported, Dec 2025',.2,True]],foot='Simplified drawing. Source: news reports, December 2025')),
('And here is something','और यहाँ एक अजीब',C('delhi',0,'There was no big announcement',note='Shown: Rashtrapati Bhavan, New Delhi')),
('The news came from','ख़बर ऐसे अधिकारियों',D('Paper',('news',0),head='Where the news came from',lines=['News reports, December 2025','K-4 fired from Arighaat','Source: officials, not named'],stamp='NOT OFFICIAL',foot='Summary of the reports, not a quotation')),
('So is the K Four ready','तो क्या K Four',C('okc',18,'So is the K-4 ready for duty?',k='THE BIG QUESTION',note=US)),
('In 2024, Indian media','2024 में Indian',D('Paper',('news2',0),head='What Indian media said',lines=['Indian media, 2024','The K-4 has','joined the fleet'],stamp='READY?',foot='Summary of the reports, not a quotation')),
('But in 2026, an American','लेकिन 2026 में',D('Paper',('news',7),head='What an American magazine wrote',lines=['Arms Control Today, 2026','The missile still has','to finish its testing'],stamp='NOT YET',foot='Summary, not a quotation')),
('And a team of well','और जाने-माने',D('Paper',('news2',6),head='What nuclear researchers wrote',lines=['Nuclear Notebook, 2026','No official confirmation','that it is deployed'],foot='Summary, not a quotation')),
('So the honest answer','तो ईमानदार जवाब',C('rho',26,'It works. It has been fired from a submarine.',k='THE HONEST ANSWER',note='Shown: a US Navy missile test')),
('But nobody in public','लेकिन यह आज duty',D('Deep',None,head='On duty today? Nobody in public can prove it',mode='quiet',foot='Simplified drawing')),
('Anyone who tells','जो आपको इससे',C('think',1,'More than that is guessing')),
("Now let's look at",'अब submarine को',C('min',1312,'Now look at the boats that carry it',k='THE SUBMARINES',note=US)),
('Arihant has four','Arihant में चार',D('Boats',None,head='Four launch tubes each',rows=[['ARIHANT',4,'4 launch tubes',.2],['ARIGHAAT',4,'4 launch tubes',1.8]],foot='Simplified drawing')),
('The third one is','तीसरी का नाम',D('Boats',None,head='The third one has eight',rows=[['ARIHANT',4,'4 launch tubes',-3],['ARIGHAAT',4,'4 launch tubes',-3],['ARIDHAMAN',8,'8 tubes, April 2026',.4,True]],foot='Source: Arms Control Today, 2026. Simplified drawing')),
('And the number three','और तीन की संख्या',C('dive',110,'Why three is a special number',note=US)),
('One submarine is at sea','एक submarine समुद्र',D('Duty',None,head='Where the three boats are',step=1.5,foot='Simplified drawing')),
('So you need at least','यानी कम से कम',C('ten',44,'You need three, so one is always hiding',note='Shown: a US submarine in dry dock')),
('With two, there are','दो हों, तो',D('Duty',None,head='With two boats, there are gaps',year=True,n=2,foot='Illustration of the idea, not a real timetable')),
('With three, for the first','तीन के साथ',D('Duty',None,head='With three, India can try for all year',year=True,n=3,foot='Illustration of the idea, not a real timetable')),
('A fourth is expected','चौथी के 2027',C('weld',0,'A fourth is expected in 2027',note='Shown: work at a shipyard')),
('But this is not the end','लेकिन दौड़ यहाँ',C('nim',74,'But this is not the end of the race',note='Shown: Exercise Malabar 2020')),
('America has fourteen','America के पास ऐसी',D('Tests',('ken',28),head='America has fourteen',n=14,sub=True,foot='Source: US Navy')),
('Its missiles can fly','उनकी missile सात',C('tri',33.5,'Its missiles: more than 7,000 km',big='7,000+ km',note='Shown: a US Navy missile test')),
('China has its own fleet','China का अपना',D('RMap',None,head='China has its own fleet, and it is growing',cam0=[1700,330,.9],cam1=[1820,330,1],hi=[['CHN','#b63a34']],labels=[['CHINA',2060,300,80,'#fff',.3]])),
("India's next missile",'India की अगली',D('Reach',('mal',66),head='India’s next missile: K-5',rows=[['K-15',700,R,'700 km'],['K-4',3500,GO,'3,500 km'],['K-5',5000,B,'5,000 km (planned)',True]],max=6800,foot='Source: Nuclear Notebook 2026')),
('But by the middle','लेकिन 2026 के बीच',D('Paper',('mal',90),head='The K-5 in the middle of 2026',lines=['K-5 missile','First flight:','not yet'],stamp='NOT FLOWN',foot='Source: Nuclear Notebook 2026')),
('And hiding is getting','और छिपना मुश्किल',C('p8t',79.4,'Hiding is getting harder',note='Shown: a US aircraft that hunts submarines')),
('Every navy is spending','हर नौसेना',C('how',60.4,'Every navy wants better ways to listen',note='Shown: a US Navy sonar team')),
('So India is also','इसलिए India अपने',C('beach',0,'A new base on India’s east coast',note='Shown: the coast near Visakhapatnam')),
('with tunnels cut','जिसमें पहाड़',D('Base',None,head='With tunnels cut into a mountain',foot='Illustration, not a real plan of the base')),
('A submarine could go','submarine वहाँ',D('Base',None,head='In and out, without being seen from above',go=.3,foot='Illustration, not a real plan of the base')),
('So, what is real, and','तो सच क्या है, और',C('dive',242,'What is real, and what is hype?',note=US)),
('Real. The K Four','सच। K Four',D('Verdict',None,img='v_launch',v='REAL',title='It flies, and it was fired from a submarine',credit='US Navy / DVIDS (US missile shown)')),
('Real. With this range','सच। इतनी दूरी',D('Verdict',None,img='v_india',v='REAL',title='India’s submarines can stay in safer waters',credit='US Navy / DVIDS (INS Shakti)')),
('Hype. That India','हवा। कि India',D('Verdict',None,img='v_us',v='HYPE',title='“Equal to America, Russia or China”',credit='US Navy / DVIDS (US submarine)')),
('It is not even','अभी तो पास',D('Reach',('foam',9.5),head='Not even close yet',rows=[['India, K-4',3500,GO,'3,500 km'],['US, Trident',7400,B,'7,000+ km']],max=8800,foot='Sources: Nuclear Notebook 2026, US Navy')),
('And not yet known','और जो अभी पता',D('Verdict',None,img='v_duty',v='NOT KNOWN',title='Is the missile on duty right now?',credit='US Navy / DVIDS (US submarine)')),
('The government has not','सरकार ने यह',C('delhi',6,'The government has not said so')),
('Because that is the strange','क्योंकि इस हथियार',C('geo',9,'You build it for years and years',note='Shown: a US submarine after years of refit')),
('You hide it','समुद्र के नीचे छिपाते',D('Deep',None,head='You hide it under the sea',mode='dive',foot='Simplified drawing')),
('And you hope that','और उम्मीद करते',C('pen',122,'And you hope nobody ever sees it work',note=US)),
('If you learned something','अगर आज कुछ',D('Ask',('viz',72),f='Share it with one person who loves the Indian Navy')),
('And tell me in','और comment में',D('Ask',('shk',10),q='When this missile is ready, India should…',a='Tell the world',b='Keep them guessing')),
]
