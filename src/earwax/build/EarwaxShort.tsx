import React from 'react';
import {
  AbsoluteFill, Audio, Composition, Img, interpolate, registerRoot, staticFile,
  useCurrentFrame, useVideoConfig,
} from 'remotion';
import '@fontsource/instrument-serif';
import '@fontsource/space-grotesk/500.css';
import '@fontsource/space-grotesk/700.css';
import beats from '../beats/beats.json';
import {AmbientStage, LUMINA_V3 as C} from '../../shared/LuminaPremiumKit';

const asset = (name: string) => staticFile('earwax/' + name);
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const motion = (f: number, a: number, b: number) => interpolate(f, [a, b], [0, 1], clamp);
const canal = 'M152 363 C260 343 320 423 455 398 S 645 289 794 325';
const pinna = 'M240 317 C181 270 256 237 251 149 C246 42 106 29 51 110 C-8 196 50 245 58 325 C66 404 28 503 101 552 C171 601 235 535 201 464 C182 426 115 432 124 376 C131 337 163 343 186 371';

const camera: Record<string, {zoom: number; x: number; y: number}> = {
  hook: {zoom: 1.17, x: 15, y: 82},
  push: {zoom: 1.39, x: -22, y: 35},
  block: {zoom: 1.64, x: -125, y: 25},
  drum: {zoom: 1.62, x: -203, y: 38},
  normal: {zoom: 1.25, x: 36, y: -15},
  protect: {zoom: 1.37, x: 34, y: -38},
  wipe: {zoom: 1.34, x: 135, y: -34},
  check: {zoom: 1.28, x: 66, y: 56},
};

const label: Record<string, [string, number, number]> = {
  block: ['Wax build-up', 574, 350],
  drum: ['Eardrum', 782, 312],
  protect: ['Protective wax', 365, 415],
  wipe: ['Outer ear', 140, 277],
};

