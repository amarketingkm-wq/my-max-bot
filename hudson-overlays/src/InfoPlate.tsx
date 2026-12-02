import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { geologica, golos } from "./fonts";
import type { InfoPlate as PlateData } from "./plates";

/** Avionics HUD cyan */
const HUD = "#7EE0FF";
const HUD_DIM = "rgba(126, 224, 255, 0.55)";

/** Equal left/right inset from 1080 frame → plate always geometrically centered */
const SIDE_INSET = 90;
const PLATE_WIDTH = 1080 - SIDE_INSET * 2; // 900

const Corner: React.FC<{
  top?: boolean;
  left?: boolean;
  right?: boolean;
  bottom?: boolean;
}> = ({ top, left, right, bottom }) => (
  <div
    style={{
      position: "absolute",
      width: 36,
      height: 36,
      top: top ? 0 : undefined,
      bottom: bottom ? 0 : undefined,
      left: left ? 0 : undefined,
      right: right ? 0 : undefined,
      borderTop: top ? `3px solid ${HUD}` : undefined,
      borderBottom: bottom ? `3px solid ${HUD}` : undefined,
      borderLeft: left ? `3px solid ${HUD}` : undefined,
      borderRight: right ? `3px solid ${HUD}` : undefined,
    }}
  />
);

export const InfoPlateLayer: React.FC<{ plates: PlateData[] }> = ({
  plates,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const active = plates.find((p) => t >= p.startSec && t < p.endSec);
  if (!active) {
    return null;
  }

  const localSec = t - active.startSec;
  const localFrame = localSec * fps;
  const durationSec = active.endSec - active.startSec;
  const durationFrames = durationSec * fps;

  const enter = spring({
    frame: localFrame,
    fps,
    config: { damping: 20, stiffness: 160, mass: 0.55 },
  });
  const exit = interpolate(
    localFrame,
    [durationFrames - 7, durationFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const opacity = Math.min(enter, exit);
  const y = interpolate(enter, [0, 1], [-12, 0]);

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div
        style={{
          position: "absolute",
          top: 360,
          left: SIDE_INSET,
          width: PLATE_WIDTH,
          opacity,
          transform: `translateY(${y}px)`,
        }}
      >
        <div
          style={{
            position: "relative",
            width: "100%",
            boxSizing: "border-box",
            padding: "28px 48px 24px",
            backgroundColor: "transparent",
          }}
        >
          <Corner top left />
          <Corner top right />
          <Corner bottom left />
          <Corner bottom right />

          <div
            style={{
              fontFamily: golos.fontFamily,
              fontWeight: 600,
              fontSize: 20,
              letterSpacing: "0.22em",
              // compensate CSS letter-spacing optical shift
              paddingRight: "0.22em",
              color: HUD_DIM,
              textAlign: "center",
              marginBottom: 12,
            }}
          >
            БОРТ · ДАННЫЕ
          </div>

          <div
            style={{
              fontFamily: geologica.fontFamily,
              fontWeight: 700,
              fontSize: 72,
              letterSpacing: "0.03em",
              paddingRight: "0.03em",
              color: HUD,
              lineHeight: 1.02,
              textAlign: "center",
              textShadow: `0 0 20px rgba(126,224,255,0.45), 0 2px 12px rgba(0,0,0,0.55)`,
            }}
          >
            {active.title}
          </div>

          {active.subtitle ? (
            <div
              style={{
                marginTop: 14,
                fontFamily: golos.fontFamily,
                fontWeight: 600,
                fontSize: 30,
                letterSpacing: "0.08em",
                paddingRight: "0.08em",
                color: "rgba(230, 245, 255, 0.94)",
                textAlign: "center",
                lineHeight: 1.2,
                textShadow: "0 1px 8px rgba(0,0,0,0.7)",
              }}
            >
              {active.subtitle}
            </div>
          ) : null}

          <div
            style={{
              marginTop: 14,
              height: 1,
              background: `linear-gradient(90deg, transparent, ${HUD_DIM}, transparent)`,
            }}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};
