import React from 'react';
import {Composition} from 'remotion';
import {Lymph, FRAMES} from './Video';
import {T1, T2, T3, T4, T5} from './Thumb';
export const Root: React.FC = () => (<><Composition id="Lymph" component={Lymph} durationInFrames={FRAMES} fps={30} width={1920} height={1080} /><Composition id="T1" component={T1} durationInFrames={1} fps={30} width={1280} height={720} /><Composition id="T2" component={T2} durationInFrames={1} fps={30} width={1280} height={720} /><Composition id="T3" component={T3} durationInFrames={1} fps={30} width={1280} height={720} /><Composition id="T4" component={T4} durationInFrames={1} fps={30} width={1280} height={720} /><Composition id="T5" component={T5} durationInFrames={1} fps={30} width={1280} height={720} /></>);
