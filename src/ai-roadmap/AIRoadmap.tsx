import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import {FPS, SCENES, SCENE_ORDER, SFX, SceneKey, TOTAL_FRAMES, f} from './timing';
import {SceneCtx, SceneRoot, TRANS_SEC, Trans} from './ui';
import {Hook1, Hook2, Hook3, TitleScene} from './scenes/Hook';
import {Step1, Step2, Step3, Step4} from './scenes/Steps1to4';
import {Step5, Step6, Step7, Step8} from './scenes/Steps5to8';
import {Secret1, Secret2, Secret3, Secret4, Secret5, Secret6} from './scenes/Secrets';
import {Finale1, Finale2} from './scenes/Finale';

// each scene gets a different transition (never the same twice in a row)
const MAP: Record<SceneKey, {C: React.FC; trans: Trans; cam?: number}> = {
  hook1: {C: Hook1, trans: 'none', cam: 0.08},
  hook2: {C: Hook2, trans: 'diag'},
  hook3: {C: Hook3, trans: 'zoom', cam: 0.1},
  title: {C: TitleScene, trans: 'circle'},
  step1: {C: Step1, trans: 'slide'},
  step2: {C: Step2, trans: 'wipe'},
  step3: {C: Step3, trans: 'zoom'},
  step4: {C: Step4, trans: 'stripes'},
  step5: {C: Step5, trans: 'flip'},
  step6: {C: Step6, trans: 'circle'},
  step7: {C: Step7, trans: 'down'},
  step8: {C: Step8, trans: 'diag'},
  fin1: {C: Finale1, trans: 'zoom', cam: 0.03},
  secret1: {C: Secret1, trans: 'slide'},
  secret2: {C: Secret2, trans: 'wipe'},
  secret3: {C: Secret3, trans: 'stripes'},
  secret4: {C: Secret4, trans: 'down'},
  secret5: {C: Secret5, trans: 'flip'},
  secret6: {C: Secret6, trans: 'diag'},
  fin2: {C: Finale2, trans: 'circle', cam: 0.02},
};

const OVERLAP = TRANS_SEC + 0.15;

export const AIRoadmap: React.FC = () => (
  <AbsoluteFill style={{background: '#EAF0FF'}}>
    {SCENE_ORDER.map((k) => {
      const {start, end} = SCENES[k];
      const {C: Comp, trans, cam} = MAP[k];
      const from = f(start);
      const dur = Math.min(f(end - start + OVERLAP), TOTAL_FRAMES - from);
      return (
        <Sequence key={k} from={from} durationInFrames={dur} name={k}>
          <SceneCtx.Provider value={{start}}>
            <SceneRoot start={start} trans={trans} cam={cam}><Comp /></SceneRoot>
          </SceneCtx.Provider>
        </Sequence>
      );
    })}

    {/* YOUR voice-over (untouched) */}
    <Audio src={staticFile('ai-roadmap/audio/voiceover.wav')} volume={1} />

    {/* BGM: ducked under the voice, fades out at the end */}
    <Audio
      src={staticFile('ai-roadmap/audio/bgm.mp3')}
      volume={(fr) => {
        const s = fr / FPS;
        const base = s < 1.0 ? 0.32 : 0.16;
        const boost = s > 78.2 && s < 104 ? 1.25 : 1;
        const out = Math.min(1, Math.max(0, (108.24 - s) / 2.5));
        return base * boost * out;
      }}
    />

    {/* SFX cues */}
    {SFX.map(([t, name, vol], i) => (
      <Sequence key={i} from={Math.max(0, f(t))} durationInFrames={f(2)}>
        <Audio src={staticFile(`ai-roadmap/audio/${name}.wav`)} volume={vol * 0.7} />
      </Sequence>
    ))}
  </AbsoluteFill>
);
