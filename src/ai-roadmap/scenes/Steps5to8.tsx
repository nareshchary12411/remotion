import React from 'react';
import {Burst, Card, Check, Chip, Cross, Label, Logo, Pop, Ring, clamp01, eo, eio, lerp, pop, prog, useT} from '../ui';
import {Icon} from '../Icons';
import {C, FONT} from '../theme';
import {StepFrame} from './StepFrame';
import {random} from 'remotion';

/* =================== STEP 5 : Prompts, embeddings, vector DB -> memory -> fewer lies =================== */
export const Step5: React.FC = () => {
  const t = useT();
  const aOut = 1 - eo(t, 51.8, 0.4);
  const typed = 'Explain RAG simply…';
  const n = Math.floor(clamp01((t - 48.95) / 0.75) * typed.length);
  const gaugeIn = eo(t, 51.9, 0.6);
  const needle = t < 53.3 ? -150 + Math.sin(t * 14) * 12 : lerp(-150, -28, eio(t, 53.3, 1.0));
  const green = t > 54.1;
  const dots = Array.from({length: 24}).map((_, i) => ({cl: i % 3, x: 80 + (i % 3) * 120 + random(`ex${i}`) * 70, y: 40 + Math.floor(random(`ey${i}`) * 140)}));
  const clc = [C.orange, C.indigo, C.teal];
  const arrow = (top: number, at: number) => (
    <Pop at={at} mode="fade" style={{left: 540 - 24, top}}>
      <svg width={48} height={50} viewBox="0 0 48 50"><path d="M24 4v34M10 26l14 16 14-16" stroke={C.orange} strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
    </Pop>
  );
  return (
    <StepFrame n={5} k="step5" title="Prompts & RAG">
      <div style={{opacity: aOut}}>
        <Pop at={48.85} mode="up" style={{left: 70, top: 590}}>
          <Card w={940} h={230} style={{padding: 26}}>
            <Label size={30} color={C.orange}>PROMPT</Label>
            <div style={{marginTop: 14, height: 96, borderRadius: 24, background: '#FFF4EA', border: `3px solid ${C.orange}55`, display: 'flex', alignItems: 'center', padding: '0 28px', fontFamily: FONT, fontWeight: 700, fontSize: 40, color: C.ink}}>
              {typed.slice(0, n)}<span style={{width: 4, height: 48, background: C.orange, marginLeft: 4, opacity: Math.floor(t * 3) % 2}} />
            </div>
          </Card>
        </Pop>
        {arrow(832, 49.6)}
        <Pop at={49.8} mode="up" style={{left: 70, top: 890}}>
          <Card w={940} h={230} style={{padding: 26}}>
            <Label size={30} color={C.indigo}>EMBEDDINGS</Label>
            <svg width={500} height={190} viewBox="0 0 500 190" style={{position: 'absolute', left: 24, top: 44}}>
              {dots.map((d, i) => <circle key={i} cx={d.x} cy={d.y} r={9} fill={clc[d.cl]} opacity={clamp01((t - 50.0 - i * 0.025) / 0.1)} />)}
            </svg>
            <div style={{position: 'absolute', right: 30, top: 80, width: 340, padding: '18px 22px', borderRadius: 20, background: '#EEE9FF', fontFamily: 'Consolas, monospace', fontWeight: 700, fontSize: 30, color: C.indigo, lineHeight: 1.35}}>[0.12, −0.80,<br />0.45, 0.07 …]</div>
          </Card>
        </Pop>
        {arrow(1122, 50.55)}
        <Pop at={50.7} mode="up" style={{left: 70, top: 1180}}>
          <Card w={940} h={230} style={{padding: 26, display: 'flex', alignItems: 'center', gap: 40}}>
            <Icon n="db" size={150} color={C.teal} fill="#D7F5EA" />
            <div>
              <Label size={44} color={C.teal}>Vector Database</Label>
              <Label size={30} color={C.inkSoft} weight={700}>nearest match → context</Label>
            </div>
            <div style={{position: 'absolute', right: 40, top: 60, width: 110, height: 110, borderRadius: '50%', border: `8px solid ${C.teal}`, opacity: 0.4 + 0.6 * Math.abs(Math.sin(t * 4))}} />
          </Card>
        </Pop>
      </div>
      {/* B : memory -> fewer hallucinations */}
      <div style={{opacity: gaugeIn}}>
        <Pop at={51.95} mode="down" style={{left: 0, top: 600, width: 1080, display: 'flex', justifyContent: 'center'}}><Chip text="HALLUCINATIONS" size={42} color={C.rose} /></Pop>
        <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
          {[['#F0456A', -180], ['#FFB020', -120], ['#22B573', -60]].map(([col, a0], i) => {
            const r = 330, rr = 250, a = (Number(a0) * Math.PI) / 180, b = ((Number(a0) + 60) * Math.PI) / 180;
            const P = (rad: number, ang: number) => `${540 + Math.cos(ang) * rad} ${1010 + Math.sin(ang) * rad}`;
            return <path key={i} d={`M ${P(r, a)} A ${r} ${r} 0 0 1 ${P(r, b)} L ${P(rr, b)} A ${rr} ${rr} 0 0 0 ${P(rr, a)} Z`} fill={String(col)} opacity={0.92} />;
          })}
          <g transform={`translate(540 1010) rotate(${needle})`}>
            <polygon points="-14,0 0,-300 14,0" fill={C.ink} transform="rotate(90) translate(0 0)" style={{transformOrigin: '0 0'}} />
          </g>
          <circle cx={540} cy={1010} r={34} fill={C.ink} />
        </svg>
        <Pop at={52.3} mode="left" style={{left: 70, top: 1170}}>
          <Card w={440} h={230} style={{display: 'flex', alignItems: 'center', gap: 22, padding: '0 28px'}}><Icon n="db" size={110} color={C.orange} fill="#FFE6D1" /><Label size={44}>Memory</Label></Card>
        </Pop>
        <Pop at={52.6} mode="right" style={{left: 570, top: 1170}}>
          <Card w={440} h={230} style={{display: 'flex', alignItems: 'center', gap: 22, padding: '0 28px'}}><Icon n="robot" size={110} color={C.indigo} fill="#E6E0FF" /><Label size={44}>LLM</Label></Card>
        </Pop>
        <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
          <line x1={510} y1={1285} x2={570} y2={1285} stroke={C.orange} strokeWidth={8} strokeDasharray="10 10" strokeDashoffset={-t * 60} />
        </svg>
        {green && <Pop at={54.1} mode="scale" style={{left: 0, top: 1425, width: 1080, display: 'flex', justifyContent: 'center'}}><Chip text="✓ FEWER LIES" size={44} color={C.green} /></Pop>}
      </div>
      <Burst at={54.15} x={540} y={760} n={18} spread={340} colors={[C.green, C.amber, '#fff']} />
    </StepFrame>
  );
};

