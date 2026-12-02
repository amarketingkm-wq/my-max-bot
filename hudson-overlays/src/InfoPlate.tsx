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

const ACCENT = "#D61F26";
const PANEL = "rgba(12, 18, 28, 0.78)";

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
    config: { damping: 18, stiffness: 140, mass: 0.7 },
  });
  const exit = interpolate(
    localFrame,
    [durationFrames - 8, durationFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const opacity = Math.min(enter, exit);
  const y = interpolate(enter, [0, 1], [-18, 0]);

  return (
    <AbsoluteFill
      style={{
        pointerEvents: "none",
        // Below IG top chrome, in sky above fuselage (never on the plane)
        paddingTop: 168,
        paddingLeft: 56,
        paddingRight: 150,
        alignItems: "center",
      }}
    >
      <div
        style={{
          opacity,
          transform: `translateY(${y}px)`,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          maxWidth: 780,
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 8,
            backgroundColor: PANEL,
            borderRadius: 14,
            padding: "16px 28px 18px",
            border: "1px solid rgba(255,255,255,0.12)",
            boxShadow: "0 10px 28px rgba(0,0,0,0.35)",
            backdropFilter: "blur(6px)",
          }}
        >
          <div
            style={{
              width: 42,
              height: 3,
              borderRadius: 2,
              backgroundColor: ACCENT,
              marginBottom: 2,
            }}
          />
          <div
            style={{
              fontFamily: geologica.fontFamily,
              fontWeight: 700,
              fontSize: 46,
              letterSpacing: "0.04em",
              color: "#FFFFFF",
              lineHeight: 1.05,
              textAlign: "center",
              textShadow: "0 2px 10px rgba(0,0,0,0.45)",
            }}
          >
            {active.title}
          </div>
          {active.subtitle ? (
            <div
              style={{
                fontFamily: golos.fontFamily,
                fontWeight: 600,
                fontSize: 24,
                letterSpacing: "0.08em",
                color: "rgba(255,255,255,0.86)",
                textAlign: "center",
                lineHeight: 1.2,
              }}
            >
              {active.subtitle}
            </div>
          ) : null}
        </div>
      </div>
    </AbsoluteFill>
  );
};
