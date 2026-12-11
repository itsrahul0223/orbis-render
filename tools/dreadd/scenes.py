import re,subprocess,json,sys
A='/mnt/project-files/lumina-dreadd/audio/voice_v3_long.mp3'
S=[("hook","Chuhon ke dimaag ke sirf ek type ke neurons ko ek dawa se ON ya OFF kiya ja chuka hai."),
("whole","Aur aaj ki dawaiyaan? Wo poore dimaag par ek saath asar karti hain."),
("count","Dimaag mein lagbhag 86 billion neurons hote hain. Jab aap koi medicine lete hain, to jis circuit mein dikkat hai, aur jo bilkul theek hai, dono par asar padta hai."),
("need","Scientists ko chahiye tha ek aisa switch, jo sirf chune hue neurons par kaam kare."),
("name","Aur 2007 mein ek research lab ne wo switch bana diya. Naam hai DREADD. Designer Receptors Exclusively Activated by Designer Drugs."),
("step1","Ye kaam kaise karta hai? Teen step. Step 1. Insaan ke natural muscarinic receptor ko lab mein modify kiya jaata hai, taaki wo body ke apne chemical, acetylcholine, ko ignore kare."),
("step2","Step 2. Ek virus, jise A A V kehte hain, brain surgery se ye receptor sirf target neurons tak pahunchata hai."),
("step3","Step 3. Ab chuhe ko ek designer dawa di jaati hai, jaise C N O ya clozapine. Aur sirf wahi neurons react karte hain, jinke paas ye receptor hai. Baaki dimaag ko pata bhi nahi chalta."),
("twist","Ab twist. Switch do tarah ke hote hain. H M 3 D q neuron ki firing badhata hai. H M 4 D i use shaant kar deta hai. Ek accelerator, ek brake."),
("cno","Aur ek dhyaan dene wali baat: C N O body mein kaafi had tak clozapine mein badal jaata hai. Isliye ab scientists D C Z jaisi cleaner dawa test kar rahe hain, jo abhi tak sirf chuhon aur bandaron mein use hui hai."),
("opto","Isse hua kya? Pehle optogenetics mein dimaag mein fibre-optic taar lagani padti thi. DREADD mein sirf ek dawa kaafi hai."),
("uses","Isliye animal models mein epilepsy, chronic pain, addiction aur memory ke circuits test karna aasaan hua. 2021 tak ke ek review mein, 171 studies is par ho chuki thi. Aur ek bandar ki study mein, amygdala ko control karne se anxiety jaisa behaviour kam hua."),
("future","Ab future. Scientists ka sapna hai ek aisi gene therapy, jo dial ki tarah kaam kare. Seizure shuru ho, to sirf wahi circuit shaant ho. Chronic pain mein sirf wahi circuit. Par ye abhi ek ummeed hai, treatment nahi."),
("truth","Par sach ye hai: abhi ye koi approved human treatment nahi hai. Us review mein koi human DREADD trial report nahi thi."),
("limits","Dawa ke off-target asar, virus ka galat jagah jaana, chhote promoters ki limit, ye sab abhi solve hone hain. Aadhe se zyada experiments mein to off-target asar check hi nahi kiye gaye the."),
("close","Phir bhi, agar ye insaanon tak pahuncha, to dimaag ki bimariyon ke ilaaj ki soch badal sakti hai, kyunki aaj,")]
out=subprocess.run(['ffmpeg','-i',A,'-af','silencedetect=noise=-35dB:d=0.3','-f','null','-'],capture_output=True,text=True).stderr
st=[float(x) for x in re.findall(r'silence_start: ([\d.]+)',out)]
en=[float(x) for x in re.findall(r'silence_end: ([\d.]+)',out)]
mids=[(a+b)/2 for a,b in zip(st,en)]
dur=148.27
tot=sum(len(t) for _,t in S); acc=0; b=[0.0]
for _,t in S[:-1]:
    acc+=len(t); target=0.3+acc/tot*(dur-0.6)
    c=min(mids,key=lambda m:abs(m-target))
    b.append(c if abs(c-target)<3.0 and c>b[-1]+1.5 else target)
b.append(dur)
res=[{"id":i,"t0":round(b[k],2),"t1":round(b[k+1],2)} for k,(i,_) in enumerate(S)]
json.dump(res,open('src/dreadd/scenes.json','w'),indent=1)
for r in res: print(r['id'],r['t0'],r['t1'],round(r['t1']-r['t0'],1))
