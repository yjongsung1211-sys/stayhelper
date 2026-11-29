import React from "react";
import { AbsoluteFill, Audio, Composition, registerRoot, staticFile } from "remotion";
import { PostMotionShortsTemplate, ShortsTemplateProps } from "./PostMotionShortsTemplate";

interface ShortsWithAudioProps extends ShortsTemplateProps {
  audioFile: string;
}

const ShortsWithAudio: React.FC<ShortsWithAudioProps> = ({ audioFile, ...rest }) => {
  return (
    <AbsoluteFill>
      {audioFile ? <Audio src={staticFile(audioFile)} /> : null}
      <PostMotionShortsTemplate {...rest} />
    </AbsoluteFill>
  );
};

const defaultProps: ShortsWithAudioProps = {
  audioFile: "",
  badgeText: "SEOUL KOREAN",
  title: "Seoul Travel Korean",
  numberBadge: "1 / 1",
  primaryText: "안녕하세요",
  pronunciation: "[An-nyeong-ha-se-yo]",
  meaning: "Hello",
  backSubtitle: "Seoul Tip",
  backMainQuote: "Essential daily Korean",
  backPoint1: "Polite everyday greeting",
  backPoint2: "Used everywhere in Seoul",
  backShadowing: "Repeat 3x out loud!",
};

const KoreanShortsRoot: React.FC = () => {
  return (
    <Composition
      id="KoreanShortsDynamic"
      component={ShortsWithAudio as unknown as React.ComponentType<Record<string, unknown>>}
      durationInFrames={300}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={defaultProps as unknown as Record<string, unknown>}
    />
  );
};

registerRoot(KoreanShortsRoot);
