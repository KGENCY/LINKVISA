import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

const FORM_FIELDS = [
  { label: "성명(영문)", value: "HONG GILDONG" },
  { label: "생년월일", value: "1990.03.15" },
  { label: "국적", value: "VIETNAM" },
  { label: "여권번호", value: "M12345678" },
  { label: "여권만료일", value: "2030.03.14" },
  { label: "성별", value: "남" },
  { label: "체류자격", value: "E-7 (특정활동)" },
  { label: "초청기관명", value: "(주)링크비자" },
];

const CHAR_FRAMES = 2;
const FIELD_DELAY_SEC = 0.35;
const START_DELAY_SEC = 0.5;

const TypewriterField: React.FC<{
  label: string;
  value: string;
  startFrame: number;
}> = ({ label, value, startFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localFrame = Math.max(0, frame - startFrame);
  const totalCharFrames = value.length * CHAR_FRAMES;
  const typedChars = Math.min(
    value.length,
    Math.floor(localFrame / CHAR_FRAMES)
  );
  const typedText = value.slice(0, typedChars);
  const isTyping = localFrame > 0 && typedChars < value.length;
  const isDone = typedChars >= value.length && localFrame > 0;

  // Field entrance
  const entranceProgress = spring({
    frame: localFrame,
    fps,
    config: { damping: 200 },
    durationInFrames: Math.round(fps * 0.3),
  });

  // Checkmark
  const checkProgress = isDone
    ? spring({
        frame: localFrame - totalCharFrames,
        fps,
        config: { damping: 15, stiffness: 200 },
        durationInFrames: Math.round(fps * 0.3),
      })
    : 0;

  // Cursor blink
  const cursorOpacity = isTyping
    ? interpolate(
        localFrame % Math.round(fps * 0.5),
        [0, Math.round(fps * 0.25), Math.round(fps * 0.5)],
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
      style={{
        display: "flex",
        alignItems: "center",
        gap: 12,
        opacity: entranceProgress,
        transform: `translateX(${interpolate(entranceProgress, [0, 1], [20, 0])}px)`,
      }}
    >
      <div
        style={{
          width: 100,
          fontSize: 13,
          fontWeight: 500,
          color: "#6b7280",
          textAlign: "right",
          flexShrink: 0,
        }}
      >
        {label}
      </div>
      <div
        style={{
          flex: 1,
          height: 40,
          borderRadius: 8,
          border: `1.5px solid ${borderColor}`,
          backgroundColor: bgColor,
          display: "flex",
          alignItems: "center",
          padding: "0 14px",
          position: "relative",
          transition: "none",
        }}
      >
        <span
          style={{
            fontSize: 15,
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
              fontSize: 15,
              color: "#2463EB",
              opacity: cursorOpacity,
              marginLeft: 1,
            }}
          >
            |
          </span>
        )}

        {/* Checkmark */}
        {isDone && (
          <div
            style={{
              position: "absolute",
              right: 10,
              width: 22,
              height: 22,
              borderRadius: "50%",
              backgroundColor: "#22c55e",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transform: `scale(${checkProgress})`,
              opacity: checkProgress,
            }}
          >
            <svg width="12" height="12" viewBox="0 0 12 12">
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
};

export const AutoFillForm: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Form card entrance
  const cardEntrance = spring({
    frame,
    fps,
    config: { damping: 200 },
    durationInFrames: Math.round(fps * 0.6),
  });

  const cardTranslateY = interpolate(cardEntrance, [0, 1], [40, 0]);

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          width: 540,
          backgroundColor: "#ffffff",
          borderRadius: 20,
          padding: 32,
          boxShadow: "0 8px 40px rgba(0,0,0,0.1)",
          border: "1px solid #e5e7eb",
          transform: `translateY(${cardTranslateY}px)`,
          opacity: cardEntrance,
        }}
      >
        {/* Header */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            marginBottom: 24,
          }}
        >
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: 10,
              background: "linear-gradient(135deg, #2463EB, #3b82f6)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <path
                d="M3 2h12a1 1 0 011 1v12a1 1 0 01-1 1H3a1 1 0 01-1-1V3a1 1 0 011-1z"
                stroke="white"
                strokeWidth="1.5"
              />
              <path d="M5 6h8M5 9h6M5 12h4" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </div>
          <div>
            <div style={{ fontSize: 18, fontWeight: 700, color: "#111827" }}>
              통합신청서
            </div>
            <div style={{ fontSize: 12, color: "#9ca3af" }}>
              Unified Application Form
            </div>
          </div>
        </div>

        {/* Fields */}
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {FORM_FIELDS.map((field, i) => {
            const startFrame = Math.round(
              START_DELAY_SEC * fps + i * FIELD_DELAY_SEC * fps
            );
            return (
              <TypewriterField
                key={i}
                label={field.label}
                value={field.value}
                startFrame={startFrame}
              />
            );
          })}
        </div>

        {/* Progress bar */}
        <div style={{ marginTop: 20 }}>
          {(() => {
            const totalFields = FORM_FIELDS.length;
            let completedFields = 0;
            for (let i = 0; i < totalFields; i++) {
              const startFrame = Math.round(
                START_DELAY_SEC * fps + i * FIELD_DELAY_SEC * fps
              );
              const localFrame = Math.max(0, frame - startFrame);
              const totalCharFrames = FORM_FIELDS[i].value.length * CHAR_FRAMES;
              if (localFrame > totalCharFrames) completedFields++;
            }
            const pct = (completedFields / totalFields) * 100;
            return (
              <div>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginBottom: 6,
                  }}
                >
                  <span style={{ fontSize: 12, color: "#9ca3af" }}>
                    자동 입력 진행률
                  </span>
                  <span
                    style={{ fontSize: 12, fontWeight: 600, color: "#2463EB" }}
                  >
                    {Math.round(pct)}%
                  </span>
                </div>
                <div
                  style={{
                    height: 6,
                    borderRadius: 3,
                    backgroundColor: "#f3f4f6",
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      width: `${pct}%`,
                      height: "100%",
                      borderRadius: 3,
                      backgroundColor:
                        pct >= 100 ? "#22c55e" : "#2463EB",
                    }}
                  />
                </div>
              </div>
            );
          })()}
        </div>
      </div>
    </AbsoluteFill>
  );
};