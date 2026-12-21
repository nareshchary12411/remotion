import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Bg, Progress, StepHeader} from '../ui';
import {THEMES} from '../theme';
import {SCENES, SceneKey} from '../timing';

/** Shared frame for the 8 step scenes: background + roadmap progress + big step number. */
export const StepFrame: React.FC<{n: number; title: string; k: SceneKey; children: React.ReactNode}> = ({n, title, k, children}) => {
  const th = THEMES[`s${n}`];
  return (
    <AbsoluteFill>
      <Bg theme={th} />
      <Progress step={n} accent={th.accent} />
      <StepHeader n={n} title={title} at={SCENES[k].start + 0.12} accent={th.accent} />
      {children}
    </AbsoluteFill>
  );
};
