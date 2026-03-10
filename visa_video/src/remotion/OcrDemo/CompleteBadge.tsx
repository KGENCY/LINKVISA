import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

export const CompleteBadge: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scaleProgress = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 180 },
    durationInFrames: Math.round(fps * 0.6),
  });

  const checkDraw = interpolate(
    frame,
    [Math.round(fps * 0.3), Math.round(fps * 0.6)],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const textOpacity = spring({
    frame,
    fps,
    config: { damping: 200 },
    durationInFrames: Math.round(fps * 0.5),
    delay: Math.round(fps * 0.5),
  });

  // Ring pulse effect
  const ringScale = interpolate(
    frame,
    [Math.round(fps * 0.2), Math.round(fps * 0.8)],
    [0.8, 1.6],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const ringOpacity = interpolate(
    frame,
    [Math.round(fps * 0.2), Math.round(fps * 0.8)],
    [0.5, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "rgba(255,255,255,0.95)",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 20,
        }}
      >
        {/* Checkmark circle */}
        <div style={{ position: "relative" }}>
          {/* Pulse ring */}
          <div
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              width: 80,
              height: 80,
              borderRadius: "50%",
              border: "3px solid #22c55e",
              transform: `translate(-50%, -50%) scale(${ringScale})`,
              opacity: ringOpacity,
            }}
          />

          <div
            style={{
              width: 80,
              height: 80,
              borderRadius: "50%",
              backgroundColor: "#22c55e",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transform: `scale(${scaleProgress})`,
              boxShadow: "0 4px 20px rgba(34, 197, 94, 0.3)",
            }}
          >
            <svg width="40" height="40" viewBox="0 0 40 40">
              <path
                d="M10 20L18 28L30 12"
                stroke="white"
                strokeWidth="4"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray="40"
                strokeDashoffset={interpolate(checkDraw, [0, 1], [40, 0])}
              />
            </svg>
          </div>
        </div>

        {/* Text */}
        <div
          style={{
            textAlign: "center",
            opacity: textOpacity,
            transform: `translateY(${interpolate(textOpacity, [0, 1], [10, 0])}px)`,
          }}
        >
          <div
            style={{
              fontSize: 28,
              fontWeight: 700,
              color: "#111827",
              marginBottom: 6,
            }}
          >
            서류 자동 완성!
          </div>
          <div style={{ fontSize: 16, color: "#6b7280" }}>
            OCR 추출 → 양식 자동 입력 완료
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};