import React from 'react';
import {Panel, PANEL, C, SANS, SERIF, useS, ease, expo} from '../lib';
import {Easing} from 'remotion';

const Wrap: React.FC<{bare?: boolean; children: React.ReactNode}> = ({bare, children}) =>
  bare ? <div style={{position: 'absolute', left: PANEL.x, top: PANEL.y, width: PANEL.w, height: PANEL.h}}>{children}</div> : <Panel>{children}</Panel>;

const LX = 60, RX = 490, CW = 370, BY = 340, BH = 262;

const TankerWar: React.FC<{p?: any}> = ({p = {}}) => {
  const t = useS();
  const kL = ease(0.3, 1.0, t), kR = ease(2.6, 3.3, t);
  const cL = Math.round(451 * ease(0.5, 2.5, t, Easing.out(Easing.quad)));
  const outline = ease(0.5, 1.5, t, expo);
  const slice = ease(1.6, 2.6, t, expo);
  const annL = ease(2.0, 3.0, t);
  const split = ease(2.8, 3.6, t);
  const rise = ease(3.0, 5.0, t, Easing.inOut(Easing.cubic));
  const bigR1 = ease(2.8, 3.6, t) * (1 - ease(5.0, 5.8, t));
  const bigR2 = ease(5.0, 6.0, t);
  const subR = ease(3.4, 4.2, t);
  const lblR = ease(5.4, 6.4, t);
  const capt = ease(6.6, 7.6, t);
  const pulse = 0.5 + 0.5 * Math.sin(t * 2.2);
  const redH = BH * 0.94 * rise;
  const sliceH = 8;
  const iraqW = CW * (283 / 451);

  return (
    <Wrap bare={p.bare}>
      <svg width={PANEL.w} height={PANEL.h} viewBox="0 0 920 780" style={{position: 'absolute', left: 0, top: 0}}>
        <defs>
          <linearGradient id="tw-r" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={C.red} /><stop offset="1" stopColor="#c8321f" /></linearGradient>
        </defs>
        <line x1={460} x2={460} y1={50} y2={680} stroke={C.blue} strokeOpacity={0.18 * kR} strokeWidth={1.5} />

        {/* left */}
        <text x={LX} y={72} fontFamily={SANS} fontWeight={600} fontSize={28} letterSpacing={5} fill={C.blue} opacity={kL}>1980S TANKER WAR</text>
        <text x={LX - 2} y={176} fontFamily={SERIF} fontStyle="italic" fontWeight={600} fontSize={110} fill={C.ice} opacity={Math.min(1, kL * 3)}>{cL}</text>
        <text x={LX} y={240} fontFamily={SANS} fontWeight={500} fontSize={28} fill={C.dim} opacity={ease(1.0, 1.8, t)}>ships attacked,</text>
        <text x={LX} y={276} fontFamily={SANS} fontWeight={500} fontSize={28} fill={C.dim} opacity={ease(1.0, 1.8, t)}>1981 to 1987</text>

        <rect x={LX} y={BY + BH * (1 - outline)} width={CW} height={BH * outline} rx={4} fill={C.blue} fillOpacity={0.05} stroke={C.blue} strokeOpacity={0.55} strokeWidth={1.5} strokeDasharray="8 7" />
        <rect x={LX} y={BY + BH - sliceH * slice} width={iraqW} height={sliceH * slice} fill={C.red} />
        <rect x={LX + iraqW} y={BY + BH - sliceH * slice} width={CW - iraqW} height={sliceH * slice} fill="#c8321f" />
        <g opacity={annL} transform={`translate(0 ${(1 - annL) * 10})`}>
          {['under 2% of', 'Gulf shipping', 'disrupted'].map((s, i) => <text key={i} x={LX + CW / 2} y={BY + 84 + i * 50} textAnchor="middle" fontFamily={SERIF} fontStyle="italic" fontWeight={600} fontSize={44} fill={C.ice}>{s}</text>)}
          <path d={`M${LX + CW / 2},${BY + BH - 66} v40`} stroke={C.red} strokeWidth={1.5} />
          <path d={`M${LX + CW / 2 - 6},${BY + BH - 30} l6,8 l6,-8`} stroke={C.red} strokeWidth={1.5} fill="none" />
        </g>
        <g opacity={split}>
          <text x={LX} y={BY + BH + 44} fontFamily={SANS} fontWeight={600} fontSize={28} letterSpacing={2} fill={C.ice}>Iraq 283</text>
          <text x={LX + CW} y={BY + BH + 44} textAnchor="end" fontFamily={SANS} fontWeight={600} fontSize={28} letterSpacing={2} fill={C.ice}>Iran 168</text>
        </g>

        {/* right */}
        <text x={RX} y={72} fontFamily={SANS} fontWeight={600} fontSize={28} letterSpacing={5} fill={C.red} opacity={kR}>2026</text>
        <text x={RX - 2} y={176} fontFamily={SERIF} fontStyle="italic" fontWeight={600} fontSize={110} fill={C.ice} opacity={bigR1}>85 to 88</text>
        <text x={RX - 2} y={176} fontFamily={SERIF} fontStyle="italic" fontWeight={600} fontSize={86} fill={C.red} opacity={bigR2}>single digits</text>
        <text x={RX} y={240} fontFamily={SANS} fontWeight={500} fontSize={28} fill={C.dim} opacity={subR}>daily transits fell</text>
        <text x={RX} y={276} fontFamily={SANS} fontWeight={500} fontSize={28} fill={C.dim} opacity={subR}>from 85 to 88 a day</text>

        <rect x={RX} y={BY} width={CW} height={BH} rx={4} fill="none" stroke={C.blue} strokeOpacity={0.55 * kR} strokeWidth={1.5} strokeDasharray="8 7" />
        <rect x={RX} y={BY + BH - redH} width={CW} height={redH} rx={4} fill="url(#tw-r)" opacity={0.88 + pulse * 0.12} />
        <text x={RX + CW / 2} y={BY + BH / 2 + 10} textAnchor="middle" fontFamily={SANS} fontWeight={600} fontSize={30} letterSpacing={8} fill={C.ice} opacity={rise > 0.7 ? 1 : 0}>DISRUPTED</text>
        <text x={RX} y={BY + BH + 44} fontFamily={SANS} fontWeight={600} fontSize={28} letterSpacing={2} fill={C.ice} opacity={lblR}>A few percent of normal</text>

        <g opacity={capt} transform={`translate(0 ${(1 - capt) * 10})`}>
          <line x1={LX} x2={860} y1={690} y2={690} stroke={C.blue} strokeOpacity={0.25} strokeWidth={1.5} />
          <text x={LX} y={726} fontFamily={SANS} fontWeight={500} fontSize={26} fill={C.dim}>Operation Earnest Will, July 1987 to Sept 1988:</text>
          <text x={LX} y={758} fontFamily={SANS} fontWeight={500} fontSize={26} fill={C.dim}>largest naval convoy operation since World War II</text>
        </g>
      </svg>
    </Wrap>
  );
};
export default TankerWar;
