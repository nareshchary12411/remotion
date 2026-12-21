import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Bg, Burst, Card, Check, Chip, Cross, Label, Logo, Lock, Pop, Ring, clamp01, eo, eio, lerp, pop, prog, useT} from '../ui';
import {Icon} from '../Icons';
import {C, FONT, THEMES} from '../theme';
import {SCENES, SceneKey} from '../timing';

const SecretFrame: React.FC<{n: number; k: SceneKey; children: React.ReactNode}> = ({n, k, children}) => {
  const t = useT();
  const s = SCENES[k].start;
  return (
    <AbsoluteFill>
      <Bg theme={THEMES.secret} />
      <Pop at={s + 0.1} mode="down" style={{left: 0, top: 270, width: 1080, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 22}}>
        <Lock size={96} open={1} />
        <Chip text={`SECRET ${n} / 6`} size={48} color={C.ink} />
      </Pop>
      <div style={{position: 'absolute', left: 0, top: 400, width: 1080, display: 'flex', justifyContent: 'center', gap: 18}}>
        {Array.from({length: 6}).map((_, i) => <div key={i} style={{width: i + 1 === n ? 70 : 24, height: 24, borderRadius: 12, background: i + 1 <= n ? C.gold : 'rgba(30,50,130,0.2)', transition: 'none'}} />)}
      </div>
      {children}
    </AbsoluteFill>
  );
};

/* ---- 1 : ship a project every month > ten courses ---- */
export const Secret1: React.FC = () => {
  const t = useT();
  const aOut = 1 - eo(t, 80.65, 0.35);
  const launch = eio(t, 79.0, 1.2);
  const grow = eo(t, 81.0, 0.9);
  return (
    <SecretFrame n={1} k="secret1">
      <div style={{opacity: aOut}}>
        <Pop at={78.4} mode="up" style={{left: 140, top: 520}}>
          <Card w={800} h={700} style={{padding: 30}}>
            <Label size={44} color={C.gold}>EVERY MONTH</Label>
            <div style={{display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 10, marginTop: 24}}>
              {Array.from({length: 28}).map((_, i) => <div key={i} style={{height: 70, borderRadius: 14, background: i === 27 ? C.gold : '#FFF0C2', opacity: clamp01((t - 78.5 - i * 0.02) / 0.15)}} />)}
            </div>
            <div style={{position: 'absolute', left: 300 + launch * 330, top: 360 - launch * 480, transform: `rotate(${45}deg) scale(${0.8 + launch * 0.5})`, opacity: 1 - prog(t, 80.0, 0.4)}}><Icon n="rocket" size={200} color={C.blue} fill="#DCE5FF" /></div>
          </Card>
        </Pop>
        <Pop at={79.4} mode="up" style={{left: 0, top: 1280, width: 1080, display: 'flex', justifyContent: 'center'}}><Chip text="SHIP 1 SMALL PROJECT" size={44} color={C.blue} /></Pop>
      </div>
      <div style={{opacity: eo(t, 80.8, 0.4)}}>
        <Card w={940} h={780} style={{position: 'absolute', left: 70, top: 520}}>
          {/* 10 courses bar vs 1 project bar */}
          <div style={{position: 'absolute', left: 120, bottom: 150, width: 260, height: 520 * 0.28 * grow, borderRadius: 24, background: 'linear-gradient(180deg,#C9D2E8,#AEB9D6)'}} />
          <div style={{position: 'absolute', left: 560, bottom: 150, width: 260, height: 520 * grow, borderRadius: 24, background: `linear-gradient(180deg, ${C.amber}, ${C.gold})`, boxShadow: `0 20px 50px ${C.gold}88`}}>
            <div style={{position: 'absolute', left: 0, right: 0, top: -90, display: 'flex', justifyContent: 'center', opacity: grow}}><Icon n="rocket" size={90} color={C.blue} fill="#DCE5FF" /></div>
          </div>
          <Label size={40} color={C.inkSoft} style={{position: 'absolute', left: 90, bottom: 80, width: 320, textAlign: 'center'}}>10 COURSES</Label>
          <Label size={40} color={C.gold} style={{position: 'absolute', left: 530, bottom: 80, width: 320, textAlign: 'center'}}>1 PROJECT</Label>
          <Label size={110} color={C.ink} style={{position: 'absolute', left: 430, top: 280, opacity: grow}}>&lt;</Label>
        </Card>
      </div>
    </SecretFrame>
  );
};

