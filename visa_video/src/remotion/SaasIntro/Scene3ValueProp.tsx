import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { fontFamily } from "@remotion/google-fonts/Inter";

const PILLS = ["서류 자동 작성", "OCR 데이터 추출", "원클릭 제출"];

const DocumentShieldIcon: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame,
    fps,
    config: { damping: 200 },
    durationInFrames: Math.round(fps * 0.6),
  });

  return (
    <div
      style={{
        transform: `scale(${entrance})`,
        opacity: entrance,
        marginBottom: 20,
      }}
    >
      <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
        {/* Document */}
        <rect
          x="14"
          y="8"
          width="28"
          height="36"
          rx="4"
          stroke="#2463EB"
          strokeWidth="2.5"
          fill="#f0f7ff"
        />
        <path
          d="M22 20h12M22 26h12M22 32h8"
          stroke="#2463EB"
          strokeWidth="2"
          strokeLinecap="round"
        />
        {/* Shield */}
        <path
          d="M38 30l8-4v10c0 6-8 10-8 10s-8-4-8-10V26l8 4z"
          fill="#2463EB"
          fillOpacity="0.15"
          stroke="#2463EB"
          strokeWidth="2"
        />
        <path
          d="M34 38l3 3 5-6"
          stroke="#2463EB"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};

const PillBadge: React.FC<{ text: string; index: number }> = ({
  text,
  index,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame,
    fps,
    config: { damping: 200 },
    durationInFrames: Math.round(fps * 0.5),
    delay: Math.round(fps * 0.8) + index * 8,
  });

  const translateY = interpolate(entrance, [0, 1], [20, 0]);

  return (
    <div
      style={{
        padding: "10px 22px",
        borderRadius: 24,
        backgroundColor: "#f0f7ff",
        border: "1.5px solid #bfdbfe",
        fontSize: 16,
        fontWeight: 600,
        color: "#2463EB",
        opacity: entrance,
        transform: `translateY(${translateY}px)`,
        fontFamily,
      }}
    >
      {text}
    </div>
  );
};

export const Scene3ValueProp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  // Text entrance
  const textEntrance = spring({
    frame,
    fps,
    config: { damping: 200 },
    durationInFrames: Math.round(fps * 0.6),
    delay: Math.round(fps * 0.3),
  });

  const textY = interpolate(textEntrance, [0, 1], [20, 0]);

  // Fade out last 15 frames
  const fadeOut = interpolate(
    frame,
    [durationInFrames - 15, durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#f8f9fa",
        fontFamily,
        opacity: fadeOut,
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          height: "100%",
          gap: 8,
        }}
      >
        {/* Icon */}
        <DocumentShieldIcon />

        {/* Text */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 8,
            opacity: textEntrance,
            transform: `translateY(${textY}px)`,
          }}
        >
          <span style={{ fontSize: 24, fontWeight: 400, color: "#6b7280" }}>
            외국인 비자 전문 행정사들을 위한
          </span>
          <span style={{ fontSize: 40, fontWeight: 700, color: "#111827" }}>
            단 하나의 업무도구
          </span>
        </div>

        {/* Pill badges */}
        <div
          style={{
            display: "flex",
            gap: 14,
            marginTop: 28,
          }}
        >
          {PILLS.map((pill, i) => (
            <PillBadge key={i} text={pill} index={i} />
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};
