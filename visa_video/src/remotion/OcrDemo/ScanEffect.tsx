import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
  Easing,
} from "remotion";
import { DOCUMENT_FIELDS } from "./DocumentImage";

const SCAN_DURATION_SEC = 2.5;
const HIGHLIGHT_STAGGER_SEC = 0.3;

export const ScanEffect: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scanDuration = Math.round(SCAN_DURATION_SEC * fps);

  // Scan line moves top to bottom
  const scanProgress = interpolate(frame, [0, scanDuration], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.quad),
  });

  const scanLineY = interpolate(scanProgress, [0, 1], [-20, 420]);

  // Scan line opacity (fade in/out at edges)
  const scanLineOpacity = interpolate(
    scanProgress,
    [0, 0.05, 0.9, 1],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Glow pulse on the scan line
  const glowIntensity = interpolate(
    frame % Math.round(fps * 0.3),
    [0, Math.round(fps * 0.15), Math.round(fps * 0.3)],
    [0.4, 1, 0.4],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          width: 520,
          height: 420,
          position: "relative",
          borderRadius: 16,
          overflow: "hidden",
        }}
      >
        {/* Scan line */}
        <div
          style={{
            position: "absolute",
            top: scanLineY,
            left: 0,
            right: 0,
            height: 3,
            background: `linear-gradient(90deg, transparent 0%, #2463EB 20%, #2463EB 80%, transparent 100%)`,
            opacity: scanLineOpacity,
            zIndex: 10,
            boxShadow: `0 0 ${20 * glowIntensity}px ${8 * glowIntensity}px rgba(36, 99, 235, 0.5)`,
          }}
        />

        {/* Scan area glow (above scan line) */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: Math.max(0, scanLineY),
            background:
              "linear-gradient(180deg, rgba(36,99,235,0.03) 0%, rgba(36,99,235,0.06) 100%)",
            opacity: scanLineOpacity,
            zIndex: 5,
          }}
        />

        {/* Field highlight boxes */}
        {DOCUMENT_FIELDS.map((field, i) => {
          const fieldAppearFrame = Math.round(
            i * HIGHLIGHT_STAGGER_SEC * fps + fps * 0.4
          );
          const fieldProgress = spring({
            frame: Math.max(0, frame - fieldAppearFrame),
            fps,
            config: { damping: 20, stiffness: 200 },
            durationInFrames: Math.round(fps * 0.4),
          });

          // Only show if scan line has passed this field's Y position
          const fieldY = field.y;
          const isRevealed = scanLineY > fieldY;

          if (!isRevealed) return null;

          return (
            <div
              key={i}
              style={{
                position: "absolute",
                left: field.x,
                top: field.y,
                width: field.w,
                height: 24,
                borderRadius: 4,
                border: `2px solid rgba(36, 99, 235, ${0.6 * fieldProgress})`,
                backgroundColor: `rgba(36, 99, 235, ${0.08 * fieldProgress})`,
                transform: `scale(${interpolate(fieldProgress, [0, 1], [0.8, 1])})`,
                opacity: fieldProgress,
                zIndex: 8,
              }}
            />
          );
        })}

        {/* Corner scan markers */}
        {[
          { top: 8, left: 8 },
          { top: 8, right: 8 },
          { bottom: 8, left: 8 },
          { bottom: 8, right: 8 },
        ].map((pos, i) => {
          const markerProgress = spring({
            frame,
            fps,
            config: { damping: 200 },
            durationInFrames: Math.round(fps * 0.5),
            delay: Math.round(i * 3),
          });

          return (
            <div
              key={i}
              style={{
                position: "absolute",
                ...pos,
                width: 20,
                height: 20,
                opacity: markerProgress,
                zIndex: 12,
              }}
            >
              <svg width="20" height="20" viewBox="0 0 20 20">
                <path
                  d={
                    i === 0
                      ? "M0 8 L0 2 Q0 0 2 0 L8 0"
                      : i === 1
                        ? "M12 0 L18 0 Q20 0 20 2 L20 8"
                        : i === 2
                          ? "M0 12 L0 18 Q0 20 2 20 L8 20"
                          : "M12 20 L18 20 Q20 20 20 18 L20 12"
                  }
                  stroke="#2463EB"
                  strokeWidth="2.5"
                  fill="none"
                />
              </svg>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};