/* ---- 2 : read a paper a week, post 5 lines ---- */
export const Secret2: React.FC = () => {
  const t = useT();
  const hl = eio(t, 83.4, 1.4);
  const likes = Math.round(eo(t, 85.9, 0.9) * 248);
  return (
    <SecretFrame n={2} k="secret2">
      <Pop at={83.0} mode="left" style={{left: 70, top: 560}}>
        <Card w={450} h={640} style={{padding: 34}}>
          <Label size={30} color={C.gold}>1 PAPER / WEEK</Label>
          <div style={{width: 260, height: 26, borderRadius: 13, background: C.ink, marginTop: 24, marginBottom: 30}} />
          {Array.from({length: 11}).map((_, i) => (
            <div key={i} style={{position: 'relative', height: 18, borderRadius: 9, background: '#E5EAF7', marginBottom: 22, width: `${i % 4 === 3 ? 60 : 100}%`, overflow: 'hidden'}}>
              <div style={{position: 'absolute', inset: 0, background: C.amber, opacity: 0.9, width: `${clamp01(hl * 12 - i) * 100}%`}} />
            </div>
          ))}
          <div style={{position: 'absolute', right: 20, bottom: 18}}><Icon n="doc" size={90} color={C.gold} fill="#FFF0C2" /></div>
        </Card>
      </Pop>
      <Pop at={84.9} mode="scale" style={{left: 520, top: 820}}><svg width={70} height={60} viewBox="0 0 70 60"><path d="M6 30h50M38 10l22 20-22 20" stroke={C.gold} strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg></Pop>
      <Pop at={85.0} mode="right" style={{left: 560, top: 640}}>
        <Card w={450} h={640} style={{padding: 30}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 16}}><div style={{width: 76, height: 76, borderRadius: '50%', background: `linear-gradient(135deg, ${C.indigo}, ${C.blue})`}} /><Label size={34}>5 LINES</Label></div>
          {Array.from({length: 5}).map((_, i) => <div key={i} style={{height: 24, borderRadius: 12, background: '#DDE5FA', marginTop: 28, width: `${100 - (i % 3) * 14}%`, transform: `scaleX(${eo(t, 85.1 + i * 0.14, 0.3)})`, transformOrigin: 'left'}} />)}
          <div style={{position: 'absolute', left: 30, right: 30, bottom: 30, display: 'flex', alignItems: 'center', gap: 18}}>
            <div style={{padding: '16px 38px', borderRadius: 999, background: C.blue, color: '#fff', fontFamily: FONT, fontWeight: 900, fontSize: 36, transform: `scale(${t > 85.75 && t < 85.9 ? 0.92 : 1})`}}>POST</div>
            <div style={{display: 'flex', alignItems: 'center', gap: 8, transform: `scale(${t > 85.9 ? 0.85 + 0.15 * pop(t, 85.9) : 0})`}}><Icon n="heart" size={54} color={C.rose} fill={C.rose} /><Label size={38} color={C.rose}>{likes}</Label></div>
          </div>
        </Card>
      </Pop>
      <Burst at={85.9} x={800} y={1180} n={14} spread={260} colors={[C.rose, C.amber, C.pink]} />
    </SecretFrame>
  );
};

/* ---- 3 : eval set first, can't measure = can't improve ---- */
export const Secret3: React.FC = () => {
  const t = useT();
  const rows = [true, true, false, true, true, true];
  const score = Math.round(eo(t, 87.5, 1.4) * 83);
  return (
    <SecretFrame n={3} k="secret3">
      <Pop at={87.15} mode="up" style={{left: 70, top: 520}}>
        <Card w={940} h={560} style={{padding: 30}}>
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}><Label size={44} color={C.gold}>EVAL SET</Label><Label size={60} color={C.ink}>{score}%</Label></div>
          {rows.map((ok, i) => (
            <Pop key={i} at={87.4 + i * 0.22} mode="left" dist={60} style={{left: 30, top: 100 + i * 68, width: 880}}>
              <div style={{height: 58, borderRadius: 16, background: ok ? '#E3F8EE' : '#FFE3E8', display: 'flex', alignItems: 'center', gap: 18, padding: '0 20px'}}>
                <div style={{flex: 1, height: 16, borderRadius: 8, background: 'rgba(30,50,130,0.15)'}} />
                {ok ? <Check size={42} /> : <Cross size={42} />}
              </div>
            </Pop>
          ))}
        </Card>
      </Pop>
      <Pop at={89.3} mode="up" style={{left: 70, top: 1120}}>
        <Card w={450} h={300} style={{padding: 20}}>
          <Label size={30} color={C.inkSoft}>NOT MEASURED</Label>
          <svg width={410} height={200} viewBox="0 0 410 200"><polyline points="10,120 400,120" stroke="#B9C3DA" strokeWidth={9} strokeLinecap="round" fill="none" strokeDasharray="14 12" /><text x={205} y={90} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={80} fill="#B9C3DA">?</text></svg>
        </Card>
      </Pop>
      <Pop at={89.85} mode="up" style={{left: 560, top: 1120}}>
        <Card w={450} h={300} style={{padding: 20}}>
          <Label size={30} color={C.green}>MEASURED</Label>
          <svg width={410} height={200} viewBox="0 0 410 200"><polyline points={`10,170 ${[1, 2, 3, 4, 5].map((k) => `${10 + k * 78},${170 - k * 28 - (k % 2) * 8}`).join(' ')}`} stroke={C.green} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" fill="none" strokeDasharray={1} pathLength={1} style={{strokeDashoffset: 1 - eo(t, 89.9, 0.8)}} /></svg>
          <div style={{position: 'absolute', right: 16, top: 12}}><Icon n="ruler" size={70} color={C.green} /></div>
        </Card>
      </Pop>
    </SecretFrame>
  );
};

