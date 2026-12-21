import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Bg, Burst, Card, Check, Chip, Label, Lock, Person, Pop, Ring, clamp01, eo, eio, pop, useT} from '../ui';
import {Icon} from '../Icons';
import {C, FONT, THEMES} from '../theme';

/* ---- FINALE 1 : "Done! You're an AI engineer. Here's the secret." (74.94 - 78.18) ---- */
export const Finale1: React.FC = () => {
  const t = useT();
  const card = pop(t, 75.7, {damping: 11, stiffness: 120, mass: 0.9});
  const slide = eio(t, 77.25, 0.6);
  const open = eo(t, 77.9, 0.25);
  return (
    <AbsoluteFill>
      <Bg theme={THEMES.fin} />
      <Burst at={75.1} x={540} y={800} n={50} spread={620} size={20} />
      <Burst at={75.3} x={300} y={600} n={24} spread={380} />
      <Burst at={75.3} x={800} y={600} n={24} spread={380} />
      <div style={{position: 'absolute', left: 140, top: 480 - slide * 70, width: 800, height: 720, transform: `scale(${card * (1 - slide * 0.18)})`, opacity: clamp01((t - 75.7) / 0.1)}}>
        <Card w={800} h={720} style={{boxShadow: `0 40px 90px ${C.indigo}55`}}>
          <div style={{height: 190, background: `linear-gradient(120deg, ${C.blue}, ${C.indigo})`, display: 'flex', alignItems: 'center', padding: '0 40px', gap: 24}}>
            <div style={{width: 110, height: 110, borderRadius: 30, background: 'rgba(255,255,255,0.22)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontWeight: 900, fontSize: 60, color: '#fff'}}>AI</div>
            <Label size={44} color="#fff">ENGINEER ID</Label>
          </div>
          <div style={{display: 'flex', gap: 36, padding: 40, alignItems: 'center'}}>
            <div style={{width: 230, height: 270, borderRadius: 30, background: '#E6EDFF', display: 'flex', alignItems: 'flex-end', justifyContent: 'center', overflow: 'hidden'}}><Person size={230} color={C.blue} /></div>
            <div style={{flex: 1}}>
              {[1, 0.7, 0.85, 0.5].map((w, i) => <div key={i} style={{height: 26, borderRadius: 13, background: i === 0 ? C.indigo : '#D8E1F8', width: `${w * 100}%`, marginBottom: 24, transform: `scaleX(${eo(t, 75.9 + i * 0.12, 0.4)})`, transformOrigin: 'left'}} />)}
            </div>
          </div>
          <div style={{margin: '0 40px', display: 'flex', alignItems: 'center', gap: 20}}>
            <Chip text="AI ENGINEER" size={60} color={C.green} />
            <div style={{transform: `scale(${pop(t, 76.5)})`}}><Check size={90} /></div>
          </div>
        </Card>
      </div>
      <div style={{position: 'absolute', left: 540 - 150, top: 1180 + (1 - slide) * 400, width: 300, height: 300, opacity: slide, transform: `scale(${0.8 + 0.2 * slide + (t > 77.9 ? Math.sin((t - 77.9) * 30) * 0.03 : 0)})`}}>
        <div style={{position: 'absolute', inset: -40, borderRadius: '50%', background: `radial-gradient(circle, ${C.amber}88, transparent 70%)`}} />
        <Lock size={300} open={open} />
      </div>
      <Ring at={77.9} x={540} y={1330} color={C.amber} size={800} />
    </AbsoluteFill>
  );
};

/* ---- FINALE 2 : "Watch again - a new secret every time!" (104.14 - 108.24) ---- */
export const Finale2: React.FC = () => {
  const t = useT();
  const spin = (t - 104.14) * 90;
  const active = Math.floor(((t - 104.5) * 2.2) % 6);
  const end = clamp01((t - 106.6) / 0.6);
  return (
    <AbsoluteFill>
      <Bg theme={THEMES.end} />
      <Pop at={104.3} mode="down" style={{left: 0, top: 290, width: 1080, textAlign: 'center'}}>
        <div style={{fontFamily: FONT, fontWeight: 900, fontSize: 84, color: C.ink, lineHeight: 1}}>AI ENGINEER</div>
        <div style={{fontFamily: FONT, fontWeight: 900, fontSize: 100, lineHeight: 1.05, background: `linear-gradient(90deg, ${C.blue}, ${C.indigo}, ${C.cyan})`, WebkitBackgroundClip: 'text', color: 'transparent'}}>ROADMAP 2026</div>
      </Pop>
      <div style={{position: 'absolute', left: 540 - 210, top: 940 - 210, width: 420, height: 420, transform: `scale(${pop(t, 104.35)})`}}>
        <div style={{position: 'absolute', inset: 0, borderRadius: '50%', background: '#fff', boxShadow: `0 30px 80px ${C.indigo}55`}} />
        <div style={{position: 'absolute', inset: 70, transform: `rotate(${spin}deg)`}}><Icon n="refresh" size={280} color={C.indigo} sw={4.5} /></div>
      </div>
      {Array.from({length: 6}).map((_, i) => {
        const a = -Math.PI / 2 + (i * Math.PI * 2) / 6 + (t - 104.14) * 0.35;
        const x = 540 + Math.cos(a) * 340, y = 940 + Math.sin(a) * 340;
        const on = i === active;
        return (
          <div key={i} style={{position: 'absolute', left: x - 55, top: y - 55, width: 110, height: 110, borderRadius: 32, background: on ? C.gold : '#fff', boxShadow: on ? `0 0 0 10px ${C.gold}44, 0 16px 36px ${C.gold}88` : '0 12px 26px rgba(30,50,130,0.18)', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${on ? 1.18 : 1}) scale(${pop(t, 104.5 + i * 0.08)})`}}>
            <Lock size={72} open={on ? 1 : 0} color={on ? '#fff' : C.amber} />
          </div>
        );
      })}
      <Pop at={105.9} mode="up" style={{left: 0, top: 1340, width: 1080, display: 'flex', justifyContent: 'center'}}><Chip text="NEW SECRET EVERY LOOP" size={44} color={C.ink} /></Pop>
      <Pop at={106.5} mode="up" style={{left: 0, top: 1420, width: 1080, display: 'flex', justifyContent: 'center'}}><Chip text="FOLLOW FOR MORE AI ROADMAPS" size={32} color={C.indigo} /></Pop>
    </AbsoluteFill>
  );
};
