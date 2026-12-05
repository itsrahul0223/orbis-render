from spec_long import B, SMPC_NO, SMPC_MECH, STEENEN
# Hinglish Short. Whisper cannot align Hinglish well (55% matched), so the phone-metaphor block uses absolute anchors
# derived from the silence map of the audio (silences at 1.5, 2.3, 11.6, 18.3 s).
SPEC = [
 B(0, 'HERO', 'HeartHero', 'Calm heart, steady hand: the hook', dict(bpm=70, calm=True, t='Dawai se haath steady,', hl=['steady'])),
 B(1, 'STATEMENT', 'Statement', 'par darr?', dict(l1='par darr?', hl=['darr?'], hlc='#ee3b52', size=150)),
 B(2, 'STATEMENT', 'Statement', 'Propranolol: ek beta blocker', dict(l1='Propranolol ek beta blocker hai', hl=['beta', 'blocker'])),
 B(3, 'EVIDENCE', 'Source', 'SmPC: prescription medicine', dict(SMPC_MECH, l='Prescription wali dawai')),
 B(4, 'HERO', 'Receptor', 'Adrenaline docks: dil ko tez chalne ka signal', dict(mode='dock', t='Adrenaline: dil ko tez chalne ka signal', hl=['Adrenaline'], msgs=['Tez chalo'], msgd=1.0, cap='schematic'), 'wipe'),
 B(5, 'HERO', 'Receptor', 'Beta blocker rokta hai signal', dict(mode='block', t='Beta blocker signal ka kaafi hissa rok deta hai', hl=['rok'], cap='schematic')),
 B('5+6', 'STATEMENT', 'Statement', 'Kaafi hissa rok deta hai', dict(l1='kaafi hissa rok deta hai', hl=['rok'], hue='#5ad1c7', hlc='#5ad1c7')),
 B('@11.9', 'METAPHOR', 'PhoneDesk', 'Desk par phone vibrate', dict(stage='rattle', t='Desk par phone vibrate ho raha hai', hl=['vibrate'])),
 B('@14.5', 'METAPHOR', 'PhoneDesk', 'Neeche kapda rakh do', dict(stage='cloth', t='Neeche kapda rakh do', hl=['kapda'])),
 B('@16.0', 'METAPHOR', 'PhoneDesk', 'Shor band', dict(stage='calm', t='Shor band', hl=['band'])),
 B('@16.9', 'HERO', 'PhoneDesk', 'Phone palto: messages wahi ke wahi', dict(stage='flip', t='Phone palto', hl=['palto'], cap='Messages wahi ke wahi')),
 B('@18.6', 'EVIDENCE', 'Source', 'Steenen 2016', dict(STEENEN, hi=0, l='2016 ka review', hiAt=0.8)),
 B('@21.3', 'METAPHOR', 'Scale', 'Sirf aath chhote studies', dict(kicker='Sirf aath chhote studies', t='Routine use ke liye kaafi nahi', hl=['kaafi'], ll='8 studies', rr='routine use', tilt=-1)),
 B('@23.3', 'STATEMENT', 'Statement', 'Routine use ke liye kaafi nahi', dict(l1='routine use ke liye kaafi nahi', hl=['routine'])),
 B('@24.9', 'EVIDENCE', 'Source', 'SmPC: asthma, bilkul nahi', dict(SMPC_NO, hi=0, l='Asthma ki history ho to yeh bilkul nahi leni')),
 B('@27.3', 'HERO', 'Action', 'Asli tayyari: mock test', dict(kind='clock', t='Asli tayyari hai mock test', hl=['mock', 'test'])),
 B('@29.7', 'METAPHOR', 'Action', 'Dheemi saans, neend', dict(kind='breath', t='dheemi saans, neend', hl=['saans'])),
 B('@31.1', 'METAPHOR', 'Action', 'Zaroorat ho to therapy', dict(kind='therapy', t='aur zaroorat ho to therapy', hl=['therapy'])),
 B('@33.0', 'STATEMENT', 'Statement', 'Kyunki sirf dil dheema karne se', dict(l1='Kyunki sirf dil dheema karne se', hl=['dheema'])),
 B('@35.0', 'STATEMENT', 'Statement', 'Sawal wahi rehta hai (loop)', dict(l1='sawal wahi rehta hai:', hl=['sawal'], rule=True)),
]
