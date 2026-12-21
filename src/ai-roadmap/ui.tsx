import React, {createContext, useContext} from 'react';
import {AbsoluteFill, Easing, interpolate, random, spring, useCurrentFrame} from 'remotion';
import {FPS, WIDTH, HEIGHT} from './timing';
import {LOGOS} from './logos';
import {C, FONT, Theme} from './theme';

/* ---------- time helpers: scenes work in ABSOLUTE voice-over seconds ---------- */
export const SceneCtx = createContext<{start: number}>({start: 0});
export const useT = () => {
  const fr = useCurrentFrame();
  const {start} = useContext(SceneCtx);
  return start + fr / FPS;
};
export const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
export const ease = Easing.bezier(0.16, 1, 0.3, 1);
export const easeIO = Easing.bezier(0.65, 0, 0.35, 1);
export const prog = (t: number, a: number, d: number) => clamp01((t - a) / d);
export const eo = (t: number, a: number, d: number) => ease(prog(t, a, d));
export const eio = (t: number, a: number, d: number) => easeIO(prog(t, a, d));
export const pop = (t: number, a: number, cfg = {damping: 13, stiffness: 150, mass: 0.7}) =>
  t < a ? 0 : spring({frame: Math.round((t - a) * FPS), fps: FPS, config: cfg});
export const lerp = (a: number, b: number, p: number) => a + (b - a) * p;

/* ---------- Pop: generic entrance wrapper ---------- */
type Mode = 'scale' | 'up' | 'down' | 'left' | 'right' | 'fade' | 'drop';
export const Pop: React.FC<{
  at: number; out?: number; mode?: Mode; dist?: number; style?: React.CSSProperties; children?: React.ReactNode;
}> = ({at, out, mode = 'scale', dist = 70, style, children}) => {
  const t = useT();
  const p = pop(t, at);
  const o = clamp01((t - at) / 0.22) * (out !== undefined ? 1 - clamp01((t - out) / 0.3) : 1);
  let tr = '';
  if (mode === 'scale') tr = `scale(${0.55 + 0.45 * p})`;
  if (mode === 'up') tr = `translateY(${(1 - p) * dist}px)`;
  if (mode === 'down') tr = `translateY(${-(1 - p) * dist}px)`;
  if (mode === 'left') tr = `translateX(${-(1 - p) * dist}px)`;
  if (mode === 'right') tr = `translateX(${(1 - p) * dist}px)`;
  if (mode === 'drop') tr = `translateY(${-(1 - p) * dist}px) rotate(${(1 - p) * -8}deg)`;
  return <div style={{position: 'absolute', opacity: o, transform: tr, ...style}}>{children}</div>;
};

/* ---------- Background ---------- */
export const Bg: React.FC<{theme: Theme; dots?: boolean}> = ({theme, dots = true}) => {
  const fr = useCurrentFrame();
  const t = fr / FPS;
  const blobs = [
    {x: 220, y: 380, r: 620, c: theme.accent, ph: 0},
    {x: 880, y: 1100, r: 700, c: theme.accent2, ph: 2},
    {x: 300, y: 1650, r: 560, c: theme.accent, ph: 4},
  ];
  return (
    <AbsoluteFill style={{background: `linear-gradient(165deg, ${theme.from}, ${theme.to})`}}>
      {blobs.map((b, i) => (
        <div key={i} style={{
          position: 'absolute', left: b.x + Math.sin(t * 0.6 + b.ph) * 60 - b.r / 2, top: b.y + Math.cos(t * 0.5 + b.ph) * 70 - b.r / 2,
          width: b.r, height: b.r, borderRadius: '50%',
          background: `radial-gradient(circle, ${b.c}38 0%, ${b.c}00 68%)`,
        }} />
      ))}
      {dots && (
        <AbsoluteFill style={{
          backgroundImage: 'radial-gradient(rgba(25,45,130,0.11) 2px, transparent 2.5px)',
          backgroundSize: '56px 56px', backgroundPosition: `${(t * 6) % 56}px ${(t * 4) % 56}px`,
          WebkitMaskImage: 'radial-gradient(ellipse at 50% 45%, #000 0%, transparent 75%)',
        }} />
      )}
      {Array.from({length: 22}).map((_, i) => {
        const sp = 18 + random(`s${i}`) * 34;
        const x = random(`x${i}`) * WIDTH;
        const y = ((random(`y${i}`) * HEIGHT - t * sp) % HEIGHT + HEIGHT) % HEIGHT;
        const s = 4 + random(`z${i}`) * 9;
        return <div key={i} style={{position: 'absolute', left: x, top: y, width: s, height: s, borderRadius: '50%', background: theme.accent, opacity: 0.16 + random(`o${i}`) * 0.18}} />;
      })}
    </AbsoluteFill>
  );
};

