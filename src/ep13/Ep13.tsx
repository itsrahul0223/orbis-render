import React from 'react';
import {AbsoluteFill, Sequence, Img, staticFile} from 'remotion';
import {FontLoader, SANS} from '../lib';
import timing from './timing.json';
import {Clock, F, GOLD, RED, GREEN, WATER, Photo, Clip, Num, Multi, RMap, WMap, Cave, Days, Hundred, Price, Bars, Taps, Meter, Bill, Barrels, Moving, Queue, Paper, Ships, Phone, Nudge, Qr, End} from './kit';

export const EP13 = Math.ceil(timing.total * F);
const N = 'NASA', W = 'Wikimedia Commons';
const P = (img: string, credit: string, title: string, k?: string, note?: string, x?: any) => [Photo, {img, credit, title, k, note, ...x}];
const HZ: [number, number, number] = [800, 480, 5];
// one scene per spoken sentence or clause; order matches ep/orb-13-oil/cues.txt
const SC: any[] = [
  [Cave, {cam: [1, 1.05, 960, 600], head: 'India’s emergency oil', lvl: 0.12, lvl0: 1, big: '8 DAYS', foot: 'Government reserve, full, against India’s daily crude use'}],
  [Num, {img: 'cyl2', pos: '50% 20%', credit: 'Prabhupuducherry · CC BY-SA 3.0', k: 'COOKING GAS CAVERNS', to: 2, suf: ' DAYS', sub: 'that is all they hold'}],
  [RMap, {cam0: [1000, 540, 1.1], cam1: HZ, flow: 7, block: true, labels: [['2026', 700, 610, 60, GOLD, 1.4]]}],
  [Clip, {clip: 'nightroad', title: 'It kept the lights on', credit: 'Sourabh Narwade · Pexels'}],
  [Num, {img: 'rupee', credit: 'Monito · CC BY 2.0', k: 'EXTRA PAID IN 2026', to: 41, pre: '$', suf: ' BN', sub: 'about forty one billion dollars', c: RED}],
  [Cave, {cam: [1.9, 1.7, 960, 720], head: 'And the reserve is not why it survived', lvl: 0.55, lock: true}],
  [RMap, {head: 'The Gulf', cam0: [960, 540, 1], cam1: [760, 470, 2], labels: [['PERSIAN GULF', 655, 440, 26, WATER, 0.6], ['INDIA', 1330, 520, 44, '#fff', 0.2], ['ARABIAN SEA', 1010, 680, 34, WATER, 0.6]]}],
  [RMap, {cam0: [760, 470, 2], cam1: HZ, red: true, hi: [['IRN', '#7a4a5e'], ['OMN', '#3f6b5c']], labels: [['IRAN', 815, 425, 60, '#fff', 0.2], ['OMAN', 850, 545, 44, '#fff', 0.8], ['33 km', 775, 512, 66, GOLD, 2.6]]}],
  P('n_iss064e046338', N + ' · the Strait of Hormuz from the Space Station', 'The Strait of Hormuz', 'THIS IS IT', undefined, {z: 1.1}),
  [RMap, {cam0: [960, 560, 1.35], flow: 11, count: ['40–45%', 'of India’s crude oil came this way'], foot: 'Before the crisis. Source: Business Standard'}],
  [Clip, {clip: 'flame', k: 'COOKING GAS', title: 'Cooking gas was even more exposed', credit: 'Salim Da · Pexels'}],
  [Hundred, {head: 'India’s cooking gas', stage: 1}],
  [Hundred, {head: 'More than half of the gas in Indian kitchens', stage: 2}],
  [Clip, {clip: 'strike', k: '28 FEBRUARY 2026', title: 'The US and Israel strike Iran', note: 'Shown: later US strikes on Iran, 2026', credit: 'US Central Command, public domain'}],
  [RMap, {head: 'Shipping through Hormuz nearly stopped', cam0: [800, 480, 2.6], cam1: [770, 480, 3.4], flow: 12, stop: 1, block: true}],
  [Price, {head: 'Oil jumps'}],
  [Clip, {clip: 'pumprain', k: 'PETROL PUMP, INDIA', title: 'The first shock was not here', credit: 'Aamir Somewhere · Pexels'}],
  [Clip, {clip: 'roti', title: 'It was in the kitchen', credit: 'astory sid · Pexels'}],
  [Phone, {head: 'Families rushed to book cylinders'}],
  [Num, {img: 'cylboat', credit: 'Biswarup Ganguly · CC BY 3.0', k: 'BOOKINGS IN ONE DAY', from: 50, to: 89, suf: ' LAKH', sub: 'at the peak', d: 0.8}],
  [Cave, {cam: [2.3, 2, 830, 420], head: 'Why not just open the reserve?', lvl: 0.6, valve: true}],
  [Cave, {cam: [2.4, 1, 960, 640], head: 'Because it is small', lvl: 0.6, dig: false, big: 'SMALL'}],
  [RMap, {head: 'Caves cut into rock', cam0: [1300, 640, 1.2], cam1: [1360, 700, 1.75], pins: [['vizag', 'Visakhapatnam', 2.4], ['mang', 'Mangaluru', 3.6, -24], ['padur', 'Padur', 4.4, 24]]}],
  [RMap, {head: 'All three together', cam0: [1360, 700, 1.75], cam1: [1330, 690, 1.6], pins: [['vizag', 'Visakhapatnam', -2], ['mang', 'Mangaluru', -2, -24], ['padur', 'Padur', -2, 24]], count: ['5.3 million', 'tonnes of crude oil', 0.6, 400]}],
  [Cave, {cam: [2.6, 2.3, 420, 640], head: 'The rock itself is the tank', lvl: 0.85, foot: 'Simplified diagram'}],
  [Cave, {cam: [1, 1.04, 960, 600], head: 'Water pressure keeps the oil in', lvl: 0.85, water: true, foot: 'Simplified diagram'}],
  [Clip, {clip: 'tanks', title: 'That sounds huge', note: 'Shown: fuel tanks above ground', credit: 'Toàn BDS · Pexels'}],
  [Clip, {clip: 'highway', head: 'India burns through it in', big: 'about 8 days', credit: 'aksinfo7 universe · Pexels'}],
  [Days, {head: 'Some estimates say', n: 9.5, half: true, step: 0.06, sub: '9½ days', bg: 'clip:b28', cr: 'Toàn BDS · Pexels'}],
  [Cave, {cam: [1.5, 1.7, 1300, 720], head: 'And the caves were not even full', lvl0: 1, lvl: 0.6, foot: 'Illustration'}],
  [Cave, {cam: [1.15, 1.25, 960, 780], head: 'One study, April 2026', lvl0: 0.6, lvl: 0.5, name: 'MANGALURU', pct: 'about half full', foot: 'Source: Carnegie Endowment'}],
  P('essar', 'Abhisek Sarda · Vadinar refinery, Gujarat · CC BY 2.0', 'This is not all the oil in the country', 'NOW, THE FAIR PART'),
  P('mrpl', 'DRajkhowa · Mangaluru refinery · CC BY-SA 4.0', 'Refineries and oil companies keep their own stocks', undefined, undefined, {pos: '30% 50%', z: 1.25}),
  [Bars, {head: 'Add those in', bg: 'clip:b33', cr: 'Tom Fisk · Pexels', items: [['Government reserve', 0.11, RED, '8 days'], ['With company stocks', 1, GREEN, '70+ days']], foot: 'Source: Takshashila, Business Standard'}],
  P('wagon', 'Kool Nerd 123 · Indian Railways · CC BY-SA 4.0', 'But company stocks are working stocks'),
  [Clip, {clip: 'pipes', title: 'They are already on the move', k: 'PIPES, TANKS AND SHIPS', note: 'Shown: a refinery', credit: 'Kelly · Pexels'}],
  [Cave, {cam: [1.3, 1.6, 960, 740], head: 'The reserve is for the worst day', lvl: 0.7, lock: true}],
  P('cylboat', 'Biswarup Ganguly · CC BY 3.0', 'Cooking gas is weaker still'),
  [Days, {head: 'Two underground gas caverns', n: 2, step: 0.5, sub: 'about 2 days', bg: 'cyl2'}],
  [Days, {head: 'Every gas tank in the country', n: 22, sub: 'about 22 days', bg: 'cyl2', foot: 'Source: S&P Global'}],
  [Days, {head: 'Day nine. No new ships at all.', n: 9, mark: 9, step: 0.16, bg: 'n_s06-44-532'}],
  [Clip, {clip: 'delhi', k: 'A NORMAL MORNING', title: 'Nothing explodes', credit: 'md Jahangir alam · Pexels'}],
  [Clip, {clip: 'pumpair', k: 'IN THE MORNING', title: 'Petrol pumps still open', credit: 'PRANAY KHOBRAGADE · Pexels'}],
  [Taps, {head: 'Refineries would likely slow down', bg: 'clip:b43', cr: 'Kelly · Pexels', items: [['Normal day', 1, 0.2], ['Day nine', 0.6, 1.2]], foot: 'Illustration'}],
  [Multi, {title: 'Diesel would go to these first', credit: 'Wasiul Bahar, Adityamadhav83, abhiriksh, Suyash.dwivedi · CC BY-SA', items: [['truck1', 'TRUCKS', 0.5, '66% 50%'], ['train', 'TRAINS', 1], ['tractor', 'FARMS', 1.5], ['ambulance', 'HOSPITALS', 2]]}],
  [Clip, {clip: 'pumpnight', title: 'Queues grow, and prices climb', note: 'Shown: an ordinary evening at a petrol pump', credit: 'Akshat Srivastava · Pexels'}],
  [Clip, {clip: 'kolkata', title: 'In 2026 India never reached day nine', note: 'It stayed away. How?', credit: 'Nitai Mondal · Pexels'}],
  [RMap, {head: 'How did it stay away from that day?', cam0: [1250, 560, 1.15], flow: 5, foot: undefined}],
  [Clock, {head: 'It fought for time', bg: 'clip:b48', cr: 'Sourabh Narwade · Pexels'}],
  [Clip, {clip: 'light', k: 'ONE', title: 'First, the kitchen', credit: 'Iman Gholamiyan · Pexels'}],
  [Paper, {head: 'The order to refineries', bg: 'clip:b50', cr: 'Tom Fisk · Pexels', lines: ['8 March 2026', 'LPG Control Order', 'Make as much cooking gas', 'as you can'], foot: 'Summary, not the original document'}],
  [Bars, {head: 'Cooking gas made every day', bg: 'clip:b51', cr: 'Tom Fisk · Pexels', items: [['Before', 0.62, WATER, '35,000 t'], ['After', 0.955, GREEN, '54,000 t']], foot: 'Source: Business Standard'}],
  [Taps, {head: 'Who got gas first', bg: 'clip:b52', cr: 'Salim Da · Pexels', items: [['Homes', 1, 0.1], ['Hospitals', 1, 0.6]], foot: 'Illustration'}],
  [Taps, {head: 'Who was cut back', bg: 'clip:b53', cr: 'Deep Pandey · Pexels', items: [['Restaurants', 0.3, 0.1], ['Factories', 0.3, 0.8]], foot: 'Illustration'}],
  [Num, {img: 'crowd', credit: 'fraboof · Hyderabad · CC BY-SA 2.0', k: 'CITIES: WAIT BETWEEN REFILLS', to: 25, suf: ' DAYS', sub: 'before the next cylinder'}],
  [Num, {img: 'chulha', credit: 'Vipingoyal · CC BY-SA 3.0', k: 'VILLAGES', from: 25, to: 45, suf: ' DAYS', sub: 'before the next cylinder'}],
  P('qgas', 'devopstom · CC BY-SA 2.0', 'Natural gas was rationed too'),
  [Taps, {head: 'Fertiliser plants got less', bg: 'clip:b57', cr: 'Dr.Vivasayam · Pexels', items: [['Usual supply', 1, 0], ['In the crisis: 70%', 0.7, 1.2]], foot: 'Source: Business Standard'}],
  [Clip, {clip: 'paddy', k: 'LESS FERTILISER', title: 'A kitchen problem, one harvest later', credit: 'Mehtab Singh Edhan · Pexels'}],
  P('pump3', 'HyderabadEditor · Hyderabad · CC BY-SA 4.0', 'Second, the price', 'TWO'),
  [Meter, {bg: 'clip:b60', cr: 'Akshat Srivastava · Pexels', head: 'The government cut the tax', lines: [['TAX PER LITRE', 0, 10, 0.3, GREEN, '−₹'], ['PUMP PRICE, 2+ MONTHS', 0, 'HELD', 3.2, GOLD]], foot: 'Source: Business Standard'}],
  P('pump5', 'Nikhil B · Khammam · CC BY 3.0', 'Then the increase came anyway'),
  [Meter, {bg: 'clip:b62', cr: 'PRANAY KHOBRAGADE · Pexels', head: 'By June', lines: [['PETROL AND DIESEL, PER LITRE', 0, 7.5, 0.6, RED, '+₹']], foot: 'About seven and a half rupees. Source: Business Standard'}],
  [WMap, {head: 'What really saved India', on: [['balt', '', 0.8]]}],
  [WMap, {head: 'Tankers came from everywhere', on: [['balt', 'RUSSIA', 0.4], ['usa', 'AMERICA', 1.2], ['brazil', 'BRAZIL', 1.9], ['alg', 'ALGERIA', 2.6, 34]]}],
  [WMap, {on: [['balt', '', 0], ['usa', '', 0], ['brazil', '', 0], ['alg', '', 0], ['russia', '', 0]], count: ['about 40', 'countries sold oil to India']}],
  [Num, {img: 'kozmino2', credit: 'premier.gov.ru · Kozmino oil port, 2009 · CC BY 4.0', k: 'RUSSIAN OIL, JUNE 2026', to: 2.7, dec: 1, suf: ' M', sub: 'barrels a day: more than half of all India imported'}],
  P('kozmino', 'premier.gov.ru · CC BY 4.0', 'Not simply friendship', 'RUSSIA', 'Shown: Putin opening the oil pipeline to the Pacific, 2009'),
  [Paper, {head: 'America let the oil through', bg: 'tanker1', lines: ['Temporary US waiver', 'Stranded Russian cargoes', 'may be sold'], stamp: 'ALLOWED', foot: 'Summary, not the original document'}],
  [WMap, {head: 'An escape route on someone else’s permission', on: [['russia', '', 0.3]], tint: [['USA', '#3d76b8', 0.8], ['RUS', '#8d3f3a', 0.3]]}],
  [Bars, {head: 'Crude that avoided Hormuz', bg: 'n_iss067e270600', items: [['Before', 0.55, WATER, '55%'], ['After', 0.7, GREEN, '70%']], foot: 'Source: Business Standard'}],
  P('n_iss067e270600', N + ' · the Gulf and the Strait of Hormuz', 'The Gulf changed its map too'),
  [RMap, {head: 'Saudi oil crossed the desert instead', cam0: [560, 580, 1.5], cam1: [640, 640, 1.35], pipe: true, sea2: true, labels: [['7 million barrels a day', 520, 470, 40, GREEN, 1.4], ['RED SEA', 330, 690, 32, WATER, 2.6]], foot: 'Simplified route'}],
  [Clip, {clip: 'delhiair', k: 'NEW DELHI', title: 'So India did not run dry', credit: 'Shantanu Kumar · Pexels'}],
  [Bill, {bg: 'clip:b74', cr: 'Parth Patel · Pexels', head: 'But look at the bill', stage: 0}],
  [Bill, {bg: 'clip:b75', cr: 'Parth Patel · Pexels', stage: 1}],
  [Bill, {bg: 'clip:b76', cr: 'Parth Patel · Pexels', stage: 2}],
  [Bill, {bg: 'clip:b77', cr: 'Parth Patel · Pexels', stage: 3}],
  [Num, {img: 'crowd', credit: 'fraboof · Hyderabad · CC BY-SA 2.0', k: 'SPREAD ACROSS THE COUNTRY', to: 30, pre: '~$', sub: 'for every single Indian'}],
  P('rupee', 'Monito · CC BY 2.0', 'You may not have seen that bill'),
  [Multi, {title: 'You saw it here', credit: 'ReDHumus.Org, Bernard Gagnon · CC BY-SA · md Jahangir alam, Pexels', items: [['busin', 'BUS FARE', -0.4], ['clip:puri', 'PLATE OF FOOD', 1.7], ['market', 'PRICES', 3]]}],
  [Clip, {clip: 'heli', title: 'And it is not over', note: 'Shown: a US helicopter over the Strait of Hormuz, 2021', credit: 'US Marine Corps / DVIDS, public domain'}],
  [Ships, {head: 'Ships checked passing through Hormuz', foot: 'Week to 16 December 2026. Source: UKMTO via Al Jazeera'}],
  [Clip, {clip: 'tanker', k: 'UNDER GUARD', title: 'Oil is flowing better, at a price', note: 'Shown: a tanker in the Strait of Hormuz, 2023', credit: 'US Navy, public domain'}],
  [Num, {img: 'rask', credit: 'Ras Laffan gas port, Qatar, 2006 · public domain, ' + W, k: 'QATAR, 2027', to: 33, pre: '−', suf: '%', sub: 'contracted gas for India: about a third less', c: RED}],
  [WMap, {head: 'Now compare India with China', tint: [['CHN', '#c8432f', 0.4]]}],
  [Barrels, {bg: 'clip:b86', cr: 'Toàn BDS · Pexels', head: 'Crude oil stored on land, January 2026', foot: 'One barrel here is about 39 million real barrels. Source: Carnegie Endowment'}],
  [Barrels, {bg: 'clip:b87', cr: 'Toàn BDS · Pexels', head: 'India’s government reserve', both: true, foot: 'One barrel here is about 39 million real barrels'}],
  [Bars, {head: 'What the world’s energy agency advises', bg: 'clip:b88', cr: 'Toàn BDS · Pexels', items: [['India’s government reserve', 0.09, RED, '8 days'], ['Advice to members', 1, GREEN, '90 days']], foot: 'India: days of use. Advice: days of net imports. Source: IEA'}],
  [Paper, {head: 'Can India catch up?', bg: 'clip:b89', cr: 'Dominik Zítka · Pexels', lines: ['The plan', 'New and bigger caves', 'Five sites'], stamp: 'EXISTS', foot: 'Summary, not the original document'}],
  [RMap, {head: 'The plan', cam0: [1330, 600, 1.35], pins: [['chandi', 'Chandikhol', 0.8, 24, GREEN], ['padur', 'Padur, bigger', 2.6, -24, GREEN], ['mang', 'Mangaluru, new cavern', 4, 24, GREEN]]}],
  [RMap, {head: 'Two more proposed', cam0: [1330, 600, 1.35], cam1: [1330, 480, 1.6], pins: [['bina', 'Bina', 1, 24, GOLD], ['bikaner', 'Bikaner', 1.8, -24, GOLD]]}],
  P('bikaner', 'Jakub Hałun · near Bikaner · CC BY-SA 4.0', 'Oil stored inside layers of salt', 'BIKANER'),
  [Bars, {head: 'If all of it is built', bg: 'clip:b93', cr: 'Toàn BDS · Pexels', items: [['Today', 0.225, RED, '9 days'], ['Full plan', 1, GREEN, 'up to 40']], foot: 'Source: Outlook Business'}],
  [Photo, {img: 'rupee', credit: 'Monito · CC BY 2.0', title: 'Here is the uncomfortable part', k: 'THE MONEY', pos: '70% 40%', z: 1.3}],
  [Bars, {head: 'One year’s money for the caves', bg: 'clip:b95', cr: 'Dominik Zítka · Pexels', items: [['Set aside', 1, WATER, '₹5,876 cr']], foot: 'Financial year 2025–26. Source: Outlook Business'}],
  [Bars, {head: 'One year’s money for the caves', bg: 'clip:b96', cr: 'Dominik Zítka · Pexels', items: [['Set aside', 1, WATER, '₹5,876 cr', -2], ['Used', 0.177, RED, '₹1,039 cr', 0.3]], foot: 'Financial year 2025–26. Source: Outlook Business'}],
  [Clip, {clip: 'tunnel', title: 'Rock takes years to dig', note: 'Shown: a tunnel being dug', credit: 'Dominik Zítka · Pexels'}],
  P('dubai', N + ' · Dubai, on the Gulf, at night', 'A crisis takes one night', 'THE GULF', undefined, {bright: 1.5}),
  [Cave, {cam: [1.6, 1.38, 960, 760], head: 'Oil in a cave is only half the answer', lvl: 0.5, big: '½'}],
  [Multi, {title: 'Oil and gas India does not have to ship in', credit: 'LoveofZ, Nizil Shah, Drmarathe · CC BY-SA', items: [['ebus', 'ELECTRIC BUS', 0.4, '76% 50%'], ['solarp', 'SOLAR PANEL', 1.7], ['kitchen', 'KITCHENS THAT SWITCH', 2.8, '80% 50%']]}],
  P('ebus', 'LoveofZ · Hyderabad airport · CC BY-SA 4.0', 'That is a reserve too', undefined, 'It just doesn’t look like one', {pos: '70% 60%', z: 1.1}),
  [Clip, {clip: 'crossing', head: 'The real question is not this', big: '8 days?', credit: 'Riaz Uddin · Pexels'}],
  [Clip, {clip: 'freight', k: 'INDIA KEPT MOVING', title: 'It did far more than that', credit: 'Aakash Bhavsar · Pexels'}],
  [Clip, {clip: 'boats', title: 'What will the next closed strait cost?', note: 'Shown: Iranian boats surround a tanker in Hormuz, 2023', credit: 'US Navy, public domain'}],
  [Clip, {clip: 'quarry', title: 'Will India still be digging?', note: 'Shown: an excavator cutting rock', credit: 'Val А · Pexels'}],
  [End, {bg: 'clip:b106', cr: 'Iman Gholamiyan · Pexels', }],
  [End, {bg: 'clip:b107', cr: 'Kelly · Pexels', q: true}],
];
const AT = timing.starts as number[];
const from = (i: number) => (i < AT.length ? Math.round(AT[i] * F) : EP13);
if (SC.length !== AT.length) throw new Error(`scenes ${SC.length} vs timing ${AT.length}`);
const NUDGE = 48, QR = 57;
export const Ep13: React.FC = () => (<AbsoluteFill style={{background: '#050b1a'}}>
  <FontLoader />
  {SC.map(([Comp, p]: any, i: number) => { const d = from(i + 1) - from(i); return <Sequence key={i} from={from(i)} durationInFrames={d}><Comp {...p} len={d / F} i={i} /></Sequence>; })}
  <Sequence from={from(NUDGE)} durationInFrames={4 * F}><Nudge /></Sequence>
  <Sequence from={from(QR)} durationInFrames={9 * F}><Qr /></Sequence>
  <Img src={staticFile('orbis_icon.png')} style={{position: 'absolute', right: 50, top: 44, width: 110, height: 110, opacity: 0.95}} />
</AbsoluteFill>);
export const Ep13Thumb: React.FC = () => (<AbsoluteFill style={{background: '#050b1a', overflow: 'hidden'}}>
  <FontLoader />
  <Img src={staticFile('ep13/img/tanker1.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
  <AbsoluteFill style={{background: 'linear-gradient(90deg, rgba(5,11,26,.96) 0%, rgba(5,11,26,.7) 45%, transparent 75%)'}} />
  <div style={{position: 'absolute', left: 50, top: 60, fontFamily: SANS, fontWeight: 700, lineHeight: 1, color: '#fff', textShadow: '0 6px 30px #000'}}><div style={{fontSize: 66}}>INDIA’S EMERGENCY OIL</div><div style={{fontSize: 350, color: '#ff5a48', marginTop: 20}}>8</div><div style={{fontSize: 170, marginTop: -30}}>DAYS</div></div>
  <Img src={staticFile('orbis_icon.png')} style={{position: 'absolute', right: 36, top: 32, width: 110, height: 110}} />
</AbsoluteFill>);
