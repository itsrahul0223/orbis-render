# Beat spec for the jaundice long video (Hinglish). anchor = clause index or clause+word offset. Times from words.json (free ASR).
Y = '#f2c230'
def B(a, typ, comp, vis, p=None, tr='cut', sfx='', on=''):
    return dict(a=str(a), type=typ, comp=comp, vis=vis, p=p or {}, tr=tr, sfx=sfx, on=on)

IE = dict(dark=True, journal='The Indian Express · Health · 7 Dec 2026', title="Hearing loss after jaundice at birth: how can it damage a baby's brain?", lines=['Severe jaundice soon after birth can affect hearing', 'Bilirubin can damage the auditory nerve and brainstem', 'Auditory neuropathy: sound is heard, words are not understood', 'Babies with high bilirubin may need ABR testing'])
SPEC = [
 B(0, 'HERO', 'Bili', 'Baby-born hook: yellow particles', dict(mode='make', kicker='A newborn, day two', t='Aankhein halki peeli, chehra peela', hl=['peela']), 'cut', 'low drone'),
 B(4, 'STATEMENT', 'Statement', 'Elders say: dhoop dikha do', dict(l1='“Subah ki dhoop dikha do”', l2='peelia utar jayega', hl=['dhoop']), 'cut'),
 B(7, 'STATEMENT', 'Statement', 'Waiting on sunlight can be a dangerous mistake', dict(l1='Dhoop ke bharose baithna', l2='ek khatarnaak galti ho sakti hai', hl=['khatarnaak'], hlc='#ee3b52', rule=True), 'cut', 'hit'),
 B(9, 'METAPHOR', 'Pathway', 'Yellow reaches the hearing part of the brain', dict(mode='barrier', kicker='When yellow reaches the brain', t='Wahi peela rang, dimaag ke ek chhote hisse tak', hl=['dimaag']), 'wipe', 'riser'),
 B(12, 'STATEMENT', 'Statement', 'The part that understands sound', dict(l1='Woh hissa jo awaaz ko samajhta hai', hl=['awaaz']), 'cut'),
 B(14, 'EVIDENCE', 'Source', 'Indian Express article card', dict(IE, hi=0, l='News hook', hl=['hook'], note='What he said was reported by The Indian Express'), 'fade', 'paper slide'),
 B('14+10', 'EVIDENCE', 'Source', 'Article: severe jaundice soon after birth', dict(IE, hi=0, hiAt=0.3, l='In his own words, publicly'), 'cut'),
 B(16, 'EVIDENCE', 'Source', 'Article: affected brainstem', dict(IE, hi=1, hiAt=0.3, l='Brainstem'), 'cut'),
 B(17, 'EVIDENCE', 'Source', 'Article: hearing loss', dict(IE, hi=2, hiAt=0.3, l='Hearing loss'), 'cut'),
 B(19, 'STATEMENT', 'Statement', 'Years of speech work with coaches and therapists', dict(l1='Saalon ki mehnat', l2='coaches aur therapists ke saath', hl=['mehnat']), 'cut'),
 B(20, 'STATEMENT', 'Statement', 'We will not diagnose his case', dict(kicker='A note', l1='Unke case ki details', l2='sirf unke doctors jaante hain', hl=['doctors']), 'cut'),
 B(21, 'STATEMENT', 'Statement', 'But it raises a question every parent should know', dict(l1='Ek zaroori sawaal', hl=['sawaal'], rule=True), 'cut', 'riser'),
 B(22, 'METAPHOR', 'Split', 'Ordinary jaundice vs permanent damage', dict(kicker='The question', lt='AAM SA JAUNDICE', lb='Zyaadatar halka, aaram se theek', rt='PERMANENT NUKSAAN', rb='Kaan aur dimaag ko', hl='both', rd=0.8), 'cut'),
 B(25, 'STATEMENT', 'Statement', 'It starts with a waste product of blood', dict(l1='Khoon ka ek chhota waste product', hl=['waste'], hlc=Y), 'cut', 'tick'),
 B(27, 'METAPHOR', 'Decode', 'Bilirubin', dict(parts=[dict(p='Bilirubin', m='purane red blood cells ka waste')]), 'cut', 'tick', on='Bilirubin'),
 B(28, 'HERO', 'Bili', 'Red cells age and break, yellow particles released', dict(mode='make', kicker='Red blood cells', t='Purane cells toote, bilirubin bana', hl=['bilirubin']), 'wipe', 'pop'),
 B(30, 'METAPHOR', 'Bili', 'Adult liver filters, newborn liver slower', dict(mode='liver', kicker='Who clears it?', t='Bade logon ka liver ise chhaan kar nikaal deta hai', hl=['liver']), 'cut'),
 B(31, 'METAPHOR', 'Bili', 'Newborn liver still learning', dict(mode='liver', kicker='But a newborn', t='Naye bachche ka liver abhi seekh raha hai', hl=['seekh']), 'cut', 'riser'),
 B(32, 'STATEMENT', 'Statement', 'Makes more, clears less', dict(l1='Banta zyaada', l2='nikalta kam', hl=['zyaada'], hlc=Y), 'cut', 'hit'),
 B(34, 'STATEMENT', 'Statement', 'So many newborns look a little yellow', dict(l1='Bahut saare chhote bachche', l2='thode peele dikhte hain', hl=['peele']), 'cut'),
 B(35, 'STATEMENT', 'Statement', 'Mostly mild, settles easily', dict(l1='Zyaadatar halka', l2='aaram se theek ho jaata hai', hl=['halka'], hue='#5ad1c7', hlc='#5ad1c7'), 'cut'),
 B(37, 'STATEMENT', 'Statement', 'The real danger starts when bilirubin climbs too high', dict(kicker='Asli khatra', l1='Jab bilirubin itna badh jaaye', hl=['badh'], hlc='#ee3b52'), 'cut', 'riser'),
 B(39, 'HERO', 'Pathway', 'Bilirubin crosses the blood-brain barrier', dict(mode='barrier', kicker='Blood-brain barrier', t='Dimaag ki suraksha deewar paar kar jaaye', hl=['deewar']), 'wipe', 'rise'),
 B(40, 'METAPHOR', 'Decode', 'Blood-brain barrier', dict(parts=[dict(p='Blood-brain barrier', m='dimaag ki suraksha deewar')]), 'cut', 'tick', on='Blood-brain barrier'),
 B(41, 'STATEMENT', 'Statement', 'Normally it keeps toxins out', dict(l1='Yeh deewar har zeher ko', l2='andar jaane se rokti hai', hl=['rokti']), 'cut'),
 B(43, 'HERO', 'Pathway', 'Bilirubin crosses; brain cells damaged', dict(mode='barrier', kicker='Deewar ke paar', t='Dimaag ke cells ko nuksaan', hl=['nuksaan'], hlc='#ee3b52'), 'cut', 'hit'),
 B(45, 'STATEMENT', 'Statement', 'Without treatment in time, the damage can be permanent', dict(l1='Waqt par ilaaj na mile', l2='toh nuksaan permanent ho sakta hai', hl=['permanent'], hlc='#ee3b52'), 'cut', 'riser'),
 B(47, 'METAPHOR', 'Decode', 'Kernicterus', dict(parts=[dict(p='Kernicterus', m='bilirubin se permanent dimaagi nuksaan')]), 'cut', 'stamp', on='Kernicterus'),
 B(49, 'STATEMENT', 'Statement', 'Which part of the brain is hit first?', dict(l1='Dimaag ka kaun sa hissa', l2='sabse pehle shikaar banta hai?', hl=['sabse', 'pehle'], rule=True), 'cut', 'riser'),
 B(52, 'STATEMENT', 'Statement', 'The hearing pathway', dict(l1='Jawaab:', l2='sunne ka raasta', hl=['sunne'], hlc='#5ad1c7', c2='#5ad1c7'), 'cut', 'hit'),
 B(54, 'HERO', 'Pathway', 'Normal hearing pathway, crisp pulses', dict(mode='normal', kicker='How hearing works', t='Sunna sirf kaan ka kaam nahi', hl=['kaan']), 'wipe', 'rise'),
 B(55, 'METAPHOR', 'Pathway', 'Sound enters the inner ear', dict(mode='normal', kicker='Step 1', t='Awaaz kaan ke andar jaati hai', hl=['kaan']), 'cut'),
 B(56, 'METAPHOR', 'Pathway', 'Inner ear turns sound into electrical signal', dict(mode='normal', kicker='Step 2', t='Bijli ka signal ban jaata hai', hl=['signal']), 'cut', 'tick'),
 B(57, 'METAPHOR', 'Pathway', 'Auditory nerve carries the signal to the brainstem', dict(mode='nerve', kicker='Step 3', t='Auditory nerve se brainstem tak', hl=['nerve', 'brainstem']), 'cut'),
 B(58, 'METAPHOR', 'Pathway', 'Up to higher centres where it becomes words', dict(mode='normal', kicker='Step 4', t='Wahan se upar, awaaz shabd aur bhasha ban jaati hai', hl=['shabd', 'bhasha']), 'cut', 'riser'),
 B(61, 'STATEMENT', 'Statement', 'Bilirubin does not harm the whole brain equally', dict(l1='Bilirubin poore dimaag par', l2='ek jaisa asar nahi karta', hl=['ek', 'jaisa']), 'cut'),
 B(62, 'HERO', 'Pathway', 'Nerve and brainstem hit', dict(mode='hit', kicker='Sensitive to bilirubin', t='Auditory nerve aur brainstem ke sunne wale hisse', hl=['brainstem'], hlc='#ee3b52', cap='Research ke mutabik, khaas taur par sensitive', capc='#ee3b52'), 'wipe', 'hit'),
 B(65, 'STATEMENT', 'Statement', 'It can cause a condition', dict(l1='Isse ek condition ho sakti hai', hl=['condition']), 'cut'),
 B(66, 'METAPHOR', 'Decode', 'ANSD', dict(parts=[dict(p='ANSD', m='Auditory Neuropathy Spectrum Disorder')]), 'cut', 'tick', on='ANSD'),
 B(69, 'HERO', 'Pathway', 'ANSD: the ear catches sound, signal arrives scrambled', dict(mode='ansd', kicker='ANSD', t='Kaan awaaz pakadta hai, signal bikhra hua pahunchta hai', hl=['bikhra'], cap='sound heard, signal out of sync', capc='#f5b942'), 'wipe', 'rise'),
 B(72, 'STATEMENT', 'Statement', 'The result', dict(l1='Natija?', hl=['Natija?'], rule=True), 'cut', 'riser'),
 B(73, 'METAPHOR', 'Split', 'Hears sound but struggles with words', dict(kicker='ANSD', lt='AWAAZ SUNAI DETI HAI', lb='Kaan sound pakadta hai', rt='SHABD SAMAJH NAHI AATE', rb='Khaas kar shor mein', hl='both', rd=0.9), 'cut'),
 B(76, 'STATEMENT', 'Statement', 'Sunai deta hai', dict(l1='Sunai deta hai', hl=['Sunai'], hlc='#f5b942'), 'cut', 'hit'),
 B(79, 'STATEMENT', 'Statement', 'A child who cannot make out words', dict(l1='Jo bachcha shabd samajh hi nahi paata', hl=['shabd'], hlc='#f5b942'), 'cut', 'riser'),
 B(81, 'METAPHOR', 'Split', 'Children learn to speak by listening', dict(kicker='How speech develops', lt='PEHLE SUNNA', lb='Bachche sunkar seekhte hain', rt='PHIR BOLNA', rb='Awaaz saaf nahi, toh bolna bhi bigadta hai', hl='both', rd=0.8), 'cut'),
 B(85, 'EVIDENCE', 'Source', 'Article: long-term speech and language therapy', dict(IE, hi=3, hiAt=0.2, l='Long-term therapy', note='Source: The Indian Express'), 'cut', 'paper slide'),
 B(86, 'STATEMENT', 'Statement', 'Can this be prevented?', dict(l1='Toh kya yeh roka ja sakta hai?', hl=['roka'], rule=True), 'fade', 'riser'),
 B(87, 'STATEMENT', 'Statement', 'Yes', dict(l1='Haan.', hl=['Haan.'], hue='#4fd37f', hlc='#4fd37f'), 'cut', 'hit'),
 B(88, 'STATEMENT', 'Statement', 'The key', dict(l1='Asli kunji hai', hl=['kunji'], hue='#4fd37f', hlc='#4fd37f'), 'cut'),
 B(89, 'STATEMENT', 'Statement', 'Catch severe jaundice before damage', dict(l1='Bahut zyaada jaundice ko', l2='nuksaan hone se pehle pakadna', hl=['pehle'], hue='#4fd37f', hlc='#4fd37f', c2='#4fd37f'), 'cut'),
 B(91, 'DATA', 'Checklist', 'Doctors measure bilirubin', dict(kicker='Doctor ki nigrani mein', t='Bilirubin ka level naapna', items=[dict(t='Bilirubin level naapna', d=0.4)], green=True, hl=['naapna']), 'cut', 'tick'),
 B(92, 'DATA', 'Checklist', 'Phototherapy when needed', dict(kicker='Doctor ki nigrani mein', t='Zaroorat padne par ilaaj', items=[dict(t='Bilirubin level naapna', d=0.0), dict(t='Phototherapy: neeli roshni', d=0.4)], green=True), 'cut', 'tick'),
 B(95, 'DATA', 'Checklist', 'Severe: exchange transfusion', dict(kicker='Doctor ki nigrani mein', t='Bahut gambhir halat mein', items=[dict(t='Bilirubin level naapna', d=0.0), dict(t='Phototherapy: neeli roshni', d=0.0), dict(t='Exchange blood transfusion (gambhir)', d=0.4)], green=True), 'cut', 'tick'),
 B(97, 'STATEMENT', 'Statement', 'Under a doctor, not at home', dict(l1='Yeh ilaaj doctor ki nigrani mein hota hai', hl=['doctor'], hue='#4fd37f', hlc='#4fd37f'), 'cut'),
 B(98, 'METAPHOR', 'Split', 'Home dhoop / totke are not a substitute', dict(kicker='Ghar ki dhoop ya totke', lt='DHOOP / TOTKE', lb='Iska badal nahi hain', lm='✗', rt='DOCTOR KI JAANCH', rb='Aur zaroorat par ilaaj', rm='✓', hl='both', rd=0.9), 'cut', 'clunk'),
 B(99, 'STATEMENT', 'Statement', 'One more thing few people know', dict(l1='Ab ek baat', l2='jo bahut kam logon ko pata hai', hl=['kam'], rule=True), 'fade', 'riser'),
 B(101, 'STATEMENT', 'Statement', 'After a lot of jaundice', dict(l1='Agar kaafi zyaada jaundice hua tha', hl=['zyaada'], hlc='#ee3b52'), 'cut'),
 B(102, 'METAPHOR', 'Split', 'Routine screening vs ABR', dict(kicker='Hearing check', lt='AAM SCREENING', lb='Kaan ke andar ki jaanch', rt='ABR TEST', rb='Brain tak jaate signal ki jaanch', hl='l', rd=1.0), 'cut'),
 B(103, 'METAPHOR', 'Split', 'Routine screening checks inside the ear, not the signal to the brain', dict(kicker='Hearing check', lt='AAM SCREENING', lb='Kaan ke andar ki jaanch', rt='ABR TEST', rb='Brain tak jaate signal ki jaanch', hl='both', rd=0.6), 'cut'),
 B(105, 'STATEMENT', 'Statement', 'ANSD can be missed', dict(l1='A N S D', l2='us jaanch mein chhoot sakta hai', hl=['A', 'N', 'S', 'D'], hlc='#ee3b52'), 'cut', 'hit'),
 B(107, 'EVIDENCE', 'Source', 'Article: ABR testing for significant hyperbilirubinemia', dict(IE, hi=3, hiAt=0.4, l='ABR', stamp='ABR', stampc='#4fd37f'), 'cut', 'stamp'),
 B(108, 'METAPHOR', 'Decode', 'ABR', dict(parts=[dict(p='ABR', m='Auditory Brainstem Response')]), 'cut', 'tick', on='ABR'),
 B(110, 'METAPHOR', 'Pathway', 'ABR checks the nerve and brainstem signal', dict(mode='normal', kicker='ABR test', t='Seedha nerve aur brainstem ke signal ko jaanchta hai', hl=['nerve', 'brainstem'], cap='Doctor se poochiye', capc='#4fd37f'), 'wipe', 'rise'),
 B(112, 'STATEMENT', 'Statement', 'The yellow fades in days', dict(l1='Peela rang kuch dinon mein', l2='utar jaata hai', hl=['utar']), 'fade'),
 B(113, 'STATEMENT', 'Statement', 'But if the check is not done in time', dict(l1='Lekin agar jaanch samay par nahi hui', hl=['jaanch'], hlc='#f5b942'), 'cut'),
 B(115, 'STATEMENT', 'Statement', 'The damage can last a lifetime', dict(l1='Nuksaan umar bhar reh sakta hai', hl=['umar', 'bhar'], hlc='#ee3b52', rule=True), 'cut', 'hit'),
 B(1, 'STATEMENT', 'Statement', 'Two days later, back home', dict(l1='Do din baad ghar aata hai', hl=['ghar']), 'cut'),
 B(24, 'STATEMENT', 'Statement', 'Permanent damage, how?', dict(l1='Permanent nuksaan kaise?', hl=['Permanent'], hlc='#ee3b52'), 'cut', 'tick'),
 B(59, 'METAPHOR', 'Pathway', 'Sound becomes words and language', dict(mode='normal', kicker='Step 4', t='Awaaz, shabd aur bhasha', hl=['shabd', 'bhasha']), 'cut'),
 B(63, 'METAPHOR', 'Pathway', 'Nerve and brainstem hearing centres', dict(mode='hit', kicker='Research', t='Sunne wale hisse khaas sensitive hain', hl=['sensitive'], hlc='#ee3b52'), 'cut'),
 B(64, 'STATEMENT', 'Statement', 'Especially sensitive', dict(l1='Khaas taur par sensitive', hl=['sensitive'], hlc='#ee3b52'), 'cut'),
 B(70, 'STATEMENT', 'Statement', 'But the signal arrives scattered', dict(l1='Lekin signal dimaag tak bikhra hua', hl=['bikhra'], hlc='#f5b942'), 'cut'),
 B(71, 'STATEMENT', 'Statement', 'Out of sync', dict(l1='Bina taal ke pahunchta hai', hl=['taal'], hlc='#f5b942'), 'cut', 'tick'),
 B(74, 'STATEMENT', 'Statement', 'But understanding words is hard', dict(l1='Lekin shabd samajhne mein dikkat', hl=['dikkat'], hlc='#f5b942'), 'cut'),
 B(78, 'STATEMENT', 'Statement', 'Hears but cannot understand', dict(l1='Par samajh nahi aata', hl=['samajh'], hlc='#f5b942'), 'cut', 'hit'),
 B(80, 'STATEMENT', 'Statement', 'How will they learn to speak?', dict(l1='Woh bolna kaise seekhega?', hl=['bolna'], rule=True), 'cut', 'riser'),
 B('85+6', 'STATEMENT', 'Statement', 'Long-term speech and language therapy', dict(l1='Lambe samay tak speech aur language therapy', hl=['therapy']), 'cut'),
 B(93, 'METAPHOR', 'Statement', 'Phototherapy: blue light', dict(kicker='Phototherapy', l1='Ek khaas neeli roshni', hl=['neeli'], hue='#5ad1c7', hlc='#5ad1c7'), 'cut', 'tick'),
 B(94, 'STATEMENT', 'Statement', 'Helps the body clear bilirubin', dict(l1='Bilirubin ko sharir se nikalne mein madad', hl=['nikalne'], hue='#5ad1c7', hlc='#5ad1c7'), 'cut'),
 B(96, 'STATEMENT', 'Statement', 'Exchange transfusion in severe cases', dict(l1='Exchange blood transfusion', l2='sirf gambhir halat mein', hl=['exchange']), 'cut'),
 B(104, 'STATEMENT', 'Statement', 'Not the signal to the brain', dict(l1='Brain tak jaate signal ki nahi', hl=['signal'], hlc='#ee3b52'), 'cut'),
 B(111, 'STATEMENT', 'Statement', 'ABR checks nerve and brainstem', dict(l1='Seedha nerve aur brainstem ke signal ko', hl=['signal'], hue='#4fd37f', hlc='#4fd37f'), 'cut'),
 B('111+5', 'DATA', 'Checklist', 'Ask your doctor about ABR', dict(kicker='Zyaada jaundice hua tha?', t='Doctor se poochiye', items=[dict(t='Bilirubin level kitna gaya tha', d=0.4), dict(t='ABR test ki zaroorat hai kya', d=1.4)], green=True, hl=['poochiye']), 'cut', 'tick'),
]

