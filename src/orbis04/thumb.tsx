import React from 'react';
import {AbsoluteFill, Composition, registerRoot, Img, staticFile} from 'remotion';
import {Fonts} from './kit';
const AMBER = '#F7A62B';
const T: React.FC<{v: string}> = ({v}) => {
  const a = v === 'a';
  return (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 72% 50%, #3A1C12 0%, #140F1C 38%, #070B16 70%)', overflow: 'hidden'}}>
      <Fonts />
      {Array.from({length: 130}).map((_, i) => <div key={i} style={{position: 'absolute', left: (i * 733) % 1920, top: (i * 419 + i * i * 7) % 1080, width: 2 + (i % 3), height: 2 + (i % 3), borderRadius: 9, background: '#fff', opacity: 0.25 + (i % 5) * 0.1}} />)}
      <Img src={staticFile('nasa/mars.png')} style={{position: 'absolute', width: a ? 1240 : 1320, left: a ? 930 : 900, top: a ? -40 : -90, filter: 'saturate(1.55) contrast(1.15) hue-rotate(-12deg) brightness(0.92)'}} />
      <Img src={staticFile('nasa/sr1_cut.png')} style={{position: 'absolute', height: a ? 1230 : 1300, left: a ? 560 : 540, top: a ? -80 : -120, transform: `rotate(${a ? 22 : -20}deg)`, filter: 'brightness(1.3) contrast(1.12) drop-shadow(0 30px 40px rgba(0,0,0,0.75))'}} />
      <AbsoluteFill style={{background: 'linear-gradient(90deg, rgba(5,8,16,0.88) 0%, rgba(5,8,16,0.55) 38%, transparent 56%)'}} />
      <div style={{position: 'absolute', left: a ? 80 : 54, top: a ? 215 : 150, fontFamily: 'OR-Head', fontWeight: 700, fontSize: a ? 196 : 188, lineHeight: 1, letterSpacing: '-0.03em', color: '#FFFFFF', textShadow: '0 10px 40px rgba(0,0,0,0.8)'}}>
        {a ? <>NUCLEAR<br />TO<br /><span style={{color: AMBER, fontSize: 290}}>MARS</span></> : <>NUCLEAR<br />BY<br /><span style={{color: AMBER, fontSize: 300}}>2028?</span></>}
      </div>
    </AbsoluteFill>
  );
};
registerRoot(() => <>{['a', 'b'].map((v) => <Composition key={v} id={`Thumb-${v}`} component={T} defaultProps={{v}} width={1920} height={1080} fps={30} durationInFrames={1} />)}</>);
