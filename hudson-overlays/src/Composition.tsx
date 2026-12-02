import { Video } from "@remotion/media";
import React from "react";
import {
  AbsoluteFill,
  CalculateMetadataFunction,
  Composition,
  staticFile,
} from "remotion";
import { CAPTIONS } from "./captions-data";
import { InfoPlateLayer } from "./InfoPlate";
import { PLATES } from "./plates";
import { SafeCaptions } from "./SafeCaptions";

type Props = Record<string, unknown>;

const FPS = 30;
const WIDTH = 1080;
const HEIGHT = 1920;
const DURATION_FRAMES = 3709; // ~123.65s @ 30fps

const calculateMetadata: CalculateMetadataFunction<Props> = async () => {
  return {
    durationInFrames: DURATION_FRAMES,
    fps: FPS,
    width: WIDTH,
    height: HEIGHT,
  };
};

export const MyComposition = () => {
  return (
    <Composition
      id="HudsonPart1"
      component={HudsonPart1}
      durationInFrames={DURATION_FRAMES}
      fps={FPS}
      width={WIDTH}
      height={HEIGHT}
      defaultProps={{}}
      calculateMetadata={calculateMetadata}
    />
  );
};

export const HudsonPart1: React.FC<Props> = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      <AbsoluteFill>
        <Video src={staticFile("hudson-part1.mp4")} />
      </AbsoluteFill>
      <InfoPlateLayer plates={PLATES} />
      <SafeCaptions captions={CAPTIONS} />
    </AbsoluteFill>
  );
};