# ---- timing: clause -> seconds, built from the Hindi ASR segments (asr_hi_segments.json) + word counts in the gaps ----
ANCH = [(0,0.0),(2,2.3),(4,6.1),(7,10.6),(9,14.3),(11,16.24),(12,19.2),(13,20.2),(14,22.54),(15,29.2),(16,30.2),(17,32.0),(18,33.8),(19,35.52),(20,39.9),(21,42.98),(22,45.88),(23,48.0),(24,50.14),(25,52.96),(26,54.14),(27,56.92),(28,59.52),(30,63.8),(31,66.88),(32,70.28),(34,73.26),(35,76.62),(37,80.2),(38,82.34),(40,87.26),(41,89.48),(43,93.2),(45,97.48),(47,101.32),(49,105.4),(50,106.62),(52,110.14),(54,112.52),(55,114.76),(56,116.8),(57,119.68),(58,123.28),(59,126.0),(61,129.1),(62,132.92),(65,141.8),(67,144.1),(69,146.04),(72,153.36),(73,155.12),(75,159.3),(76,161.4),(77,162.5),(78,164.0),(79,166.5),(80,170.0),(81,172.54),(83,174.8),(85,176.84),(86,182.7),(87,184.3),(88,185.78),(89,187.04),(91,190.9),(92,194.04),(93,197.1),(94,199.64),(95,203.4),(96,205.0),(97,208.7),(98,211.7),(99,214.52),(101,217.62),(102,220.44),(103,224.44),(104,227.6),(105,230.3),(106,231.9),(107,233.9),(108,235.5),(109,238.4),(110,239.4),(111,241.5),(112,246.84),(113,249.12),(114,251.46),(115,252.6)]
def _t(a):
    a = str(a)
    ci, wo = (a.split('+') + ['0'])[:2]; ci, wo = int(ci), int(wo)
    xs = [c for c, _ in ANCH]
    import bisect
    i = bisect.bisect_right(xs, ci) - 1
    c0, t0 = ANCH[i]
    if i + 1 < len(ANCH):
        c1, t1 = ANCH[i + 1]; t = t0 + (t1 - t0) * (ci - c0) / (c1 - c0)
        nxt = t0 + (t1 - t0) * (ci + 1 - c0) / (c1 - c0) if ci + 1 <= c1 else t1
    else:
        t = t0; nxt = t0 + 1.5
    return round(t + min(wo * 0.32, max(0.0, (nxt - t) - 0.2)), 2)
