import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Bg, Burst, Card, Chip, Label, Lock, Logo, Person, Pop, Ring, clamp01, eo, eio, lerp, pop, prog, useT} from '../ui';
import {C, FONT, THEMES} from '../theme';

/* smooth path through points (Catmull-Rom -> cubic bezier) */
export const smooth = (pts: [number, number][]) => {
  let d = `M ${pts[0][0]} ${pts[0][1]}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] ?? p2;
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C ${c1[0]} ${c1[1]}, ${c2[0]} ${c2[1]}, ${p2[0]} ${p2[1]}`;
  }
  return d;
};

/* ============ HOOK 1 : "Do you want to become an AI engineer?" (0 - 2.73) ============ */
export const Hook1: React.FC = () => {
  const t = useT();
  const th = THEMES.hook;
  const cs = pop(t, 0.05, {damping: 11, stiffness: 120, mass: 0.9});
  const pins = Array.from({length: 12});
  const draw = eo(t, 0.15, 1.0);
  const traces: string[] = [
    'M 400 700 H 250 V 560 H 100', 'M 540 690 V 520 H 420 V 380', 'M 680 700 V 540 H 840 V 420',
    'M 690 880 H 860 V 760 H 990', 'M 690 1010 H 880 V 1150 H 1000', 'M 400 880 H 220 V 960 H 80',
    'M 400 1010 H 260 V 1160 H 120', 'M 540 1090 V 1250 H 420 V 1400', 'M 680 1090 V 1280 H 820 V 1420',
  ];
  return (
    <AbsoluteFill>
      <Bg theme={th} />
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        {traces.map((d, i) => (
          <g key={i}>
            <path d={d} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - draw} stroke={C.blue} strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.55} />
            {draw >= 1 && <circle r={9} fill={C.cyan}>
              <animateMotion dur="2s" repeatCount="indefinite" path={d} begin={`${(i * 0.17).toFixed(2)}s`} />
            </circle>}
          </g>
        ))}
      </svg>
      {/* orbit rings */}
      {[560, 700].map((s, i) => (
        <div key={s} style={{position: 'absolute', left: 540 - s / 2, top: 890 - s / 2, width: s, height: s, borderRadius: '50%', border: `4px dashed ${i ? C.cyan : C.blue}66`,
          transform: `rotate(${(i ? -1 : 1) * t * 22}deg) scale(${cs})`}} />
      ))}
      {/* chip */}
      <div style={{position: 'absolute', left: 540 - 190, top: 890 - 190, width: 380, height: 380, transform: `scale(${0.3 + 0.7 * cs}) rotate(${(1 - cs) * -25}deg)`}}>
        {pins.map((_, i) => {
          const side = Math.floor(i / 3), k = i % 3;
          const pos = 70 + k * 120;
          const st: React.CSSProperties = side === 0 ? {left: pos, top: -26, width: 24, height: 38} : side === 1 ? {right: -26, top: pos, width: 38, height: 24} : side === 2 ? {left: pos, bottom: -26, width: 24, height: 38} : {left: -26, top: pos, width: 38, height: 24};
          return <div key={i} style={{position: 'absolute', borderRadius: 6, background: C.inkSoft, ...st}} />;
        })}
        <div style={{width: 380, height: 380, borderRadius: 78, background: `linear-gradient(145deg, ${C.blue}, ${C.indigo})`, boxShadow: `0 40px 90px ${C.blue}66, inset 0 4px 0 rgba(255,255,255,0.35)`,
          display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative'}}>
          <div style={{position: 'absolute', inset: 22, borderRadius: 60, border: '4px solid rgba(255,255,255,0.35)'}} />
          <div style={{fontFamily: FONT, fontWeight: 900, fontSize: 170, color: '#fff', letterSpacing: 4, textShadow: '0 8px 24px rgba(0,0,0,0.18)'}}>AI</div>
        </div>
      </div>
      {/* question bubble */}
      <Pop at={1.1} style={{left: 700, top: 640}}>
        <div style={{width: 190, height: 190, borderRadius: '50%', background: `linear-gradient(145deg, ${C.amber}, ${C.orange})`, border: '8px solid #fff', boxShadow: '0 24px 50px rgba(240,113,28,0.45)', display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontFamily: FONT, fontWeight: 900, fontSize: 130, color: '#fff', transform: `rotate(${Math.sin(t * 5) * 6}deg)`}}>?</div>
      </Pop>
      <Ring at={1.03} x={540} y={890} color={C.blue} />
      <Burst at={1.1} x={795} y={735} n={14} spread={230} size={14} />
      <Pop at={1.3} mode="up" style={{left: 0, top: 1300, width: 1080, display: 'flex', justifyContent: 'center'}}>
        <Chip text="AI ENGINEER ?" size={62} color={C.ink} />
      </Pop>
    </AbsoluteFill>
  );
};

