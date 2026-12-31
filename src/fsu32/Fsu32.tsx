import React from 'react';
import {Talk, TalkThumb} from '../fsutalk/Talk';
import ep from './ep.json';
import th from './thumb.json';
export const FSU32_TOTAL = Math.round(ep.end * 30);
export const Fsu32: React.FC = () => <Talk ep={ep as any} />;
export const FsuThumb32: React.FC = () => <TalkThumb d={th as any} />;
