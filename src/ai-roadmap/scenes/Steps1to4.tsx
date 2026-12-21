import React from 'react';
import {Burst, Card, Check, Chip, Cross, Label, Logo, Person, Pop, Ring, clamp01, eo, eio, lerp, pop, prog, useT} from '../ui';
import {C, FONT, THEMES} from '../theme';
import {StepFrame} from './StepFrame';
import {Icon} from '../Icons';
import {random} from 'remotion';

/* =================== STEP 1 : Python + Linear Algebra + Probability  (foundation) =================== */
const Matrix: React.FC<{t: number}> = ({t}) => {
  const vals = [[1, 0, 2], [3, 1, 0], [0, 4, 1]];
  return (
    <div style={{display: 'grid', gridTemplateColumns: 'repeat(3, 46px)', gap: 6}}>
      {vals.flat().map((v, i) => {
        const on = Math.floor((t * 3) % 9) === i;
        return <div key={i} style={{width: 46, height: 46, borderRadius: 10, background: on ? C.blue : '#E6ECFF', color: on ? '#fff' : C.inkSoft, fontFamily: FONT, fontWeight: 900, fontSize: 24, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{v}</div>;
      })}
    </div>
  );
};
const Bell: React.FC<{t: number}> = ({t}) => {
  const pts = Array.from({length: 41}).map((_, i) => {
    const x = i / 40;
    return `${20 + x * 200},${130 - Math.exp(-Math.pow((x - 0.5) * 5.2, 2)) * 100}`;
  });
  const dx = 0.5 + Math.sin(t * 2.2) * 0.32;
  const dy = 130 - Math.exp(-Math.pow((dx - 0.5) * 5.2, 2)) * 100;
  return (
    <svg width={240} height={150} viewBox="0 0 240 150">
      <polygon points={`20,130 ${pts.join(' ')} 220,130`} fill={`${C.indigo}33`} />
      <polyline points={pts.join(' ')} fill="none" stroke={C.indigo} strokeWidth={6} strokeLinecap="round" />
      <line x1={20} y1={130} x2={220} y2={130} stroke={C.inkSoft} strokeWidth={3} />
      <circle cx={20 + dx * 200} cy={dy} r={11} fill={C.amber} stroke="#fff" strokeWidth={4} />
    </svg>
  );
};

export const Step1: React.FC = () => {
  const t = useT();
  const m = eio(t, 18.94, 0.9);                    // tiles sink into foundation
  const fall = eo(t, 21.95, 0.9);                  // skip -> collapse
  const tiles = [
    {x: 70, at: 16.9, label: 'Python', body: <Logo id="python" size={150} tile={false} />},
    {x: 395, at: 17.5, label: 'Linear Algebra', body: <Matrix t={t} />},
    {x: 720, at: 18.1, label: 'Probability', body: <Bell t={t} />},
  ];
  const floors = Array.from({length: 6});
  const tilt = fall * -7;
  return (
    <StepFrame n={1} k="step1" title="Foundations">
      {/* tower floors */}
      <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, transformOrigin: '1000px 1190px', transform: `rotate(${tilt}deg) translateY(${fall * 40}px)`}}>
        {floors.map((_, k) => {
          const at = 19.2 + k * 0.45;
          const g = pop(t, at, {damping: 14, stiffness: 160, mass: 0.7});
          const w = 880 - k * 70;
          return (
            <div key={k} style={{position: 'absolute', left: 540 - w / 2, top: 1190 - (k + 1) * 106, width: w, height: 100, transformOrigin: '50% 100%', transform: `scaleY(${g})`, opacity: clamp01((t - at) / 0.12)}}>
              <div style={{width: '100%', height: '100%', borderRadius: 22, background: `linear-gradient(135deg, ${k % 2 ? C.indigo : C.blue}, ${C.cyan})`, boxShadow: '0 14px 30px rgba(59,91,255,0.35)', display: 'flex', alignItems: 'center', justifyContent: 'space-evenly', padding: '0 24px'}}>
                {Array.from({length: Math.max(3, 9 - k)}).map((_, i) => <div key={i} style={{width: 34, height: 44, borderRadius: 8, background: i % 3 === 0 ? C.amber : 'rgba(255,255,255,0.85)'}} />)}
              </div>
            </div>
          );
        })}
      </div>
      {/* the 3 foundation blocks (tiles) */}
      {tiles.map((tl, i) => {
        const top = lerp(640, 1190, m);
        const h = lerp(290, 170, m);
        const isMid = i === 1;
        const out = isMid ? fall : 0;
        return (
          <Pop key={i} at={tl.at} mode="up" dist={90} style={{left: tl.x, top, transform: undefined}}>
            <div style={{transform: `translate(${out * 140}px, ${out * 330}px) rotate(${out * 28}deg)`, opacity: 1 - out * 0.85, transformOrigin: 'center'}}>
              <Card w={290} h={h} style={{display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 6}}>
                <div style={{transform: `scale(${lerp(1, 0.52, m)})`, height: lerp(150, 70, m), display: 'flex', alignItems: 'center'}}>{tl.body}</div>
                <Label size={lerp(32, 28, m)}>{tl.label}</Label>
              </Card>
            </div>
          </Pop>
        );
      })}
      {/* skip -> red cross + dust */}
      <Pop at={22.0} style={{left: 540 - 90, top: 760}}><Cross size={180} /></Pop>
      <Pop at={22.3} mode="up" style={{left: 0, top: 1400, width: 1080, display: 'flex', justifyContent: 'center'}}><Chip text="SKIP IT = IT COLLAPSES" size={40} color={C.rose} /></Pop>
      <Burst at={21.98} x={540} y={1290} n={20} spread={320} colors={['#9FB3E8', '#C9D6FF', '#fff']} size={22} />
    </StepFrame>
  );
};

