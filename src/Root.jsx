import React from 'react';
import { Composition } from 'remotion';
import { PMSlides } from './Slides';

export const Root = () => {
  return (
    <Composition
      id="PMSlides"
      component={PMSlides}
      durationInFrames={450}
      fps={30}
      width={1280}
      height={720}
    />
  );
};