function Ear({scene, f, p}: {scene: string; f: number; p: number}) {
  const insertion = scene === 'push';
  const cover = scene === 'cover';
  const blocked = scene === 'block' || scene === 'symptom' || scene === 'urgent';
  const outward = scene === 'flow';
  const swab = insertion || scene === 'hook' || cover;
  const waxX = outward ? 468 - 245 * p : insertion ? 310 + 242 * p : blocked ? 562 : cover ? 480 : 365;
  const waxY = 399 - 40 * Math.max(0, (waxX - 430) / 200);
  const location = insertion ? waxX - 35 : cover ? 450 : 290 - 100 * p;
  const check = scene === 'check';
  const wipe = scene === 'wipe' || scene === 'share' || scene === 'end';
  const emphasis = scene === 'drum' ? '#E85D5A' : '#26C6B8';
  const waves = scene === 'symptom' || scene === 'urgent';
  return <svg viewBox="0 0 900 625" width="100%" height="100%" aria-hidden="true">
    <defs>
      <linearGradient id="tissue" x2=".82" y2="1">
        <stop stopColor="#F4B7A3"/><stop offset=".31" stopColor="#B56563"/>
        <stop offset=".67" stopColor="#633B50"/><stop offset="1" stopColor="#2B2538"/>
      </linearGradient>
      <linearGradient id="wall" x2=".85" y2="1">
        <stop stopColor="#FFC4AA"/><stop offset=".45" stopColor="#9B505E"/>
        <stop offset="1" stopColor="#4C293A"/>
      </linearGradient>
      <linearGradient id="lumen" x2="0" y2="1">
        <stop stopColor="#0A1019"/><stop offset=".5" stopColor="#171724"/><stop offset="1" stopColor="#281725"/>
      </linearGradient>
      <radialGradient id="amber" cx=".35" cy=".2" r=".9">
        <stop stopColor="#FDE4A3"/><stop offset=".35" stopColor="#EAC071"/>
        <stop offset=".74" stopColor="#9C5B33"/><stop offset="1" stopColor="#5A312E"/>
      </radialGradient>
      <linearGradient id="cotton" x2="0" y2="1">
        <stop stopColor="#FFFCF5"/><stop offset=".54" stopColor="#D9E0E2"/><stop offset="1" stopColor="#788895"/>
      </linearGradient>
      <linearGradient id="shaft" x2="0" y2="1">
        <stop stopColor="#D9DFDF"/><stop offset=".53" stopColor="#81A1A4"/><stop offset="1" stopColor="#3B5360"/>
      </linearGradient>
      <radialGradient id="focus">
        <stop stopColor={emphasis} stopOpacity=".28"/><stop offset="1" stopColor={emphasis} stopOpacity="0"/>
      </radialGradient>
      <clipPath id="canalMask"><path d={canal} fill="none" stroke="#FFF" strokeWidth="113" strokeLinecap="round"/></clipPath>
    </defs>
    <ellipse cx="460" cy="433" rx="416" ry="154" fill="#08090D" opacity=".65"/>
    <path d={canal} fill="none" stroke="#302738" strokeWidth="195" strokeLinecap="round" transform="translate(0 18)"/>
    <path d={canal} fill="none" stroke="url(#tissue)" strokeWidth="186" strokeLinecap="round"/>
    <path d={canal} fill="none" stroke="url(#wall)" strokeWidth="148" strokeLinecap="round"/>
    <path d={canal} fill="none" stroke="url(#lumen)" strokeWidth="114" strokeLinecap="round"/>
    <path d="M178 303 C290 297 345 377 454 334 S660 241 788 266" fill="none" stroke="#FFE6D1" strokeOpacity=".33" strokeWidth="3"/>
    <path d="M179 430 C277 427 361 495 467 459 S663 369 774 386" fill="none" stroke="#DF8892" strokeOpacity=".39" strokeWidth="3"/>
    <path d={pinna} fill="#372433" stroke="#4E2B42" strokeWidth="26" strokeLinecap="round" transform="translate(4 12)"/>
    <path d={pinna} fill="url(#tissue)" stroke="#E4A096" strokeWidth="7" strokeLinecap="round"/>
    <path d="M150 134 C88 89 47 154 74 223 C91 265 105 281 94 344 M121 160 C157 145 204 168 193 220 C183 276 130 268 131 324" fill="none" stroke="#FFD7C1" strokeWidth="9" strokeLinecap="round" opacity=".42"/>
    <path d="M797 270 Q754 327 790 383" fill="#826984" fillOpacity=".72" stroke="#EABBAA" strokeWidth={scene === 'drum' ? 10 : 5}/>
    {(scene === 'drum' || check || scene === 'urgent') && <circle cx={check ? 228 : 783} cy={check ? 365 : 326} r={100 + 12 * Math.sin(f / 11)} fill="url(#focus)"/>}
    <g clipPath="url(#canalMask)">
      <g transform={`translate(${waxX} ${waxY}) scale(${blocked ? 1.23 + 0.15 * p : .75})`}>
        <path d="M-53 31 C-59 8 -39 5 -32 -17 C-24 -40 -10 -28 2 -38 C20 -51 43 -31 42 -13 C42 4 65 12 57 32 C43 46 -31 49 -53 31Z" fill="url(#amber)" stroke="#D79A53" strokeWidth="2"/>
        <path d="M-39 19 C-38 -3 -21 -3 -17 -18 M13 -23 Q26 -29 34 -15 M-15 32 Q13 42 37 28" fill="none" stroke="#F9D68F" strokeWidth="3" opacity=".57" strokeLinecap="round"/>
      </g>
      {scene === 'protect' && Array.from({length: 11}, (_, i) => {
        const a = (f * .008 + i * .227) % 1;
        return <circle key={i} cx={190 + a * 150} cy={378 + Math.sin(i * 2) * 30} r={3 + i % 3} fill="#B0DBD9" opacity={.55 * (1 - a)}/>;
      })}
      {outward && <path d="M574 398 Q426 471 245 386 M245 386 L278 383 M245 386 L267 414" fill="none" stroke="#26C6B8" strokeWidth="5" opacity={.49 + .45 * p} strokeLinecap="round"/>}
    </g>
    {label[scene] && (() => {
      const [name, x, y] = label[scene];
      const left = x > 520;
      const landing = left ? x - 100 : x + 84;
      return <g opacity={motion(f, 9, 21)}>
        <circle cx={x} cy={y} r={15 + Math.sin(f / 12) * 6} fill="none" stroke={emphasis} strokeOpacity=".4" strokeWidth="2"/>
        <circle cx={x} cy={y} r="4" fill={emphasis}/>
        <path d={`M${x} ${y - 12} L${landing} ${y - 103} h${left ? -85 : 76}`} fill="none" stroke={emphasis} strokeWidth="2"/>
        <text x={landing + (left ? -85 : 76)} y={y - 119} textAnchor={left ? 'start' : 'end'} fill="#F6F3EC" fontSize="20" fontWeight="700">{name}</text>
      </g>;
    })()}
    {swab && <g transform={`translate(${location} ${waxY - 3}) rotate(${insertion ? -5 : 11})`}>
      <rect x="-474" y="-10" width="448" height="20" rx="10" fill="url(#shaft)" stroke="#B6C9C8" strokeWidth="2"/>
      <path d="M-68 -11 C-48 -29 -11 -28 8 -15 C22 -6 21 9 8 16 C-11 27 -49 27 -68 12Z" fill="url(#cotton)" stroke="#EAEDE8" strokeWidth="2"/>
      {Array.from({length: 14}, (_, i) => <path key={i} d={`M${-65+i*5} ${-12+i%4} q8 -5 12 1`} stroke="#F9F8EE" strokeWidth="1.1" opacity=".65" fill="none"/>)}
      {scene === 'hook' && <path d="M0 12 Q8 4 18 9 Q22 19 7 19Z" fill="url(#amber)"/>}
    </g>}
    {check && <g transform={`translate(${-22 + p * 67} 361) rotate(-17)`}>
      <path d="M26 39 L5 143" fill="none" stroke="#547178" strokeWidth="29" strokeLinecap="round"/>
      <rect x="-20" y="-33" width="107" height="66" rx="26" fill="url(#shaft)" stroke="#B8CFCD" strokeWidth="3"/>
      <path d="M82 -24 L125 -12 L125 12 L82 24Z" fill="#313B44" stroke="#7FA6A8" strokeWidth="2"/>
      <path d="M128 -12 L238 -36 L238 35 L128 12 Z" fill="#D8F9D9" opacity=".17"/>
    </g>}
    {wipe && <g transform={`translate(${65 + 16 * p} ${434 - p * 87}) rotate(-24)`}>
      <path d="M-116 -55 Q-69 -75 12 -56 L46 -9 L23 54 Q-29 45 -96 77Z" fill="#C7E2DA" stroke="#F6F3EC" strokeWidth="4"/>
      <path d="M-86 -37 Q-35 -57 15 -32 M-70 40 L27 14" stroke="#779D9B" strokeWidth="3" opacity=".65" fill="none"/>
      <circle cx="77" cy="-67" r="27" fill="#15393A" stroke="#26C6B8" strokeWidth="3"/>
      <path d="M63 -68 L73 -59 L91 -78" fill="none" stroke="#91ECE1" strokeWidth="5" strokeLinecap="round"/>
    </g>}
    {waves && <g transform="translate(184 126)">
      <path d={Array.from({length: 94}, (_, i) => `${i ? 'L' : 'M'}${i * 6} ${Math.sin(i / 3 - f / 6) * Math.sin(i / 15) * (scene === 'urgent' && i > 51 ? 4 : 31)}`).join(' ')} fill="none" stroke={scene === 'urgent' ? '#E85D5A' : '#63D8D0'} strokeWidth="4" strokeLinecap="round"/>
    </g>}
  </svg>;
}

