import React from 'react';
import {Composition} from 'remotion';
import {AIRoadmap} from './ai-roadmap/AIRoadmap';
import {FPS, HEIGHT, TOTAL_FRAMES, WIDTH} from './ai-roadmap/timing';

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="AIRoadmap"
      component={AIRoadmap}
      durationInFrames={TOTAL_FRAMES}
      fps={FPS}
      width={WIDTH}
      height={HEIGHT}
    />
  );
};