/* ---- 4 : read other people's code daily = real shortcut ---- */
export const Secret4: React.FC = () => {
  const t = useT();
  const lines = [[120, C.indigo], [260, C.teal], [190, C.orange], [320, C.blue], [150, C.pink], [280, C.indigo], [210, C.teal], [340, C.orange], [170, C.blue], [250, C.pink]];
  const sc = ((t - 91.3) * 70) % 60;
  const sp = eo(t, 93.55, 0.8);
  return (
    <SecretFrame n={4} k="secret4">
      <Pop at={91.2} mode="up" style={{left: 70, top: 520}}>
        <Card w={940} h={640} tint="rgba(255,255,255,0.92)">
          <div style={{height: 76, background: '#EAF0FF', display: 'flex', alignItems: 'center', gap: 12, padding: '0 24px'}}>
            {['#F0456A', '#FFB020', '#22B573'].map((c) => <div key={c} style={{width: 20, height: 20, borderRadius: '50%', background: c}} />)}
            <div style={{flex: 1}} /><Logo id="github" size={60} />
          </div>
          <div style={{padding: '24px 34px', transform: `translateY(${-sc}px)`}}>
            {[...lines, ...lines].map(([w, c], i) => (
              <div key={i} style={{display: 'flex', gap: 14, marginBottom: 26, alignItems: 'center', opacity: clamp01((t - 91.3 - i * 0.04) / 0.15)}}>
                <div style={{width: 40, fontFamily: 'Consolas, monospace', fontWeight: 700, fontSize: 26, color: '#9AA8CF'}}>{i + 1}</div>
                <div style={{width: Number(w) * 0.5, height: 20, borderRadius: 10, background: String(c)}} />
                <div style={{width: Number(w) * 0.8, height: 20, borderRadius: 10, background: '#D7DFF4'}} />
              </div>
            ))}
          </div>
        </Card>
      </Pop>
      <Pop at={93.5} mode="up" style={{left: 70, top: 1200}}>
        <Card w={940} h={230}>
          <svg width={940} height={230} viewBox="0 0 940 230">
            <path d="M60 170 C 200 40, 300 220, 440 120 S 700 30, 840 140" fill="none" stroke="#C9D2E8" strokeWidth={10} strokeDasharray="4 18" strokeLinecap="round" />
            <line x1={60} y1={170} x2={60 + 780 * sp} y2={170 - 30 * sp} stroke={C.gold} strokeWidth={16} strokeLinecap="round" />
            <polygon points={`${60 + 780 * sp},${140 - 30 * sp} ${60 + 780 * sp + 46},${170 - 30 * sp} ${60 + 780 * sp},${200 - 30 * sp}`} fill={C.gold} opacity={sp > 0.05 ? 1 : 0} />
          </svg>
          <Chip text="SHORTCUT" size={34} color={C.gold} fg={C.ink} style={{position: 'absolute', left: 30, top: 20}} />
        </Card>
      </Pop>
    </SecretFrame>
  );
};

