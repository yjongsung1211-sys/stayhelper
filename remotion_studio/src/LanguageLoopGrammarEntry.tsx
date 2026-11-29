import React from "react";
import { Composition, registerRoot } from "remotion";
import {
  PostMotionKoreanLoopSpanishLongform15,
  defaultSpanishLongformProps,
} from "./PostMotionKoreanLoopSpanishLongform15";

const LanguageLoopGrammarRoot: React.FC = () => {
  return (
    <Composition
      id="LanguageLoopGrammarKR"
      component={PostMotionKoreanLoopSpanishLongform15 as unknown as React.ComponentType<Record<string, unknown>>}
      durationInFrames={900}
      fps={30}
      width={1920}
      height={1080}
      defaultProps={defaultSpanishLongformProps as unknown as Record<string, unknown>}
      calculateMetadata={({ props }) => ({
        durationInFrames: Number((props as { totalFrames?: number }).totalFrames) || 900,
      })}
    />
  );
};

registerRoot(LanguageLoopGrammarRoot);