for _b in SPEC: _b['a'] = '@%.2f' % _t(_b['a'])

# ---- v2: bare text cards -> Scene (text + illustration); keep a few pure Statements for rhythm ----
MOT = {'Subah ki':('sun','#f2c230'),'Dhoop ke bharose':('nosun','#ee3b52'),'Woh hissa':('ear','#5ad1c7'),'Saalon ki':('speech','#f2c230'),'Unke case':('doc','#f2c230'),
 'Khoon ka ek':('drop','#ee3b52'),'Banta zyaada':('liver','#f2c230'),'Bahut saare':('baby','#f2c230'),'Zyaadatar halka':('tick','#5ad1c7'),'Jab bilirubin':('drop','#ee3b52'),
 'Yeh deewar':('wall','#f2c230'),'Waqt par':('clock','#ee3b52'),'Dimaag ka kaun':('brain','#f2c230'),'Jawaab:':('ear','#5ad1c7'),'Bilirubin poore':('brain','#f2c230'),
 'Isse ek condition':('scatter','#f5b942'),'Sunai deta':('wave','#f5b942'),'Jo bachcha':('speech','#f5b942'),'Toh kya yeh':('q','#4fd37f'),'Bahut zyaada':('tick','#4fd37f'),
 'Yeh ilaaj':('plus','#4fd37f'),'Agar kaafi':('baby','#ee3b52'),'A N S D':('scatter','#ee3b52'),'Peela rang':('baby','#5ad1c7'),'Lekin agar':('clock','#f5b942'),
 'Nuksaan umar':('infinity','#ee3b52'),'Do din':('baby','#f2c230'),'Permanent nuksaan':('hitbrain','#ee3b52'),'Khaas taur':('hitbrain','#ee3b52'),'Lekin signal':('scatter','#f5b942'),
 'Bina taal':('scatter','#f5b942'),'Lekin shabd':('speech','#f5b942'),'Par samajh':('speech','#f5b942'),'Woh bolna':('speech','#f5b942'),'Lambe samay':('speech','#4fd37f'),
 'Ek khaas neeli':('lamp','#5ad1c7'),'Bilirubin ko sharir':('lamp','#5ad1c7'),'Exchange blood':('drop','#ee3b52'),'Brain tak jaate':('cross','#ee3b52'),'Seedha nerve':('wave','#4fd37f'),
 'Bahut saare chhote':('baby','#f2c230'),'Ab ek baat':('q','#f2c230')}
