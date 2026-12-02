import type { Caption } from "@remotion/captions";
import { createTikTokStyleCaptions } from "@remotion/captions";
import React, { useMemo } from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { golos } from "./fonts";

type Props = {
  captions: Caption[];
};

/**
 * Instagram Reels safe captions for 1080×1920:
 * - clear of bottom home/caption chrome (~280–320px)
 * - clear of right action buttons (~140px)
 */
export const SafeCaptions: React.FC<Props> = ({ captions }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pages = useMemo(
    () =>
      createTikTokStyleCaptions({
        captions,
        combineTokensWithinMilliseconds: 2600,
      }).pages,
    [captions],
  );

  const currentTimeMs = (frame / fps) * 1000;
  const page = pages.find(
    (candidate) =>
      currentTimeMs >= candidate.startMs &&
      currentTimeMs < candidate.startMs + candidate.durationMs,
  );

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div
        style={{
          position: "absolute",
          left: 52,
          right: 156,
          bottom: 332,
          display: "flex",
          justifyContent: "center",
        }}
      >
        {page ? (
          <div
            style={{
              backgroundColor: "rgba(10, 14, 22, 0.78)",
              borderRadius: 12,
              color: "#FFFFFF",
              fontFamily: golos.fontFamily,
              fontSize: 36,
              fontWeight: 600,
              lineHeight: 1.3,
              maxWidth: "100%",
              padding: "11px 16px",
              textAlign: "center",
              textWrap: "balance",
              whiteSpace: "pre-wrap",
              border: "1px solid rgba(255,255,255,0.10)",
              textShadow: "0 1px 6px rgba(0,0,0,0.55)",
            }}
          >
            {page.text.trim()}
          </div>
        ) : null}
      </div>
    </AbsoluteFill>
  );
};