/* ---- 5 : small clean-data model beats big junk-data model ---- */
export const Secret5: React.FC = () => {
  const t = useT();
  const hit = eio(t, 97.1, 0.25);
  const ko = eo(t, 97.35, 0.9);
  const back = eo(t, 97.6, 0.6);
  return (
    <SecretFrame n={5} k="secret5">
      <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, transform: `translateX(${(1 - ko) * 0 + (t > 97.3 ? Math.sin(t * 60) * 5 * (1 - ko) : 0)}px)`}}>
        {/* big junk model */}
        <Pop at={95.3} mode="right" dist={120} style={{left: 520, top: 600}}>
          <div style={{transform: `translate(${ko * 260}px, ${ko * 300}px) rotate(${ko * 40}deg)`, opacity: 1 - ko * 0.9}}>
            <Card w={480} h={640} style={{padding: 26, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20}}>
              <div style={{width: 300, height: 300, borderRadius: 70, background: `linear-gradient(145deg, #9AA8CF, #7D8BB5)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontWeight: 900, fontSize: 120, color: '#fff'}}>BIG</div>
              <Icon n="trash" size={120} color={C.rose} fill="#FFE3E8" />
              <Chip text="JUNK DATA" size={36} color={C.rose} />
            </Card>
          </div>
        </Pop>
        {/* small clean model */}
        <Pop at={95.0} mode="left" dist={120} style={{left: 70 + hit * 250 - back * 250 * 0.7, top: 700}}>
          <Card w={380} h={520} style={{padding: 22, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18, boxShadow: `0 28px 70px ${C.gold}99`}}>
            <div style={{width: 190, height: 190, borderRadius: 48, background: `linear-gradient(145deg, ${C.blue}, ${C.indigo})`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontWeight: 900, fontSize: 70, color: '#fff'}}>AI</div>
            <Icon n="check" size={90} color={C.green} sw={6} />
            <Chip text="CLEAN DATA" size={32} color={C.green} />
          </Card>
        </Pop>
      </div>
      <Burst at={97.3} x={560} y={900} n={26} spread={420} colors={[C.amber, C.rose, '#fff', C.gold]} />
      <Ring at={97.3} x={560} y={900} color={C.gold} size={600} />
      <Pop at={98.0} mode="scale" style={{left: 0, top: 1340, width: 1080, display: 'flex', justifyContent: 'center', gap: 20, alignItems: 'center'}}>
        <Icon n="crown" size={100} color={C.gold} fill={C.amber} /><Chip text="SMALL + CLEAN WINS" size={44} color={C.ink} />
      </Pop>
    </SecretFrame>
  );
};

/* ---- 6 : own the whole loop -> king ---- */
export const Secret6: React.FC = () => {
  const t = useT();
  const nodes = [
    {id: 'pandas', label: 'Data', at: 99.6},
    {id: 'pytorch', label: 'Model', at: 100.3},
    {id: 'docker', label: 'Deploy', at: 101.0},
    {id: 'grafana', label: 'Monitor', at: 101.7},
  ];
  const cx = 540, cy = 960, R = 310;
  const spin = t > 102.3 ? (t - 102.3) * 40 : 0;
  const crown = pop(t, 103.0, {damping: 8, stiffness: 120, mass: 0.9});
  return (
    <SecretFrame n={6} k="secret6">
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        <circle cx={cx} cy={cy} r={R} fill="none" stroke={C.gold} strokeWidth={14} strokeDasharray="30 22" strokeDashoffset={-spin * 3} opacity={0.8} />
        {nodes.map((n, i) => {
          const a = -Math.PI / 2 + (i * Math.PI) / 2 + (spin * Math.PI) / 180;
          const a2 = a + Math.PI / 2 - 0.5;
          const sx = cx + Math.cos(a + 0.3) * R, sy = cy + Math.sin(a + 0.3) * R;
          return <polygon key={i} points={`${sx},${sy} ${sx + 1},${sy}`} />;
        })}
      </svg>
      {nodes.map((n, i) => {
        const a = -Math.PI / 2 + (i * Math.PI) / 2 + (spin * Math.PI) / 180;
        const x = cx + Math.cos(a) * R, y = cy + Math.sin(a) * R;
        return (
          <div key={n.id} style={{position: 'absolute', left: x - 90, top: y - 90, width: 180, textAlign: 'center', opacity: clamp01((t - n.at) / 0.15), transform: `scale(${pop(t, n.at)})`}}>
            <div style={{display: 'flex', justifyContent: 'center'}}><Logo id={n.id} size={140} /></div>
            <Label size={34} style={{marginTop: 8}}>{n.label}</Label>
          </div>
        );
      })}
      <div style={{position: 'absolute', left: cx - 120, top: cy - 120, width: 240, height: 240, borderRadius: '50%', background: `linear-gradient(145deg, ${C.indigo}, ${C.blue})`, boxShadow: `0 0 0 14px ${C.gold}44, 0 30px 70px ${C.indigo}66`, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${pop(t, 102.4)})`, opacity: clamp01((t - 102.35) / 0.15)}}>
        <Label size={76} color="#fff">YOU</Label>
      </div>
      <div style={{position: 'absolute', left: cx - 120, top: cy - 290 - (1 - crown) * 220, opacity: clamp01((t - 103.0) / 0.1), transform: `scale(${crown}) rotate(${(1 - crown) * -15}deg)`}}><Icon n="crown" size={240} color={C.ink} fill={C.amber} sw={2.5} /></div>
      <Burst at={103.1} x={540} y={760} n={30} spread={480} colors={[C.gold, C.amber, '#fff', C.indigo]} />
      <Pop at={103.2} mode="up" style={{left: 0, top: 1380, width: 1080, display: 'flex', justifyContent: 'center'}}><Chip text="THE WHOLE LOOP IS YOURS" size={42} color={C.ink} /></Pop>
    </SecretFrame>
  );
};