/* ---------- Cards, chips, logos ---------- */
export const Card: React.FC<{w: number; h: number; style?: React.CSSProperties; children?: React.ReactNode; tint?: string}> = ({w, h, style, children, tint}) => (
  <div style={{
    width: w, height: h, borderRadius: 36, background: tint ?? 'rgba(255,255,255,0.80)',
    border: '2px solid rgba(255,255,255,0.95)', boxShadow: '0 28px 60px rgba(30,50,130,0.16), 0 4px 10px rgba(30,50,130,0.08)',
    position: 'relative', overflow: 'hidden', ...style,
  }}>{children}</div>
);

export const Chip: React.FC<{text: string; color?: string; fg?: string; size?: number; style?: React.CSSProperties}> = ({text, color = C.blue, fg = '#fff', size = 34, style}) => (
  <div style={{
    display: 'inline-flex', alignItems: 'center', padding: `${size * 0.28}px ${size * 0.7}px`, borderRadius: 999, background: color, color: fg,
    fontFamily: FONT, fontWeight: 800, fontSize: size, letterSpacing: 0.5, boxShadow: `0 10px 24px ${color}55`, whiteSpace: 'nowrap', ...style,
  }}>{text}</div>
);

export const Logo: React.FC<{id: keyof typeof LOGOS | string; size?: number; tile?: boolean; mono?: string}> = ({id, size = 120, tile = true, mono}) => {
  const l = LOGOS[id];
  if (!l) return null;
  const svg = (
    <svg viewBox="0 0 24 24" width={tile ? size * 0.58 : size} height={tile ? size * 0.58 : size}>
      <path d={l.path} fill={mono ?? l.hex} />
    </svg>
  );
  if (!tile) return svg;
  return (
    <div style={{width: size, height: size, borderRadius: size * 0.26, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 16px 36px rgba(30,50,130,0.18)', border: '2px solid #fff'}}>
      {svg}
    </div>
  );
};

export const Label: React.FC<{children: React.ReactNode; size?: number; color?: string; weight?: number; style?: React.CSSProperties}> = ({children, size = 36, color = C.ink, weight = 800, style}) => (
  <div style={{fontFamily: FONT, fontSize: size, fontWeight: weight, color, letterSpacing: 0.3, ...style}}>{children}</div>
);

/* ---------- Step header + roadmap progress HUD ---------- */
export const Progress: React.FC<{step: number; accent: string}> = ({step, accent}) => {
  const t = useT();
  const nodes = Array.from({length: 8});
  const x0 = 110, gap = 123;
  return (
    <div style={{position: 'absolute', left: 0, top: 262, width: WIDTH, height: 70}}>
      <div style={{position: 'absolute', left: x0, top: 33, width: gap * 7, height: 6, borderRadius: 3, background: 'rgba(30,50,130,0.15)'}} />
      <div style={{position: 'absolute', left: x0, top: 33, width: gap * (step - 1) * eo(t, 0, 0) + 0, height: 6, borderRadius: 3, background: accent}} />
      {nodes.map((_, i) => {
        const n = i + 1;
        const done = n < step, cur = n === step;
        const sc = cur ? 1 + 0.08 * Math.sin(t * 5) : 1;
        return (
          <div key={i} style={{
            position: 'absolute', left: x0 + gap * i - 25, top: 10, width: 50, height: 50, borderRadius: '50%', transform: `scale(${sc})`,
            background: done || cur ? accent : '#fff', border: `4px solid ${done || cur ? accent : 'rgba(30,50,130,0.22)'}`,
            boxShadow: cur ? `0 0 0 10px ${accent}30` : 'none', display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: FONT, fontWeight: 900, fontSize: 24, color: done || cur ? '#fff' : C.inkSoft,
          }}>{done ? '✓' : n}</div>
        );
      })}
    </div>
  );
};

export const StepHeader: React.FC<{n: number; title: string; at: number; accent: string}> = ({n, title, at, accent}) => {
  const t = useT();
  const p = eo(t, at, 0.7);
  return (
    <div style={{position: 'absolute', left: 70, top: 370, width: 940, height: 150}}>
      <div style={{position: 'absolute', left: 0, top: -10, opacity: p, transform: `translateX(${(1 - p) * -90}px)`,
        fontFamily: FONT, fontWeight: 900, fontSize: 170, lineHeight: 1, color: 'transparent', WebkitTextStroke: `5px ${accent}`}}>
        {String(n).padStart(2, '0')}
      </div>
      <div style={{position: 'absolute', left: 290, top: 20, opacity: p, transform: `translateX(${(1 - p) * 80}px)`}}>
        <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 30, letterSpacing: 6, color: accent}}>STEP {n} / 8</div>
        <div style={{fontFamily: FONT, fontWeight: 900, fontSize: 56, color: C.ink, marginTop: 4, lineHeight: 1.05, maxWidth: 650}}>{title}</div>
      </div>
    </div>
  );
};

