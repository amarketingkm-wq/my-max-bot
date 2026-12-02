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
import type { InfoPlate } from "./plates";
import type { Caption } from "@remotion/captions";
import { CAPTIONS_PART2, PLATES_PART2 } from "./part2-data";
import { CAPTIONS_PART3, PLATES_PART3 } from "./part3-data";
import { SafeCaptions } from "./SafeCaptions";

type Props = Record<string, unknown>;

const FPS = 30;
const WIDTH = 1080;
const HEIGHT = 1920;

const Part: React.FC<{
  src: string;
  plates: InfoPlate[];
  captions: Caption[];
}> = ({ src, plates, captions }) => (
  <AbsoluteFill style={{ backgroundColor: "#000" }}>
    <AbsoluteFill>
      <Video src={staticFile(src)} />
    </AbsoluteFill>
    <InfoPlateLayer plates={plates} />
    <SafeCaptions captions={captions} />
  </AbsoluteFill>
);

const meta =
  (durationInFrames: number): CalculateMetadataFunction<Props> =>
  async () => ({
    durationInFrames,
    fps: FPS,
    width: WIDTH,
    height: HEIGHT,
  });

export const MyComposition = () => {
  return (
    <>
      <Composition
        id="HudsonPart1"
        component={HudsonPart1}
        durationInFrames={3709}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={{}}
        calculateMetadata={meta(3709)}
      />
      <Composition
        id="HudsonPart2"
        component={HudsonPart2}
        durationInFrames={3732}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={{}}
        calculateMetadata={meta(3732)}
      />
      <Composition
        id="HudsonPart3"
        component={HudsonPart3}
        durationInFrames={3840}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={{}}
        calculateMetadata={meta(3840)}
      />
    </>
  );
};

export const HudsonPart1: React.FC<Props> = () => (
  <Part src="hudson-part1.mp4" plates={PLATES} captions={CAPTIONS} />
);

export const HudsonPart2: React.FC<Props> = () => (
  <Part
    src="hudson-part2.mp4"
    plates={PLATES_PART2}
    captions={CAPTIONS_PART2}
  />
);

export const HudsonPart3: React.FC<Props> = () => (
  <Part
    src="hudson-part3.mp4"
    plates={PLATES_PART3}
    captions={CAPTIONS_PART3}
  />
);
