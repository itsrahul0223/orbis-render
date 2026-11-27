import React from 'react';
import {AbsoluteFill} from 'remotion';
import {BG, FontLoader, Backdrop, StudyCard, Verdict, TermDecode, GREEN, Kicker} from './kit';

export const KitDemo: React.FC = () => (
  <AbsoluteFill style={{background: BG}}>
    <FontLoader /><Backdrop />
    <Kicker t="KIT V2 DEMO" />
    <StudyCard x={110} y={140} w={900} d={0.2} hiAt={1} journal="Indian J Med Res · 2023" title="Factors associated with unexplained sudden deaths among adults aged 18–45 years in India" lines={['Multicentric matched case–control study, 47 hospitals.', '729 cases compared with 2,916 matched controls.', 'Two vaccine doses: lower odds of sudden death (OR 0.51).', 'Family history and binge drinking raised the odds.']} hi={2} />
    <Verdict x={1180} y={180} d={2.2} text="MYTH" />
    <Verdict x={1180} y={420} d={2.8} text="SAFE" c={GREEN} />
    <TermDecode x={1100} y={720} d={3.2} parts={[{p: 'hyper', m: 'high'}, {p: 'kal', m: 'potassium'}, {p: 'emia', m: 'in blood'}]} size={70} />
  </AbsoluteFill>
);