/* ---------- Effects ---------- */
export const Burst: React.FC<{at: number; x: number; y: number; n?: number; colors?: string[]; spread?: number; size?: number}> = ({at, x, y, n = 26, colors = [C.blue, C.amber, C.rose, C.teal, C.indigo], spread = 420, size = 16}) => {
  const t = useT();
  const p = prog(t, at, 1.3);
  if (t < at || p >= 1) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: 0, height: 0}}>
      {Array.from({length: n}).map((_, i) => {
        const ang = random(`a${i}${at}`) * Math.PI * 2;
        const d = (0.35 + random(`d${i}${at}`) * 0.65) * spread * ease(p);
        const g = 160 * p * p;
        const rot = random(`r${i}${at}`) * 720 * p;
        const s = size * (0.6 + random(`s${i}${at}`) * 0.8);
        return <div key={i} style={{position: 'absolute', left: Math.cos(ang) * d, top: Math.sin(ang) * d + g, width: s, height: s * (i % 3 === 0 ? 2.2 : 1), borderRadius: i % 2 ? 3 : '50%', background: colors[i % colors.length], opacity: 1 - p * p, transform: `rotate(${rot}deg)`}} />;
      })}
    </div>
  );
};

export const Ring: React.FC<{at: number; x: number; y: number; color: string; size?: number}> = ({at, x, y, color, size = 700}) => {
  const t = useT();
  const p = prog(t, at, 0.9);
  if (t < at || p >= 1) return null;
  return <div style={{position: 'absolute', left: x - size / 2, top: y - size / 2, width: size, height: size, borderRadius: '50%', border: `8px solid ${color}`, opacity: (1 - p) * 0.7, transform: `scale(${0.15 + ease(p) * 0.85})`}} />;
};

