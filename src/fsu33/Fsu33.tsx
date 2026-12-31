import React from 'react';
import {Talk, TalkThumb} from '../fsutalk/Talk';
import ep from './ep.json';
import th from './thumb.json';
export const FSU33_TOTAL = Math.round(ep.end * 30);
export const Fsu33: React.FC = () => <Talk ep={ep as any} />;
export const FsuThumb33: React.FC = () => <TalkThumb d={th as any} />;