/* =================== STEP 2 : Clean data, regression, XGBoost  (half the war) =================== */
export const Step2: React.FC = () => {
  const t = useT();
  const sweep = eio(t, 24.9, 1.0);
  const rows = 5, cols = 4;
  const bad = new Set([1, 6, 9, 13, 14, 18]);
  const vals = ['NaN', '??', '—', '999'];
  const dim = eo(t, 27.9, 0.6);
  const ring = eo(t, 28.3, 1.0);
  const R = 200, circ = 2 * Math.PI * R;
  // regression points
  const pts = Array.from({length: 11}).map((_, i) => [30 + i * 36, 250 - i * 17 + (random(`p${i}`) - 0.5) * 70]);
  const lineP = eo(t, 25.6, 0.7);
  return (
    <StepFrame n={2} k="step2" title="Data & Classic ML">
      {/* big ring (final beat) */}
      <div style={{position: 'absolute', left: 540 - 270, top: 960 - 270 + (1 - pop(t, 28.2)) * 80, width: 540, height: 540, opacity: pop(t, 28.2), transform: `scale(${0.7 + 0.3 * pop(t, 28.2)})`}}>
        <svg width={540} height={540} viewBox="0 0 540 540">
          <circle cx={270} cy={270} r={R} fill="rgba(255,255,255,0.8)" stroke="rgba(15,163,127,0.18)" strokeWidth={50} />
          <circle cx={270} cy={270} r={R} fill="none" stroke={C.teal} strokeWidth={50} strokeLinecap="round" strokeDasharray={`${circ * 0.5 * ring} ${circ}`} transform="rotate(-90 270 270)" />
          <text x={270} y={300} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={110} fill={C.ink}>50%</text>
        </svg>
        <Pop at={29.2} mode="down" style={{left: 270 - 60, top: -50}}><svg width={120} height={140} viewBox="0 0 60 70"><rect x="8" y="4" width="5" height="64" rx="2" fill={C.ink} /><path d="M13 6h38l-10 14 10 14H13z" fill={C.amber} /></svg></Pop>
        <Pop at={29.1} mode="up" style={{left: 0, top: 560, width: 540, display: 'flex', justifyContent: 'center'}}><Chip text="HALF THE WAR WON" size={40} color={C.teal} /></Pop>
      </div>
      <div style={{opacity: 1 - dim * 0.88, transform: `scale(${1 - dim * 0.1})`, filter: `blur(${dim * 4}px)`}}>
        {/* A: messy -> clean table */}
        <Pop at={24.6} mode="up" style={{left: 70, top: 590}}>
          <Card w={940} h={400} style={{padding: 26}}>
            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14}}>
              <Label size={36} color={C.teal}>Clean the data</Label>
              <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 28, color: C.inkSoft}}>{Math.round(sweep * 100)}% clean</div>
            </div>
            <div style={{display: 'grid', gridTemplateColumns: `repeat(${cols}, 1fr)`, gap: 10}}>
              {Array.from({length: rows * cols}).map((_, i) => {
                const col = i % cols;
                const isBad = bad.has(i) && (col / cols) >= sweep - 0.001;
                const fixed = bad.has(i) && !isBad;
                return (
                  <div key={i} style={{height: 54, borderRadius: 12, background: isBad ? '#FFD9DF' : fixed ? '#CDF3E3' : '#EEF3FF', color: isBad ? C.rose : fixed ? C.teal : C.inkSoft,
                    fontFamily: FONT, fontWeight: 800, fontSize: 26, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                    {isBad ? vals[i % 4] : fixed ? '✓' : (10 + ((i * 7) % 80))}
                  </div>
                );
              })}
            </div>
            <div style={{position: 'absolute', top: 70, bottom: 0, left: 26 + sweep * 888, width: 8, background: `linear-gradient(180deg, ${C.teal}00, ${C.teal}, ${C.teal}00)`, opacity: sweep > 0 && sweep < 1 ? 1 : 0, boxShadow: `0 0 30px ${C.teal}`}} />
          </Card>
        </Pop>
        {/* B: regression */}
        <Pop at={25.4} mode="up" style={{left: 70, top: 1030}}>
          <Card w={455} h={340}>
            <Label size={32} color={C.blue} style={{position: 'absolute', left: 24, top: 18}}>Regression</Label>
            <svg width={455} height={340} viewBox="0 0 455 340">
              {pts.map(([x, y], i) => <circle key={i} cx={x + 20} cy={y + 50} r={9} fill={C.blue} opacity={clamp01((t - 25.45 - i * 0.04) / 0.1)} />)}
              <line x1={40} y1={310} x2={40 + 390 * lineP} y2={310 - 190 * lineP} stroke={C.rose} strokeWidth={7} strokeLinecap="round" />
            </svg>
          </Card>
        </Pop>
        {/* C: xgboost trees */}
        <Pop at={26.0} mode="up" style={{left: 555, top: 1030}}>
          <Card w={455} h={340}>
            <Label size={32} color={C.orange} style={{position: 'absolute', left: 24, top: 18}}>XGBoost</Label>
            <svg width={455} height={340} viewBox="0 0 455 340">
              {[0, 1, 2].map((k) => {
                const a = clamp01((t - 26.1 - k * 0.25) / 0.3);
                const cx = 90 + k * 140;
                return (
                  <g key={k} opacity={a} transform={`translate(${cx} 0) scale(${0.5 + 0.5 * a})`} style={{transformOrigin: `${cx}px 250px`}}>
                    <line x1={0} y1={120} x2={-36} y2={190} stroke={C.inkSoft} strokeWidth={5} /><line x1={0} y1={120} x2={36} y2={190} stroke={C.inkSoft} strokeWidth={5} />
                    <line x1={-36} y1={190} x2={-58} y2={250} stroke={C.inkSoft} strokeWidth={5} /><line x1={-36} y1={190} x2={-14} y2={250} stroke={C.inkSoft} strokeWidth={5} />
                    <circle cx={0} cy={120} r={20} fill={C.orange} /><circle cx={-36} cy={190} r={16} fill={C.amber} /><circle cx={36} cy={190} r={16} fill={C.amber} />
                    <circle cx={-58} cy={250} r={12} fill={C.green} /><circle cx={-14} cy={250} r={12} fill={C.green} />
                  </g>
                );
              })}
              <text x={228} y={318} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={24} fill={C.inkSoft}>error ↓ error ↓ error ↓</text>
            </svg>
          </Card>
        </Pop>
      </div>
      {/* magnifier sweeping the data card (understand the data) */}
      {t > 26.85 && t < 28.3 && (() => {
        const mp = eio(t, 26.85, 1.3);
        return (
          <div style={{position: 'absolute', left: 120 + mp * 640, top: 700 + Math.sin(mp * 6) * 40, opacity: 1 - prog(t, 28.0, 0.3)}}>
            <svg width={230} height={230} viewBox="0 0 100 100"><circle cx="42" cy="42" r="28" fill="rgba(255,255,255,0.45)" stroke={C.ink} strokeWidth="7" /><line x1="63" y1="63" x2="92" y2="92" stroke={C.ink} strokeWidth="10" strokeLinecap="round" /></svg>
          </div>
        );
      })()}
      <Burst at={29.2} x={540} y={900} n={22} spread={420} colors={[C.teal, C.amber, C.blue]} />
    </StepFrame>
  );
};