for _b in SPEC:
    if _b['comp'] == 'Statement':
        for k, (m, c) in MOT.items():
            if _b['p'].get('l1', '').startswith(k):
                _b['comp'] = 'Scene'; _b['p']['m'] = m; _b['p']['mc'] = c; break
print('scenes', sum(b['comp'] == 'Scene' for b in SPEC), 'statements left', sum(b['comp'] == 'Statement' for b in SPEC))

KW = {'Subah ki':'Dhoop = ilaaj?','Dhoop ke bharose':'Khatarnaak galti','Woh hissa':'Sunne ka hissa','Saalon ki':'Saalon ki therapy','Unke case':'Sirf unke doctors','Khoon ka ek':'Khoon ka waste','Banta zyaada':'Zyaada banta, kam nikalta','Bahut saare':'Aam baat','Zyaadatar halka':'Zyaadatar halka','Jab bilirubin':'Bilirubin bahut high','Yeh deewar':'Deewar rokti hai','Waqt par':'Waqt par ilaaj','Dimaag ka kaun':'Kaun sa hissa?','Jawaab:':'Sunne ka raasta','Bilirubin poore':'Sab par ek jaisa nahi','Isse ek':'ANSD','Sunai deta':'Sunai deta hai','Jo bachcha':'Shabd samajh nahi','Toh kya yeh':'Roka ja sakta hai?','Bahut zyaada':'Pehle pakdo','Yeh ilaaj':'Doctor ki nigrani','Agar kaafi':'Zyaada jaundice','A N S D':'ANSD chhoot sakta','Peela rang':'Peela utar jaata hai','Lekin agar':'Jaanch late = nuksaan','Nuksaan umar':'Umar bhar ka nuksaan','Do din':'Do din baad','Permanent nuksaan':'Permanent nuksaan','Khaas taur':'Khaas sensitive','Lekin signal':'Signal bikhra hua','Bina taal':'Bina taal ke','Lekin shabd':'Shabd samajhna mushkil','Par samajh':'Sunai deta, samajh nahi','Woh bolna':'Bolna kaise seekhega?','Lambe samay':'Lambi speech therapy','Ek khaas neeli':'Phototherapy','Bilirubin ko sharir':'Bilirubin bahar nikalta hai','Exchange blood':'Exchange transfusion','Brain tak jaate':'Brain tak ka signal','Seedha nerve':'Nerve + brainstem check','Ab ek baat':'Ek aur baat'}
for _b in SPEC:
    if _b['comp'] == 'Scene':
        for k, v in KW.items():
            if _b['p'].get('l1', '').startswith(k): _b['p']['k'] = v; break