/* =================== STEP 6 : Agents =================== */
export const Step6: React.FC = () => {
  const t = useT();
  const doOut = 1 - eo(t, 59.4, 0.4);
  const robotP = pop(t, 56.08, {damping: 9, stiffness: 130, mass: 0.8});
  const tasks = [['calendar', 57.0], ['mail', 57.9], ['code', 58.6]] as const;
  const stack = [
    {at: 59.55, icon: 'tool', label: 'Tools', color: C.pink, extra: ['search', 'code', 'db', 'mail']},
    {at: 60.55, icon: 'plan', label: 'Planning', color: C.indigo, extra: ['1', '2', '3']},
    {at: 61.55, icon: 'shield', label: 'Guardrails', color: C.teal, extra: ['rail']},
  ];
  return (
    <StepFrame n={6} k="step6" title="AI Agents">
      <div style={{position: 'absolute', left: 540 - 110, top: 580, width: 220, height: 220, transform: `scale(${robotP})`, opacity: clamp01((t - 56.0) / 0.1)}}>
        <div style={{position: 'absolute', inset: -20, borderRadius: '50%', background: `radial-gradient(circle, ${C.pink}55, transparent 70%)`}} />
        <div style={{width: 220, height: 220, borderRadius: 60, background: `linear-gradient(145deg, #fff, #FFE3EF)`, border: '6px solid #fff', boxShadow: `0 28px 60px ${C.pink}55`, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `translateY(${Math.sin(t * 3) * 6}px)`}}>
          <Icon n="robot" size={150} color={C.pink} fill="#FFD1E4" sw={3.5} />
        </div>
      </div>
      <Ring at={56.08} x={540} y={690} color={C.pink} size={800} />
      <div style={{opacity: doOut}}>
        <Pop at={56.95} mode="up" style={{left: 70, top: 850}}>
          <Card w={940} h={540} style={{padding: 30}}>
            <div style={{display: 'flex', gap: 20, alignItems: 'center', marginBottom: 20}}>
              <div style={{opacity: 0.5, display: 'flex', alignItems: 'center', gap: 12, textDecoration: 'line-through'}}><Icon n="chat" size={64} color={C.inkSoft} /><Label size={38} color={C.inkSoft}>TALKS</Label></div>
              <div style={{fontFamily: FONT, fontSize: 52, fontWeight: 900, color: C.pink}}>+</div>
              <div style={{display: 'flex', alignItems: 'center', gap: 12}}><Icon n="gear" size={64} color={C.pink} /><Label size={38} color={C.pink}>DOES THE WORK</Label></div>
            </div>
            {tasks.map(([ic, at], i) => (
              <Pop key={i} at={at} mode="left" dist={80} style={{left: 30, top: 130 + i * 128, width: 880}}>
                <div style={{height: 108, borderRadius: 28, background: '#FFF1F7', display: 'flex', alignItems: 'center', gap: 24, padding: '0 28px'}}>
                  <Icon n={ic} size={64} color={C.pink} />
                  <div style={{flex: 1, height: 22, borderRadius: 11, background: '#fff', overflow: 'hidden'}}><div style={{width: `${eo(t, at + 0.1, 0.6) * 100}%`, height: '100%', background: C.pink}} /></div>
                  <div style={{opacity: clamp01((t - at - 0.6) / 0.1), transform: `scale(${pop(t, at + 0.6)})`}}><Check size={60} /></div>
                </div>
              </Pop>
            ))}
          </Card>
        </Pop>
      </div>
      {stack.map((s, i) => (
        <Pop key={i} at={s.at} mode="right" dist={140} style={{left: 70, top: 850 + i * 186}}>
          <Card w={940} h={166} style={{display: 'flex', alignItems: 'center', gap: 30, padding: '0 34px'}}>
            <div style={{width: 110, height: 110, borderRadius: 30, background: `${s.color}22`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Icon n={s.icon} size={74} color={s.color} /></div>
            <Label size={50} color={s.color}>{s.label}</Label>
            <div style={{flex: 1}} />
            {s.extra.map((e, k) => (
              <div key={k} style={{opacity: clamp01((t - s.at - 0.25 - k * 0.12) / 0.2), transform: `scale(${0.6 + 0.4 * pop(t, s.at + 0.25 + k * 0.12)})`}}>
                {e === 'rail' ? <div style={{width: 200, height: 66, borderTop: `8px solid ${s.color}`, borderBottom: `8px solid ${s.color}`, position: 'relative'}}><div style={{position: 'absolute', left: (t * 120) % 170, top: 14, width: 34, height: 34, borderRadius: '50%', background: C.amber}} /></div>
                  : ['1', '2', '3'].includes(e) ? <div style={{width: 62, height: 62, borderRadius: '50%', background: s.color, color: '#fff', fontFamily: FONT, fontWeight: 900, fontSize: 34, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{e}</div>
                  : <Icon n={e} size={62} color={s.color} />}
              </div>
            ))}
          </Card>
        </Pop>
      ))}
    </StepFrame>
  );
};

/* =================== STEP 7 : Docker, cloud, monitoring -> deploy =================== */
export const Step7: React.FC = () => {
  const t = useT();
  const aOut = 1 - eo(t, 65.8, 0.35);
  const bIn = eo(t, 65.9, 0.5);
  const live = eo(t, 67.2, 0.5);
  const users = Math.round(live * eo(t, 67.4, 1.0) * 1284);
  const rows = [
    {at: 63.8, logo: 'docker', label: 'Docker', sub: 'package it'},
    {at: 64.4, logo: 'googlecloud', label: 'Cloud', sub: 'host it'},
    {at: 65.0, logo: 'grafana', label: 'Monitoring', sub: 'watch it'},
  ];
  return (
    <StepFrame n={7} k="step7" title="Deploy & Monitor">
      <div style={{opacity: aOut}}>
        {rows.map((r, i) => (
          <React.Fragment key={i}>
            <Pop at={r.at} mode="left" dist={160} style={{left: 70, top: 600 + i * 270}}>
              <Card w={940} h={220} style={{display: 'flex', alignItems: 'center', gap: 36, padding: '0 40px'}}>
                <Logo id={r.logo} size={150} />
                <div><Label size={56}>{r.label}</Label><Label size={34} color={C.inkSoft} weight={700}>{r.sub}</Label></div>
                <div style={{flex: 1}} />
                {i === 0 && <Icon n="rocket" size={90} color={C.blue} />}
                {i === 1 && <Icon n="cloud" size={100} color={C.blue} fill="#DCE8FF" />}
                {i === 2 && <svg width={190} height={90} viewBox="0 0 190 90"><polyline fill="none" stroke={C.green} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" points={`0,70 ${[20, 45, 30, 60, 40, 75, 25].map((v, k) => `${(k + 1) * 26},${90 - v - Math.sin(t * 4 + k) * 6}`).join(' ')}`} /></svg>}
              </Card>
            </Pop>
            {i < 2 && <Pop at={r.at + 0.3} mode="fade" style={{left: 540 - 20, top: 818 + i * 270}}><svg width={40} height={50} viewBox="0 0 40 50"><path d="M20 4v30M8 24l12 14 12-14" stroke={C.blue} strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg></Pop>}
          </React.Fragment>
        ))}
      </div>
      {/* B : browser mock - not deployed vs live */}
      <div style={{opacity: bIn, transform: `translateY(${(1 - bIn) * 60}px)`}}>
        <Card w={940} h={760} style={{position: 'absolute', left: 70, top: 610}}>
          <div style={{height: 100, background: '#E6EEFB', display: 'flex', alignItems: 'center', gap: 14, padding: '0 26px'}}>
            {['#F0456A', '#FFB020', '#22B573'].map((c) => <div key={c} style={{width: 24, height: 24, borderRadius: '50%', background: c}} />)}
            <div style={{flex: 1, marginLeft: 16, height: 62, borderRadius: 31, background: '#fff', display: 'flex', alignItems: 'center', padding: '0 24px', gap: 14, fontFamily: FONT, fontWeight: 800, fontSize: 32, color: live > 0.5 ? C.green : C.inkSoft}}>
              {live > 0.5 ? <><Icon n="shield" size={36} color={C.green} />https://myapp.ai</> : <span style={{textDecoration: 'line-through', textDecorationColor: C.rose}}>localhost:3000</span>}
            </div>
          </div>
          <div style={{padding: 36, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 26}}>
            <div style={{display: 'flex', gap: 24}}>
              <div style={{width: 380, height: 190, borderRadius: 28, background: live > 0.5 ? '#E3F8EE' : '#EEF1F6', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
                <Label size={90} color={live > 0.5 ? C.green : C.inkSoft}>{users}</Label><Label size={30} color={C.inkSoft} weight={700}>USERS</Label>
              </div>
              <div style={{width: 380, height: 190, borderRadius: 28, background: '#EEF3FF', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                <svg width={300} height={120} viewBox="0 0 300 120"><polyline fill="none" stroke={live > 0.5 ? C.blue : '#B9C3DA'} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" points={live > 0.5 ? '0,100 60,80 110,90 170,40 230,50 300,10' : '0,100 300,100'} /></svg>
              </div>
            </div>
            {live < 0.5 ? (
              <Pop at={66.0} mode="scale" style={{position: 'relative'} as any}><Chip text="✕  DOESN'T COUNT" size={46} color={C.rose} /></Pop>
            ) : (
              <div style={{transform: `scale(${0.8 + 0.2 * pop(t, 67.25)})`}}><Chip text="●  LIVE" size={54} color={C.green} style={{boxShadow: `0 0 0 ${10 + Math.sin(t * 6) * 6}px ${C.green}33`}} /></div>
            )}
            <div style={{display: 'flex', alignItems: 'center', gap: 14, padding: '18px 40px', borderRadius: 999, background: t > 67.1 ? C.blue : '#CBD6EE', color: '#fff', fontFamily: FONT, fontWeight: 900, fontSize: 44, transform: `scale(${t > 67.1 && t < 67.3 ? 0.94 : 1})`}}><Icon n="rocket" size={50} color="#fff" />DEPLOY</div>
          </div>
        </Card>
      </div>
      <Burst at={67.3} x={540} y={900} n={26} spread={480} colors={[C.green, C.blue, C.amber]} />
    </StepFrame>
  );
};

/* =================== STEP 8 : 3 real projects, open source, proof > certificate =================== */
export const Step8: React.FC = () => {
  const t = useT();
  const aOut = 1 - eo(t, 72.4, 0.4);
  const bIn = eo(t, 72.55, 0.5);
  const grid = Array.from({length: 70}).map((_, i) => random(`g${i}`));
  const gp = eo(t, 70.8, 1.3);
  const beam = t < 73.2 ? Math.sin((t - 72.5) * 8) * 2 : lerp(2, 15, 1 - Math.pow(1 - prog(t, 73.2, 0.8), 3)) + Math.sin((t - 74) * 9) * 1.2 * clamp01((t - 74) / 0.2) * (1 - clamp01((t - 74) / 0.8));
  const ang = (beam * Math.PI) / 180;
  const L = 330;
  const lp = [540 - Math.cos(ang) * L, 880 - Math.sin(ang) * L];
  const rp = [540 + Math.cos(ang) * L, 880 + Math.sin(ang) * L];
  const projs = [{at: 69.3, ic: 'rocket', c: C.blue}, {at: 69.9, ic: 'robot', c: C.indigo}, {at: 70.5, ic: 'db', c: C.teal}];
  return (
    <StepFrame n={8} k="step8" title="Proof of Work">
      <div style={{opacity: aOut}}>
        {projs.map((p, i) => (
          <Pop key={i} at={p.at} mode="up" style={{left: 70 + i * 325, top: 590}}>
            <Card w={290} h={340} style={{display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 14}}>
              <Icon n={p.ic} size={120} color={p.c} fill={`${p.c}22`} />
              <Label size={34}>Project {i + 1}</Label>
              <div style={{width: 200, height: 16, borderRadius: 8, background: '#E4ECD6', overflow: 'hidden'}}><div style={{width: `${eo(t, p.at + 0.15, 0.6) * 100}%`, height: '100%', background: C.green}} /></div>
              <div style={{position: 'absolute', right: 16, top: 16, transform: `scale(${pop(t, p.at + 0.7)})`}}><Check size={56} /></div>
            </Card>
          </Pop>
        ))}
        <Pop at={70.7} mode="up" style={{left: 70, top: 970}}>
          <Card w={940} h={430} style={{padding: 30}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 20, marginBottom: 18}}>
              <Logo id="github" size={96} /><Label size={44}>Open Source</Label>
              <div style={{flex: 1}} />
              <div style={{transform: `scale(${pop(t, 71.6)})`, opacity: clamp01((t - 71.6) / 0.1)}}><Chip text="⑂ PR MERGED" size={32} color={C.indigo} /></div>
            </div>
            <div style={{display: 'grid', gridTemplateColumns: 'repeat(14, 1fr)', gap: 8}}>
              {grid.map((v, i) => {
                const col = Math.floor(i / 5);
                const on = clamp01((gp * 16 - col) / 1.2);
                const lvl = v > 0.75 ? 3 : v > 0.5 ? 2 : v > 0.25 ? 1 : 0;
                const colr = ['#E4ECD6', '#B7E08A', '#6CC04A', '#2F8F2F'][lvl];
                return <div key={i} style={{height: 46, borderRadius: 9, background: colr, opacity: 0.25 + 0.75 * on, transform: `scale(${0.6 + 0.4 * on})`}} />;
              })}
            </div>
          </Card>
        </Pop>
      </div>
      {/* B : proof outweighs certificate */}
      <div style={{opacity: bIn}}>
        <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
          <polygon points="540,880 440,1180 640,1180" fill={C.inkSoft} opacity={0.85} />
          <rect x={400} y={1176} width={280} height={30} rx={12} fill={C.inkSoft} />
          <g transform={`rotate(${beam} 540 880)`}><rect x={540 - L - 20} y={868} width={2 * L + 40} height={26} rx={13} fill={C.ink} /></g>
          <circle cx={540} cy={880} r={26} fill={C.amber} stroke="#fff" strokeWidth={6} />
          <line x1={lp[0]} y1={lp[1]} x2={lp[0] - 130} y2={lp[1] + 250} stroke={C.ink} strokeWidth={5} /><line x1={lp[0]} y1={lp[1]} x2={lp[0] + 130} y2={lp[1] + 250} stroke={C.ink} strokeWidth={5} />
          <line x1={rp[0]} y1={rp[1]} x2={rp[0] - 130} y2={rp[1] + 250} stroke={C.ink} strokeWidth={5} /><line x1={rp[0]} y1={rp[1]} x2={rp[0] + 130} y2={rp[1] + 250} stroke={C.ink} strokeWidth={5} />
        </svg>
        <div style={{position: 'absolute', left: lp[0] - 160, top: lp[1] + 230, width: 320, textAlign: 'center'}}>
          <Card w={320} h={210} style={{display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8}}><Icon n="doc" size={96} color={C.inkSoft} fill="#F4F6FB" /><Label size={34} color={C.inkSoft}>Certificate</Label></Card>
        </div>
        <div style={{position: 'absolute', left: rp[0] - 160, top: rp[1] + 230, width: 320}}>
          <Card w={320} h={210} style={{display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8, boxShadow: `0 28px 60px ${C.green}77`}}><div style={{display: 'flex', gap: 10, alignItems: 'center'}}><Logo id="github" size={84} /><Icon n="rocket" size={84} color={C.green} /></div><Label size={38} color={C.green}>PROOF</Label></Card>
        </div>
        <Pop at={73.9} mode="up" style={{left: 0, top: 640, width: 1080, display: 'flex', justifyContent: 'center'}}><Chip text="PROOF  >  CERTIFICATE" size={44} color={C.green} /></Pop>
      </div>
    </StepFrame>
  );
};
