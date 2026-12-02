import type { Caption } from "@remotion/captions";
import { createTikTokStyleCaptions } from "@remotion/captions";
import React, { useMemo } from "react";
import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { golos } from "./fonts";

type Props = {
  captions: Caption[];
};

/**
 * Phrase-chunk captions, no backdrop.
 * Instagram safe: clear of right buttons + bottom chrome.
 */
export const SafeCaptions: React.FC<Props> = ({ captions }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pages = useMemo(
    () =>
      createTikTokStyleCaptions({
        captions,
        // Short phrase chunks, not long blocks
        combineTokensWithinMilliseconds: 1100,
      }).pages,
    [captions],
  );

  const currentTimeMs = (frame / fps) * 1000;
  const pageIndex = pages.findIndex(
    (candidate) =>
      currentTimeMs >= candidate.startMs &&
      currentTimeMs < candidate.startMs + candidate.durationMs,
  );
  const page = pageIndex >= 0 ? pages[pageIndex] : null;

  let opacity = 0;
  if (page) {
    const local = currentTimeMs - page.startMs;
    const fadeIn = interpolate(local, [0, 120], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    const fadeOut = interpolate(
      local,
      [page.durationMs - 140, page.durationMs],
      [1, 0],
      { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
    );
    opacity = Math.min(fadeIn, fadeOut);
  }

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div
        style={{
          position: "absolute",
          left: 56,
          right: 160,
          bottom: 340,
          display: "flex",
          justifyContent: "center",
        }}
      >
        {page ? (
          <div
            style={{
              opacity,
              color: "#FFFFFF",
              fontFamily: golos.fontFamily,
              fontSize: 40,
              fontWeight: 700,
              lineHeight: 1.25,
              maxWidth: "100%",
              textAlign: "center",
              textWrap: "balance",
              whiteSpace: "pre-wrap",
              textShadow:
                "0 0 10px rgba(0,0,0,0.85), 0 2px 4px rgba(0,0,0,0.9), 0 0 2px rgba(0,0,0,1)",
            }}
          >
            {page.text.trim()}
          </div>
        ) : null}
      </div>
    </AbsoluteFill>
  );
};