const App: React.FC<{cover?: boolean}> = ({cover = false}) => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  const seconds = frame / fps;
  const index = Math.max(0, beats.findLastIndex((b) => b.start <= seconds));
  const beat = beats[index];
  const f = frame - Math.round(beat.start * fps);
  const next = beats[index + 1]?.start ?? durationInFrames / fps;
  const span = Math.max(1, Math.round((next - beat.start) * fps));
  const p = Math.min(1, Math.max(0, f / span));
  const enter = motion(f, 0, 10);
  const keyColor = ['push','block','drum','urgent'].includes(beat.scene) ? C.coral : C.teal;
  const qr = !cover && seconds >= beats[10].start && seconds < beats[12].start;
  const ending = !cover && index === beats.length - 1;
  const shot = camera[beat.scene] ?? {zoom: 1, x: 0, y: 0};
  const zoom = cover ? 1.04 : shot.zoom + p * .102;
  const pan = cover ? '0px, 0px' : `${shot.x - 36*p}px, ${shot.y + Math.sin(frame/39)*12}px`;
  const title = cover ? 'Cotton buds?' : ending && seconds >= 85.6 ? 'Wipe the outside' : beat.title;
  return <AbsoluteFill style={{background: C.bg, color: C.ivory, overflow: 'hidden', fontFamily: C.sans}}>
    <AmbientStage accent={keyColor === C.coral ? 'coral' : 'teal'}/>
    {!cover && <Audio src={asset('voice.mp3')}/>}
    <div style={{position:'absolute', top: 100, left: 89, display:'flex', gap:19, alignItems:'center'}}>
      <Img src={asset('emblem.png')} style={{height:65, width:65, objectFit:'contain'}}/>
      <span style={{fontSize:26, fontWeight:700, letterSpacing:4.3}}>LUMINA</span>
    </div>
    <div style={{position:'absolute', top:cover ? 306 : 255, left:89, width:830, transform:`translateY(${cover ? 0 : (1-enter)*16}px)`}}>
      <div style={{width:68, height:3, background:keyColor, marginBottom:32}}/>
      <div style={{fontFamily:C.serif, fontSize:cover ? 152 : title.length > 32 ? 89 : title.length > 24 ? 100 : 118, lineHeight:.96, maxWidth:815, textWrap:'balance'}}>
        {title}
      </div>
      {cover && <div style={{marginTop:33, fontSize:43, lineHeight:1.1, color:'#D9ADA0'}}>Wax can move deeper</div>}
    </div>
    <div style={{position:'absolute', width:987, height:685, left:42, top:cover ? 670 : 657, transform:`translate(${pan}) scale(${zoom})`, transformOrigin:'52% 59%'}}>
      <Ear scene={cover ? 'cover' : beat.scene} f={f} p={p}/>
    </div>
    {!cover && <div style={{position:'absolute', left:90, top:1310, width:810, height:2, background:'#26343A'}}>
      <div style={{width:`${100*frame/(durationInFrames-1)}%`, height:2, background:keyColor}}/>
    </div>}
    {qr && <div style={{position:'absolute', left:90, top:1360, width:806, display:'flex', alignItems:'center', gap:25, padding:'17px 20px', background:C.glass, border:`1px solid ${C.glassBorder}`, borderRadius:18}}>
      <Img src={asset('qr.png')} style={{height:151, width:151, background:'#FFF', borderRadius:7, padding:6}}/>
      <div><div style={{fontSize:27, color:C.teal, marginBottom:11}}>Follow & share</div>
        <div style={{fontSize:29, fontWeight:700}}>Lumina Care on WhatsApp</div>
        <div style={{fontSize:27, marginTop:10}}>whatsapp.com/channel/<br/>0029Vb9PHDi7IUYOCbDnuX0P</div>
      </div>
    </div>}
    {ending && <div style={{position:'absolute', left:90, top:1360, width:815, display:'flex', gap:24, alignItems:'center', transform:`translateY(${(1-enter)*24}px)`}}>
      <Img src={asset('qr.png')} style={{height:146, width:146, background:'#FFF', borderRadius:7, padding:6}}/>
      <div><div style={{fontSize:29, marginBottom:7}}>Follow & share</div><div style={{fontSize:37, color:C.teal, marginBottom:8}}>app.luminamedical.in</div><div style={{fontSize:27}}>whatsapp.com/channel/<br/>0029Vb9PHDi7IUYOCbDnuX0P</div></div>
    </div>}
  </AbsoluteFill>;
};

export const EarwaxShort = App;
export const EarwaxCover = () => <App cover/>;
export const EARWAX_FRAMES = 2730;
const Root = () => <>
  <Composition id="EarwaxShort" component={EarwaxShort} durationInFrames={EARWAX_FRAMES} fps={30} width={1080} height={1920}/>
  <Composition id="EarwaxCover" component={EarwaxCover} durationInFrames={1} fps={30} width={1080} height={1920}/>
</>;
registerRoot(Root);