/* ---------- Scene wrapper with transition + camera ---------- */
export type Trans = 'none' | 'fade' | 'circle' | 'wipe' | 'slide' | 'zoom' | 'diag' | 'stripes' | 'flip' | 'down';
export const TRANS_SEC = 0.55;
export const SceneRoot: React.FC<{start: number; trans: Trans; cam?: number; children: React.ReactNode}> = ({start, trans, cam = 0.05, children}) => {
  const fr = useCurrentFrame();
  const t = fr / FPS;
  const p = trans === 'none' ? 1 : eio(t, 0, TRANS_SEC);
  const push = 1 + cam * (t / 6);
  let style: React.CSSProperties = {};
  switch (trans) {
    case 'fade': style = {opacity: p}; break;
    case 'circle': style = {clipPath: `circle(${p * 150}% at 50% 60%)`}; break;
    case 'wipe': style = {clipPath: `inset(0 ${(1 - p) * 100}% 0 0)`}; break;
    case 'down': style = {clipPath: `inset(0 0 ${(1 - p) * 100}% 0)`}; break;
    case 'slide': style = {transform: `translateY(${(1 - p) * 100}%)`}; break;
    case 'zoom': style = {opacity: clamp01(p * 1.6), transform: `scale(${1.5 - 0.5 * p})`, filter: `blur(${(1 - p) * 14}px)`}; break;
    case 'diag': style = {clipPath: `polygon(0 0, ${p * 220}% 0, ${p * 220 - 110}% 100%, 0 100%)`}; break;
    case 'stripes': {
      const w = p * 108;
      style = {WebkitMaskImage: `repeating-linear-gradient(90deg, #000 0px, #000 ${w}px, transparent ${w}px, transparent 108px)`};
      break;
    }
    case 'flip': style = {transform: `perspective(1800px) rotateY(${(1 - p) * -80}deg)`, transformOrigin: 'left center', opacity: clamp01(p * 2)}; break;
    default: break;
  }
  const sweepP = trans === 'none' ? 2 : prog(t, 0, TRANS_SEC + 0.1);
  return (
    <AbsoluteFill style={style}>
      <AbsoluteFill style={{transform: `scale(${push})`, transformOrigin: '50% 55%'}}>{children}</AbsoluteFill>
      {sweepP < 1 && (
        <div style={{position: 'absolute', top: -200, left: -400 + sweepP * 2000, width: 260, height: HEIGHT + 400, transform: 'rotate(14deg)',
          background: 'linear-gradient(90deg, rgba(255,255,255,0), rgba(255,255,255,0.75), rgba(255,255,255,0))', opacity: 0.8}} />
      )}
    </AbsoluteFill>
  );
};

/* ---------- Small reusable icons (inline SVG) ---------- */
export const Check: React.FC<{size?: number; color?: string}> = ({size = 44, color = C.green}) => (
  <svg width={size} height={size} viewBox="0 0 48 48"><circle cx="24" cy="24" r="22" fill={color} /><path d="M13 25l8 8 15-17" stroke="#fff" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
export const Cross: React.FC<{size?: number; color?: string}> = ({size = 44, color = C.rose}) => (
  <svg width={size} height={size} viewBox="0 0 48 48"><circle cx="24" cy="24" r="22" fill={color} /><path d="M15 15l18 18M33 15L15 33" stroke="#fff" strokeWidth="5" strokeLinecap="round" /></svg>
);
export const Lock: React.FC<{size?: number; color?: string; open?: number}> = ({size = 120, color = C.amber, open = 0}) => (
  <svg width={size} height={size} viewBox="0 0 64 64">
    <path d={`M20 28 V20 a12 12 0 0 1 24 0 V${28 - open * 10}`} transform={`translate(0 ${-open * 4})`} fill="none" stroke={C.ink} strokeWidth="6" strokeLinecap="round" />
    <rect x="12" y="28" width="40" height="30" rx="8" fill={color} stroke={C.ink} strokeWidth="3" />
    <circle cx="32" cy="42" r="4.5" fill={C.ink} /><rect x="30.5" y="43" width="3" height="8" rx="1.5" fill={C.ink} />
  </svg>
);
export const Person: React.FC<{size?: number; color?: string}> = ({size = 200, color = C.blue}) => (
  <svg width={size} height={size} viewBox="0 0 100 100"><circle cx="50" cy="32" r="20" fill={color} /><path d="M10 96c0-26 18-40 40-40s40 14 40 40z" fill={color} /></svg>
);
