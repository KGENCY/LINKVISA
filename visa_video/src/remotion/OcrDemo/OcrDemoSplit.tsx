import React from "react";
import {
  AbsoluteFill,
  spring,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { fontFamily, loadFont } from "@remotion/google-fonts/Inter";
import { DOCUMENT_FIELDS } from "./DocumentImage";

loadFont("normal", {
  subsets: ["latin"],
  weights: ["400", "500", "600", "700"],
});

// Scene timings (seconds) — total ~8s
const SCENE_1_DURATION = 1.5; // Cards slide in
const SCENE_2_DURATION = 1.5; // Scan + highlight
const SCENE_3_DURATION = 3.5; // Data transfer typing
const SCENE_4_DURATION = 1.5; // Complete badge

export const OCR_DEMO_SPLIT_DURATION_SEC =
  SCENE_1_DURATION + SCENE_2_DURATION + SCENE_3_DURATION + SCENE_4_DURATION;

// Faster typing params
const CHAR_FRAMES = 1;
const FIELD_DELAY_SEC = 0.25;

const FORM_FIELDS = [
  { label: "성명(영문)", value: "HONG GILDONG", sourceIdx: [0, 1] },
  { label: "생년월일", value: "1990.03.15", sourceIdx: [2] },
  { label: "국적", value: "VIETNAM", sourceIdx: [4] },
  { label: "여권번호", value: "M12345678", sourceIdx: [5] },
  { label: "여권만료일", value: "2030.03.14", sourceIdx: [6] },
  { label: "성별", value: "남", sourceIdx: [3] },
];

const PassportPhoto: React.FC = () => (
  <div
    style={{
      width: 80,
      height: 100,
      backgroundColor: "#e5e7eb",
      borderRadius: 4,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      border: "1px solid #d1d5db",
    }}
  >
    <svg width="36" height="44" viewBox="0 0 50 60" fill="none">
      <circle cx="25" cy="18" r="14" fill="#9ca3af" />
      <ellipse cx="25" cy="52" rx="22" ry="16" fill="#9ca3af" />
    </svg>
  </div>
);

// Left side: Passport document card
const PassportCard: React.FC<{
  highlightedFields: Set<number>;
  scanProgress: number;
  showScan: boolean;
}> = ({ highlightedFields, scanProgress, showScan }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame,
    fps,
    config: { damping: 15, stiffness: 120 },
    durationInFrames: Math.round(fps * 0.8),
  });

  const translateX = interpolate(entrance, [0, 1], [-120, 0]);

  // Scan line Y
  const scanLineY = showScan
    ? interpolate(scanProgress, [0, 1], [-10, 340])
    : -100;

  return (
    <div
      style={{
        width: 400,
        height: 360,
        backgroundColor: "#ffffff",
        borderRadius: 16,
        padding: 22,
        boxShadow: "0 8px 40px rgba(0,0,0,0.12)",
        border: "1px solid #e5e7eb",
        transform: `translateX(${translateX}px)`,
        opacity: entrance,
        position: "relative",
        overflow: "hidden",
        fontFamily,
      }}
    >
      {/* Scan line */}
      {showScan && (
        <div
          style={{
            position: "absolute",
            top: scanLineY,
            left: 0,
            right: 0,
            height: 3,
            background:
              "linear-gradient(90deg, transparent 0%, #2463EB 20%, #2463EB 80%, transparent 100%)",
            opacity: interpolate(scanProgress, [0, 0.05, 0.9, 1], [0, 1, 1, 0]),
            zIndex: 10,
            boxShadow: "0 0 16px 6px rgba(36, 99, 235, 0.4)",
          }}
        />
      )}

      {/* Header */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: 14,
          borderBottom: "2px solid #2463EB",
          paddingBottom: 8,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <div
            style={{
              width: 22,
              height: 22,
              borderRadius: "50%",
              backgroundColor: "#2463EB",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <span style={{ color: "white", fontSize: 11, fontWeight: 700 }}>
              P
            </span>
          </div>
          <span style={{ fontSize: 14, fontWeight: 700, color: "#111827" }}>
            PASSPORT
          </span>
        </div>
        <span style={{ fontSize: 11, color: "#6b7280" }}>대한민국</span>
      </div>

      {/* Content */}
      <div style={{ display: "flex", gap: 14 }}>
        <PassportPhoto />
        <div style={{ flex: 1 }}>
          {DOCUMENT_FIELDS.map((field, i) => {
            const isHighlighted = highlightedFields.has(i);
            return (
              <div
                key={i}
                style={{
                  marginBottom: 5,
                  padding: "2px 4px",
                  borderRadius: 4,
                  border: isHighlighted
                    ? "2px solid rgba(36, 99, 235, 0.6)"
                    : "2px solid transparent",
                  backgroundColor: isHighlighted
                    ? "rgba(36, 99, 235, 0.08)"
                    : "transparent",
                }}
              >
                <div
                  style={{
                    fontSize: 8,
                    color: "#9ca3af",
                    letterSpacing: 0.5,
                    textTransform: "uppercase",
                  }}
                >
                  {field.label}
                </div>
                <div
                  style={{
                    fontSize: 13,
                    fontWeight: 600,
                    color: isHighlighted ? "#2463EB" : "#111827",
                    fontFamily: "monospace",
                    letterSpacing: 1,
                  }}
                >
                  {field.value}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

// Right side: Form card with typewriter
const FormCard: React.FC<{
  typingStartFrame: number;
}> = ({ typingStartFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame,
    fps,
    config: { damping: 15, stiffness: 120 },
    durationInFrames: Math.round(fps * 0.8),
  });

  const translateX = interpolate(entrance, [0, 1], [120, 0]);

  return (
    <div
      style={{
        width: 400,
        backgroundColor: "#ffffff",
        borderRadius: 16,
        padding: 22,
        boxShadow: "0 8px 40px rgba(0,0,0,0.1)",
        border: "1px solid #e5e7eb",
        transform: `translateX(${translateX}px)`,
        opacity: entrance,
        fontFamily,
      }}
    >
      {/* Header */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
          marginBottom: 18,
        }}
      >
        <div
          style={{
            width: 28,
            height: 28,
            borderRadius: 8,
            background: "linear-gradient(135deg, #2463EB, #3b82f6)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <svg width="14" height="14" viewBox="0 0 18 18" fill="none">
            <path
              d="M3 2h12a1 1 0 011 1v12a1 1 0 01-1 1H3a1 1 0 01-1-1V3a1 1 0 011-1z"
              stroke="white"
              strokeWidth="1.5"
            />
            <path
              d="M5 6h8M5 9h6M5 12h4"
              stroke="white"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        </div>
        <div>
          <div style={{ fontSize: 15, fontWeight: 700, color: "#111827" }}>
            통합신청서
          </div>
          <div style={{ fontSize: 10, color: "#9ca3af" }}>
            Unified Application Form
          </div>
        </div>
      </div>

      {/* Fields */}
      <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
        {FORM_FIELDS.map((field, i) => {
          const fieldStartFrame =
            typingStartFrame + Math.round(i * FIELD_DELAY_SEC * fps);
          const localFrame = Math.max(0, frame - fieldStartFrame);
          const totalCharFrames = field.value.length * CHAR_FRAMES;
          const typedChars = Math.min(
            field.value.length,
            Math.floor(localFrame / CHAR_FRAMES)
          );
          const typedText = field.value.slice(0, typedChars);
          const isTyping = localFrame > 0 && typedChars < field.value.length;
          const isDone = typedChars >= field.value.length && localFrame > 0;

          const entranceProgress = spring({
            frame: localFrame,
            fps,
            config: { damping: 200 },
            durationInFrames: Math.round(fps * 0.2),
          });

          const checkProgress = isDone
            ? spring({
                frame: localFrame - totalCharFrames,
                fps,
                config: { damping: 15, stiffness: 200 },
                durationInFrames: Math.round(fps * 0.2),
              })
            : 0;

          const cursorOpacity = isTyping
            ? interpolate(
                localFrame % Math.round(fps * 0.4),
                [0, Math.round(fps * 0.2), Math.round(fps * 0.4)],
                [1, 0, 1],
                { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
              )
            : 0;

          const bgColor = isDone
            ? "rgba(34, 197, 94, 0.08)"
            : isTyping
              ? "rgba(36, 99, 235, 0.06)"
              : "transparent";

          const borderColor = isDone
            ? "rgba(34, 197, 94, 0.4)"
            : isTyping
              ? "rgba(36, 99, 235, 0.5)"
              : "rgba(229, 231, 235, 1)";

          return (
            <div
              key={i}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                opacity: entranceProgress,
              }}
            >
              <div
                style={{
                  width: 80,
                  fontSize: 11,
                  fontWeight: 500,
                  color: "#6b7280",
                  textAlign: "right",
                  flexShrink: 0,
                }}
              >
                {field.label}
              </div>
              <div
                style={{
                  flex: 1,
                  height: 34,
                  borderRadius: 6,
                  border: `1.5px solid ${borderColor}`,
                  backgroundColor: bgColor,
                  display: "flex",
                  alignItems: "center",
                  padding: "0 10px",
                  position: "relative",
                }}
              >
                <span
                  style={{
                    fontSize: 13,
                    fontWeight: 600,
                    color: isDone ? "#16a34a" : "#111827",
                    fontFamily: "monospace",
                    letterSpacing: 0.5,
                  }}
                >
                  {typedText}
                </span>
                {isTyping && (
                  <span
                    style={{
                      fontSize: 13,
                      color: "#2463EB",
                      opacity: cursorOpacity,
                      marginLeft: 1,
                    }}
                  >
                    |
                  </span>
                )}
                {isDone && (
                  <div
                    style={{
                      position: "absolute",
                      right: 8,
                      width: 18,
                      height: 18,
                      borderRadius: "50%",
                      backgroundColor: "#22c55e",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      transform: `scale(${checkProgress})`,
                      opacity: checkProgress,
                    }}
                  >
                    <svg width="10" height="10" viewBox="0 0 12 12">
                      <path
                        d="M2 6L5 9L10 3"
                        stroke="white"
                        strokeWidth="2"
                        fill="none"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// Arrow indicator between cards
const TransferArrow: React.FC<{ active: boolean }> = ({ active }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pulse = active
    ? interpolate(
        frame % Math.round(fps * 0.6),
        [0, Math.round(fps * 0.3), Math.round(fps * 0.6)],
        [0.5, 1, 0.5],
        { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
      )
    : 0.3;

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 4,
        opacity: pulse,
      }}
    >
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <path
          d="M8 16H24M24 16L18 10M24 16L18 22"
          stroke="#2463EB"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      {active && (
        <span
          style={{
            fontSize: 10,
            color: "#2463EB",
            fontWeight: 600,
            fontFamily,
          }}
        >
          전송 중
        </span>
      )}
    </div>
  );
};

export const OcrDemoSplit: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scene1Frames = Math.round(SCENE_1_DURATION * fps);
  const scene2Frames = Math.round(SCENE_2_DURATION * fps);
  const scene3Frames = Math.round(SCENE_3_DURATION * fps);

  const totalFramesSoFar = frame;

  // Determine which fields are highlighted based on scan progress
  const highlightedFields = new Set<number>();
  const scanActive =
    totalFramesSoFar >= scene1Frames &&
    totalFramesSoFar < scene1Frames + scene2Frames;
  const typingActive = totalFramesSoFar >= scene1Frames + scene2Frames;

  if (scanActive) {
    const scanLocalFrame = totalFramesSoFar - scene1Frames;
    const scanProgress = interpolate(
      scanLocalFrame,
      [0, scene2Frames],
      [0, 1],
      { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
    );
    // Progressively highlight fields
    DOCUMENT_FIELDS.forEach((_, i) => {
      if (scanProgress > (i + 1) / DOCUMENT_FIELDS.length) {
        highlightedFields.add(i);
      }
    });
  } else if (typingActive) {
    // All highlighted during typing
    DOCUMENT_FIELDS.forEach((_, i) => highlightedFields.add(i));
  }

  const scanProgress = scanActive
    ? interpolate(
        totalFramesSoFar - scene1Frames,
        [0, scene2Frames],
        [0, 1],
        { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
      )
    : totalFramesSoFar >= scene1Frames + scene2Frames
      ? 1
      : 0;

  const typingStartFrame = scene1Frames + scene2Frames;
  const isTransferring = typingActive;

  // Complete badge
  const showComplete =
    totalFramesSoFar >= scene1Frames + scene2Frames + scene3Frames;
  const completeFade = showComplete
    ? spring({
        frame: totalFramesSoFar - (scene1Frames + scene2Frames + scene3Frames),
        fps,
        config: { damping: 12, stiffness: 180 },
        durationInFrames: Math.round(fps * 0.5),
      })
    : 0;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#f8f9fa",
        fontFamily,
      }}
    >
      {/* Title */}
      <div
        style={{
          position: "absolute",
          top: 20,
          left: 0,
          right: 0,
          textAlign: "center",
          fontSize: 14,
          fontWeight: 600,
          color: "#6b7280",
          fontFamily,
        }}
      >
        서류 업로드 → OCR 추출 → 양식 자동 입력
      </div>

      {/* Split layout */}
      <div
        style={{
          position: "absolute",
          top: 60,
          left: 0,
          right: 0,
          bottom: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 24,
        }}
      >
        {/* Left: Passport */}
        <PassportCard
          highlightedFields={highlightedFields}
          scanProgress={scanProgress}
          showScan={scanActive}
        />

        {/* Arrow */}
        <TransferArrow active={isTransferring} />

        {/* Right: Form */}
        <FormCard typingStartFrame={typingStartFrame} />
      </div>

      {/* Complete overlay */}
      {showComplete && (
        <AbsoluteFill
          style={{
            justifyContent: "center",
            alignItems: "center",
            backgroundColor: `rgba(255,255,255,${0.9 * completeFade})`,
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 16,
              transform: `scale(${completeFade})`,
              opacity: completeFade,
            }}
          >
            <div
              style={{
                width: 70,
                height: 70,
                borderRadius: "50%",
                backgroundColor: "#22c55e",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: "0 4px 20px rgba(34, 197, 94, 0.3)",
              }}
            >
              <svg width="36" height="36" viewBox="0 0 40 40">
                <path
                  d="M10 20L18 28L30 12"
                  stroke="white"
                  strokeWidth="4"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <div style={{ textAlign: "center", fontFamily }}>
              <div
                style={{
                  fontSize: 24,
                  fontWeight: 700,
                  color: "#111827",
                  marginBottom: 4,
                }}
              >
                자동 입력 완료!
              </div>
              <div style={{ fontSize: 14, color: "#6b7280" }}>
                6개 필드 자동 완성
              </div>
            </div>
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