/* ============ HOOK 2 : "Most people learn in the WRONG ORDER... so they quit midway" (2.73 - 7.29) ============ */
const CARDS: {t: number; id: string; label: string; wrong: number; x: number; y: number; rot: number}[] = [
  {t: 2.95, id: 'huggingface', label: 'LLMs', wrong: 1, x: 70, y: 400, rot: -4},
  {t: 3.4, id: 'python', label: 'Python', wrong: 4, x: 550, y: 420, rot: 3},
  {t: 3.85, id: 'langchain', label: 'Agents', wrong: 2, x: 60, y: 650, rot: 2.5},
  {t: 4.3, id: 'numpy', label: 'Math', wrong: 6, x: 560, y: 670, rot: -3},
  {t: 4.6, id: 'docker', label: 'Deploy', wrong: 3, x: 80, y: 900, rot: -2},
  {t: 4.85, id: 'pytorch', label: 'Deep Learning', wrong: 5, x: 545, y: 915, rot: 4},
];
export const Hook2: React.FC = () => {
  const t = useT();
  const th = THEMES.chaos;
  const fail = prog(t, 6.3, 0.5);
  const barP = eio(t, 5.25, 1.0);
  const stopAt = 0.46;
  const fill = Math.min(barP, 1) * stopAt;
  return (
    <AbsoluteFill>
      <Bg theme={th} />
      <Pop at={2.8} mode="down" style={{left: 0, top: 285, width: 1080, display: 'flex', justifyContent: 'center'}}>
        <Chip text="WRONG ORDER" size={46} color={C.rose} />
      </Pop>
      {CARDS.map((c, i) => {
        const shake = fail > 0 ? Math.sin(t * 40 + i) * 5 * (1 - fail) : 0;
        return (
          <Pop key={i} at={c.t} mode="drop" dist={300} style={{left: c.x, top: c.y}}>
            <div style={{transform: `rotate(${c.rot + Math.sin(t * 2 + i) * 1.2}deg) translateX(${shake}px)`}}>
              <Card w={440} h={200} style={{display: 'flex', alignItems: 'center', gap: 22, padding: '0 28px', opacity: 1 - fail * 0.3}}>
                <Logo id={c.id} size={120} />
                <Label size={40}>{c.label}</Label>
                <div style={{position: 'absolute', right: 14, top: 14, width: 52, height: 52, borderRadius: '50%', background: C.rose, color: '#fff', fontFamily: FONT, fontWeight: 900, fontSize: 30, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 8px 18px rgba(240,69,106,0.5)'}}>{c.wrong}</div>
              </Card>
            </div>
          </Pop>
        );
      })}
      {/* progress bar that dies halfway */}
      <Pop at={5.2} mode="up" style={{left: 70, top: 1190, width: 940}}>
        <Label size={34} color={C.inkSoft} weight={700} style={{marginBottom: 14}}>LEARNING JOURNEY</Label>
        <div style={{position: 'relative', height: 70, borderRadius: 35, background: 'rgba(255,255,255,0.85)', border: '3px solid #fff', boxShadow: '0 14px 30px rgba(30,50,130,0.15)', overflow: 'hidden'}}>
          <div style={{width: `${fill * 100}%`, height: '100%', background: `linear-gradient(90deg, ${C.blue}, ${C.cyan})`, borderRadius: 35}} />
          <div style={{position: 'absolute', left: `${stopAt * 100}%`, right: 0, top: 0, bottom: 0, opacity: fail, backgroundImage: 'repeating-linear-gradient(135deg, rgba(240,69,106,0.25) 0 14px, rgba(240,69,106,0.05) 14px 28px)'}} />
        </div>
        <div style={{position: 'absolute', left: `${fill * 100}%`, top: 38, transform: 'translateX(-50%)'}}><Person size={86} color={C.indigo} /></div>
        {fail > 0 && (
          <div style={{position: 'absolute', left: `${stopAt * 100}%`, top: 12, transform: `translate(-50%, ${(1 - pop(t, 6.3)) * -40}px) scale(${pop(t, 6.3)})`}}>
            <svg width={120} height={120} viewBox="0 0 48 48"><circle cx="24" cy="24" r="22" fill={C.rose} stroke="#fff" strokeWidth="3" /><path d="M15 15l18 18M33 15L15 33" stroke="#fff" strokeWidth="5" strokeLinecap="round" /></svg>
          </div>
        )}
      </Pop>
      <Pop at={6.5} mode="up" style={{left: 0, top: 1390, width: 1080, display: 'flex', justifyContent: 'center'}}>
        <Chip text="QUIT HALFWAY" size={44} color={C.ink} />
      </Pop>
    </AbsoluteFill>
  );
};

/* ============ HOOK 3 : "This is the real map!" (7.29 - 8.60) ============ */
const MAP_PTS: [number, number][] = [[170, 760], [690, 700], [200, 600], [700, 500], [210, 400], [690, 300], [220, 200], [540, 100]];
export const Hook3: React.FC = () => {
  const t = useT();
  const th = THEMES.map;
  const p = pop(t, 7.32, {damping: 14, stiffness: 120, mass: 0.9});
  const d = smooth(MAP_PTS);
  const draw = eo(t, 7.5, 0.95);
  return (
    <AbsoluteFill>
      <Bg theme={th} />
      <Pop at={7.35} mode="down" style={{left: 0, top: 290, width: 1080, display: 'flex', justifyContent: 'center'}}>
        <Chip text="THE REAL MAP" size={48} color={C.gold} fg={C.ink} />
      </Pop>
      <div style={{position: 'absolute', left: 90, top: 480, transform: `scale(${0.7 + 0.3 * p}) rotate(${(1 - p) * 5}deg)`, opacity: clamp01((t - 7.3) / 0.15)}}>
        <Card w={900} h={920} tint="#FFFBEF" style={{border: '6px solid #fff', boxShadow: '0 40px 80px rgba(150,100,0,0.28)'}}>
          <svg width={900} height={920} viewBox="0 0 900 920" style={{position: 'absolute', left: 0, top: 0}}>
            <defs><pattern id="g" width="60" height="60" patternUnits="userSpaceOnUse"><path d="M60 0H0V60" fill="none" stroke="#E8D9AE" strokeWidth="2" /></pattern></defs>
            <rect width="900" height="920" fill="url(#g)" />
            <g transform="translate(90 70)">
              <path d={d} fill="none" stroke="#fff" strokeWidth={34} strokeLinecap="round" opacity={0.9} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - draw} />
              <path d={d} fill="none" stroke={C.blue} strokeWidth={12} strokeLinecap="round" strokeDasharray="1 0" pathLength={1} style={{strokeDasharray: '0.02 0.012', strokeDashoffset: 1 - draw}} />
              {MAP_PTS.map(([x, y], i) => {
                const pp = pop(t, 7.55 + i * 0.09);
                return (
                  <g key={i} transform={`translate(${x} ${y}) scale(${pp})`}>
                    <circle r={34} fill={i === 7 ? C.amber : C.blue} stroke="#fff" strokeWidth={6} />
                    <text textAnchor="middle" y={13} fontFamily={FONT} fontWeight={900} fontSize={36} fill="#fff">{i === 7 ? '★' : i + 1}</text>
                  </g>
                );
              })}
            </g>
          </svg>
        </Card>
      </div>
    </AbsoluteFill>
  );
};

/* ============ TITLE : "AI Engineer Roadmap 2026 - 8 steps, no fluff, secret at the end" (8.6 - 15.9) ============ */
export const TitleScene: React.FC = () => {
  const t = useT();
  const th = THEMES.title;
  const lineP = eo(t, 8.75, 0.8), line2 = eo(t, 9.05, 0.8);
  const yr = eio(t, 10.9, 0.55);
  const year = Math.round(lerp(1990, 2026, yr));
  const nodes = Array.from({length: 8}).map((_, i) => [120 + i * 120, 1000 + Math.sin(i * 0.95) * 55] as [number, number]);
  const pathD = smooth(nodes);
  const pathP = eo(t, 11.25, 1.2);
  const lockP = pop(t, 13.55, {damping: 9, stiffness: 120, mass: 0.9});
  const shake = t > 14.3 && t < 15.0 ? Math.sin(t * 60) * 7 : 0;
  const glow = clamp01((t - 15.1) / 0.6);
  return (
    <AbsoluteFill>
      <Bg theme={th} />
      <div style={{position: 'absolute', left: 0, top: 290, width: 1080, textAlign: 'center'}}>
        <div style={{opacity: lineP, transform: `translateY(${(1 - lineP) * 60}px)`, fontFamily: FONT, fontWeight: 900, fontSize: 150, lineHeight: 1, color: C.ink, letterSpacing: -2}}>AI ENGINEER</div>
        <div style={{opacity: line2, transform: `translateY(${(1 - line2) * 60}px)`, fontFamily: FONT, fontWeight: 900, fontSize: 178, lineHeight: 1.05, letterSpacing: -2,
          background: `linear-gradient(90deg, ${C.blue}, ${C.indigo}, ${C.cyan})`, WebkitBackgroundClip: 'text', color: 'transparent'}}>ROADMAP</div>
      </div>
      <Pop at={10.85} mode="scale" style={{left: 0, top: 715, width: 1080, display: 'flex', justifyContent: 'center'}}>
        <div style={{padding: '8px 60px', borderRadius: 40, background: `linear-gradient(135deg, ${C.amber}, ${C.orange})`, boxShadow: '0 20px 44px rgba(242,113,28,0.45)', border: '6px solid #fff',
          fontFamily: FONT, fontWeight: 900, fontSize: 130, color: '#fff', letterSpacing: 4}}>{year}</div>
      </Pop>
      <Ring at={10.9} x={540} y={790} color={C.amber} size={800} />
      {/* path with 8 nodes */}
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        <path d={pathD} fill="none" stroke="#fff" strokeWidth={30} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - pathP} opacity={0.95} />
        <path d={pathD} fill="none" stroke={C.blue} strokeWidth={8} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - pathP} />
        {nodes.map(([x, y], i) => {
          const pp = pop(t, 11.3 + i * 0.13);
          return (
            <g key={i} transform={`translate(${x} ${y}) scale(${pp})`}>
              <circle r={38} fill={i % 2 ? C.indigo : C.blue} stroke="#fff" strokeWidth={7} />
              <text textAnchor="middle" y={14} fontFamily={FONT} fontWeight={900} fontSize={40} fill="#fff">{i + 1}</text>
            </g>
          );
        })}
      </svg>
      <Pop at={12.35} mode="left" style={{left: 70, top: 1130}}><Chip text="✓  8 STEPS" size={44} color={C.teal} /></Pop>
      <Pop at={12.75} mode="right" style={{left: 520, top: 1130}}><Chip text="✕  ZERO FLUFF" size={44} color={C.rose} /></Pop>
      {/* secret lock */}
      <div style={{position: 'absolute', left: 200 - 130, top: 1235, width: 260, height: 260, transform: `scale(${lockP}) translateX(${shake}px) rotate(${shake * 0.4}deg)`, opacity: clamp01((t - 13.5) / 0.15)}}>
        <div style={{position: 'absolute', inset: -40, borderRadius: '50%', background: `radial-gradient(circle, ${C.amber}${glow > 0 ? 'AA' : '33'} 0%, transparent 70%)`, opacity: 0.5 + glow * 0.5}} />
        <Lock size={260} />
      </div>
            <Pop at={13.9} mode="right" style={{left: 380, top: 1330}}><Chip text="SECRET AT THE END" size={38} color={C.ink} /></Pop>
      <Burst at={15.1} x={200} y={1360} n={18} spread={300} colors={[C.amber, C.gold, '#fff']} />
    </AbsoluteFill>
  );
};
