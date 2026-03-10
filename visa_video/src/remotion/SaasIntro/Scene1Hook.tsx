import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { fontFamily } from "@remotion/google-fonts/Inter";

const DOCUMENTS = [
  { title: "통합신청서", rotate: -6, offsetX: -40 },
  { title: "고용계약서", rotate: 3, offsetX: 0 },
  { title: "사업자등록증", rotate: -2, offsetX: 40 },
];

const DocumentCard: React.FC<{
  title: string;
  rotate: number;
  offsetX: number;
  index: number;
}> = ({ title, rotate, offsetX, index }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame,
    fps,
    config: { damping: 200 },
    durationInFrames: Math.round(fps * 0.6),
    delay: index * 6,
  });

  const translateY = interpolate(entrance, [0, 1], [-200, 0]);

  return (
    <div
      style={{
        width: 160,
        height: 200,
        backgroundColor: "#ffffff",
        borderRadius: 12,
        border: "1px solid #e5e7eb",
        boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
        transform: `translateX(${offsetX}px) translateY(${translateY}px) rotate(${rotate}deg)`,
        opacity: entrance,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 12,
        position: "relative",
      }}
    >
      {/* Document icon */}
      <svg width="36" height="44" viewBox="0 0 36 44" fill="none">
        <rect
          x="2"
          y="2"
          width="32"
          height="40"
          rx="4"
          stroke="#d1d5db"
          strokeWidth="2"
          fill="#f9fafb"
        />
        <path
          d="M10 14h16M10 22h16M10 30h10"
          stroke="#d1d5db"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
      <span
        style={{
          fontSize: 13,
          fontWeight: 600,
          color: "#6b7280",
          fontFamily,
        }}
      >
        {title}
      </span>
    </div>
  );
};

const RedXMark: React.FC<{ index: number }> = ({ index }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame,
    fps,
    config: { damping: 15, stiffness: 200 },
    durationInFrames: Math.round(fps * 0.4),
    delay: Math.round(fps * 0.8) + index * 6,
  });

  const offsets = [
    { x: -40, y: -20 },
    { x: 0, y: -30 },
    { x: 40, y: -20 },
  ];

  return (
    <div
      style={{
        position: "absolute",
        left: `calc(50% + ${offsets[index].x - 16}px)`,
        top: `calc(40% + ${offsets[index].y}px)`,
        transform: `scale(${entrance})`,
        opacity: entrance,
        zIndex: 10,
      }}
    >
      <svg width="32" height="32" viewBox="0 0 32 32">
        <circle cx="16" cy="16" r="14" fill="#ef4444" />
        <path
          d="M11 11L21 21M21 11L11 21"
          stroke="white"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
};

export const Scene1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  // Text fade up
  const textEntrance = spring({
    frame,
    fps,
    config: { damping: 200 },
    durationInFrames: Math.round(fps * 0.6),
    delay: Math.round(fps * 1.2),
  });

  const textY = interpolate(textEntrance, [0, 1], [30, 0]);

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
      {/* Document cards */}
      <div
        style={{
          position: "absolute",
          top: "22%",
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          gap: 20,
        }}
      >
        {DOCUMENTS.map((doc, i) => (
          <DocumentCard key={i} index={i} {...doc} />
        ))}
      </div>

      {/* Red X marks */}
      {DOCUMENTS.map((_, i) => (
        <RedXMark key={i} index={i} />
      ))}

      {/* Text */}
      <div
        style={{
          position: "absolute",
          bottom: 100,
          left: 0,
          right: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 8,
          opacity: textEntrance,
          transform: `translateY(${textY}px)`,
        }}
      >
        <span style={{ fontSize: 32, fontWeight: 500, color: "#111827" }}>
          반복되는 비자 서류 업무,
        </span>
        <span style={{ fontSize: 36, fontWeight: 700, color: "#2463EB" }}>
          링크비자가 처리할게요!
        </span>
      </div>
    </AbsoluteFill>
  );
};