RM = {'Isse ek':'network','Lekin signal':'sync','Bina taal':'network','Sunai deta':'ear','Jo bachcha':'mouth','Lekin shabd':'book','Par samajh':'sync','Woh bolna':'mouth','Lambe samay':'book','Saalon ki':'mouth','Bilirubin ko sharir':'exit','A N S D':'sync','Seedha nerve':'network','Toh kya yeh':'q','Bahut zyaada':'tick'}
for _b in SPEC:
    if _b['comp'] == 'Scene':
        for k, v in RM.items():
            if _b['p'].get('l1', '').startswith(k): _b['p']['m'] = v; break

for _b in SPEC:
    l1 = _b['p'].get('l1', '')
    for k, (m, c) in {'Ek zaroori':('q','#f2c230'),'Natija?':('network','#f5b942'),'Haan.':('tick','#4fd37f'),'Asli kunji':('plus','#4fd37f'),'Toh kya yeh':('q','#4fd37f')}.items():
        if _b['comp'] in ('Statement', 'Scene') and l1.startswith(k):
            _b['comp'] = 'Scene'; _b['p'].update(m=m, mc=c, k=l1.rstrip('.?') if k != 'Toh kya yeh' else 'Roka ja sakta hai?')
    if l1.startswith('Jo bachcha'): _b['p']['m'] = 'network'