/* =================== STEP 3 : Deep learning (PyTorch, backprop, GPU) =================== */
const LAYERS = [3, 4, 4, 2];
const LX = [150, 390, 630, 870];
const nodeY = (l: number, i: number) => 800 + (i - (LAYERS[l] - 1) / 2) * 92;
export const Step3: React.FC = () => {
  const t = useT();
  const magic = eo(t, 37.9, 0.8);
  const fwd = t > 32.6 && t < 35.1;
  const back = t > 35.1 && t < 36.4;
  const edges: {a: [number, number]; b: [number, number]; l: number; k: number}[] = [];
  let ek = 0;
  for (let l = 0; l < LAYERS.length - 1; l++) for (let i = 0; i < LAYERS[l]; i++) for (let j = 0; j < LAYERS[l + 1]; j++) edges.push({a: [LX[l], nodeY(l, i)], b: [LX[l + 1], nodeY(l + 1, j)], l, k: ek++});
  const loss = Array.from({length: 30}).map((_, i) => 1 - Math.pow(i / 29, 0.55) * 0.88 + Math.sin(i * 1.7) * 0.03 * (1 - i / 29));
  const lossP = eo(t, 36.55, 1.3);
  return (
    <StepFrame n={3} k="step3" title="Deep Learning">
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        {edges.map((e, i) => {
          const a = eo(t, 31.95 + e.l * 0.3, 0.5);
          const hot = back && ((i + Math.floor(t * 12)) % 5 === 0);
          return <line key={i} x1={e.a[0]} y1={e.a[1]} x2={e.b[0]} y2={e.b[1]} stroke={hot ? C.rose : magic > 0 ? C.amber : C.indigo} strokeWidth={hot ? 5 : 3} opacity={a * (hot ? 0.95 : 0.4)} />;
        })}
        {edges.map((e, i) => {
          if (!(fwd || back)) return null;
          const ph = ((t * 1.4 + (i % 7) * 0.13) % 1);
          const q = back ? 1 - ph : ph;
          if ((i % 3) !== 0) return null;
          return <circle key={`p${i}`} cx={lerp(e.a[0], e.b[0], q)} cy={lerp(e.a[1], e.b[1], q)} r={9} fill={back ? C.rose : C.cyan} />;
        })}
        {LAYERS.map((n, l) => Array.from({length: n}).map((_, i) => {
          const a = pop(t, 31.95 + l * 0.3 + i * 0.05);
          const flash = back && (Math.floor(t * 8) + i + l) % 3 === 0;
          return <g key={`${l}${i}`} transform={`translate(${LX[l]} ${nodeY(l, i)}) scale(${a})`}>
            <circle r={36} fill={magic > 0 ? C.amber : flash ? C.rose : l === 0 ? C.cyan : l === 3 ? C.green : C.indigo} stroke="#fff" strokeWidth={6} />
          </g>;
        }))}
        {magic > 0 && <circle cx={540} cy={800} r={120 + magic * 380} fill="none" stroke={C.amber} strokeWidth={6} opacity={(1 - magic) * 0.8} />}
      </svg>
      <Pop at={35.1} mode="down" style={{left: 70, top: 590}}><Chip text="◀ BACKPROP" size={36} color={C.rose} /></Pop>
      <Pop at={37.9} mode="scale" style={{left: 640, top: 590}}><Chip text="✦ MAGIC" size={36} color={C.amber} fg={C.ink} /></Pop>
      <Burst at={37.9} x={540} y={800} n={30} spread={520} colors={[C.amber, '#fff', C.indigo, C.pink]} />
      {/* PyTorch tile */}
      <Pop at={33.9} mode="up" style={{left: 70, top: 1090}}>
        <Card w={290} h={300} style={{display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 14}}>
          <Logo id="pytorch" size={150} tile={false} /><Label size={34}>PyTorch</Label>
        </Card>
      </Pop>
      {/* GPU + loss */}
      <Pop at={36.3} mode="up" style={{left: 395, top: 1090}}>
        <Card w={615} h={300} style={{padding: 22}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
            <Logo id="nvidia" size={84} />
            <Label size={34} color={C.indigo}>GPU · Training</Label>
          </div>
          <svg width={570} height={190} viewBox="0 0 570 190" style={{marginTop: 8}}>
            <polyline fill="none" stroke={C.rose} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round"
              points={loss.slice(0, Math.max(2, Math.round(lossP * 30))).map((v, i) => `${14 + i * 19},${14 + (1 - v) * 150}`).join(' ')} />
            <text x={560} y={185} textAnchor="end" fontFamily={FONT} fontWeight={800} fontSize={22} fill={C.inkSoft}>loss ↓</text>
          </svg>
        </Card>
      </Pop>
    </StepFrame>
  );
};

/* =================== STEP 4 : Transformers & LLMs =================== */
const TOKENS = ['AI', 'models', 'read', 'every', 'word'];
export const Step4: React.FC = () => {
  const t = useT();
  const aOut = 1 - eo(t, 42.7, 0.4);
  const bIn = eo(t, 42.8, 0.5) * (1 - eo(t, 45.0, 0.4));
  const cIn = eo(t, 45.15, 0.5);
  const tx = TOKENS.map((_, i) => 130 + i * 205);
  const arcs = [[0, 1, 9], [1, 4, 6], [2, 3, 8], [3, 4, 10], [0, 2, 5], [1, 2, 7], [0, 4, 4]];
  const orbit = ['chat', 'code', 'search', 'image'];
  const heat = (i: number, j: number) => Math.min(1, Math.exp(-Math.abs(i - j) * 0.55) * 0.8 + random(`h${i}${j}`) * 0.35);
  const half = eio(t, 46.3, 0.9);
  return (
    <StepFrame n={4} k="step4" title="Transformers & LLMs">
      {/* A tokens + attention arcs */}
      <div style={{opacity: aOut}}>
        {TOKENS.map((w, i) => (
          <Pop key={i} at={40.8 + i * 0.12} mode="down" dist={50} style={{left: tx[i] - 90, top: 650}}>
            <div style={{width: 180, height: 90, borderRadius: 22, background: '#fff', border: `4px solid ${C.cyan}`, boxShadow: '0 12px 26px rgba(8,145,178,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontWeight: 900, fontSize: 38, color: C.ink}}>{w}</div>
          </Pop>
        ))}
        <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
          {arcs.map(([a, b, w], i) => {
            const ap = eo(t, 41.3 + i * 0.16, 0.5);
            const x1 = tx[a], x2 = tx[b], mid = (x1 + x2) / 2, dep = 120 + Math.abs(b - a) * 70;
            return <path key={i} d={`M ${x1} 745 Q ${mid} ${745 + dep} ${x2} 745`} fill="none" stroke={i % 2 ? C.indigo : C.cyan} strokeWidth={w} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - ap} opacity={0.75} />;
          })}
        </svg>
        <Pop at={41.7} mode="up" style={{left: 70, top: 1080}}>
          <Card w={940} h={260} style={{display: 'flex', alignItems: 'center', gap: 40, padding: '0 50px'}}>
            <Logo id="huggingface" size={170} /><div><Label size={58}>Transformers</Label><Label size={36} color={C.inkSoft} weight={700}>attention is all you need</Label></div>
          </Card>
        </Pop>
      </div>
      {/* B LLM core with apps */}
      <div style={{opacity: bIn}}>
        {orbit.map((ic, i) => {
          const ang = t * 0.9 + (i * Math.PI) / 2;
          const x = 540 + Math.cos(ang) * 330, y = 970 + Math.sin(ang) * 250;
          return (
            <React.Fragment key={i}>
              <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}><line x1={540} y1={970} x2={x} y2={y} stroke={C.cyan} strokeWidth={5} strokeDasharray="12 12" opacity={0.7} /></svg>
              <div style={{position: 'absolute', left: x - 70, top: y - 70, width: 140, height: 140, borderRadius: 38, background: '#fff', boxShadow: '0 16px 34px rgba(8,145,178,0.28)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Icon n={ic} size={80} color={C.cyan} /></div>
            </React.Fragment>
          );
        })}
        <div style={{position: 'absolute', left: 540 - 130, top: 970 - 130, width: 260, height: 260, borderRadius: '50%', background: `linear-gradient(145deg, ${C.cyan}, ${C.indigo})`, boxShadow: `0 0 0 ${18 + Math.sin(t * 5) * 6}px ${C.cyan}30, 0 30px 60px ${C.indigo}55`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontWeight: 900, fontSize: 84, color: '#fff'}}>LLM</div>
      </div>
      {/* C attention heatmap + half engineer */}
      <div style={{opacity: cIn}}>
        <Card w={540} h={540} style={{position: 'absolute', left: 70, top: 700, padding: 24}}>
          <div style={{display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 8}}>
            {Array.from({length: 36}).map((_, k) => {
              const i = Math.floor(k / 6), j = k % 6;
              const reveal = clamp01((t - 45.2 - (i + j) * 0.05) / 0.2);
              return <div key={k} style={{height: 70, borderRadius: 12, background: `rgba(8,145,178,${0.12 + heat(i, j) * 0.88 * reveal})`}} />;
            })}
          </div>
          <Label size={30} color={C.cyan} style={{marginTop: 10, textAlign: 'center'}}>Attention</Label>
        </Card>
        <div style={{position: 'absolute', left: 650, top: 700, width: 360, height: 420}}>
          <div style={{position: 'relative', width: 360, height: 360}}>
            <Person size={360} color="rgba(8,145,178,0.20)" />
            <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: `${half * 50}%`, overflow: 'hidden', display: 'flex', alignItems: 'flex-end'}}>
              <div style={{position: 'absolute', bottom: 0, left: 0}}><Person size={360} color={C.cyan} /></div>
            </div>
          </div>
          <Pop at={46.5} mode="up" style={{left: 0, top: 350, width: 360, display: 'flex', justifyContent: 'center'}}><Chip text="HALF ENGINEER" size={34} color={C.cyan} /></Pop>
        </div>
      </div>
      <Burst at={46.9} x={830} y={900} n={20} spread={300} colors={[C.cyan, C.indigo, C.amber]} />
    </StepFrame>
  );
};
