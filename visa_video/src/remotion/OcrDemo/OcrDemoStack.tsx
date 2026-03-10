import React from "react";
import {
  AbsoluteFill,
  spring,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
  Easing,
} from "remotion";
import { fontFamily, loadFont } from "@remotion/google-fonts/Inter";
import { DOCUMENT_FIELDS } from "./DocumentImage";

loadFont("normal", {
  subsets: ["latin"],
  weights: ["400", "500", "600", "700"],
});

// Scene timings (seconds) — total ~7.5s
const SCENE_1_DURATION = 1; // Passport card bounce in
const SCENE_2_DURATION = 1.5; // Scan overlay + data extraction
const SCENE_3_DURATION = 0.5; // Passport shrinks to corner
const SCENE_4_DURATION = 3; // Form card + fast typing
const SCENE_5_DURATION = 1.5; // Complete + counter

export const OCR_DEMO_STACK_DURATION_SEC =
  SCENE_1_DURATION +
  SCENE_2_DURATION +
  SCENE_3_DURATION +
  SCENE_4_DURATION +
  SCENE_5_DURATION;

// Fast typing params
const CHAR_FRAMES = 1;
const FIELD_DELAY_SEC = 0.25;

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

export const OcrDemoStack: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const s1 = Math.round(SCENE_1_DURATION * fps);
  const s2 = Math.round(SCENE_2_DURATION * fps);
  const s3 = Math.round(SCENE_3_DURATION * fps);
  const s4 = Math.round(SCENE_4_DURATION * fps);

  const t1 = s1;
  const t2 = t1 + s2;
  const t3 = t2 + s3;
  const t4 = t3 + s4;

  // --- Scene 1: Passport card bounce in ---
  const passportEntrance = spring({
    frame,
    fps,
    config: { damping: 10, stiffness: 120 },
    durationInFrames: Math.round(fps * 0.8),
  });

  // --- Scene 3: Passport shrinks to corner ---
  const shrinkProgress =
    frame >= t2
      ? spring({
          frame: frame - t2,
          fps,
          config: { damping: 15, stiffness: 120 },
          durationInFrames: Math.round(fps * 0.5),
        })
      : 0;

  const passportScale = interpolate(shrinkProgress, [0, 1], [1, 0.35]);
  const passportX = interpolate(shrinkProgress, [0, 1], [0, -380]);
  const passportY = interpolate(shrinkProgress, [0, 1], [0, -200]);

  // --- Scene 2: Scan overlay ---
  const showScan = frame >= t1 && frame < t2;
  const scanLocalFrame = Math.max(0, frame - t1);
  const scanProgress = interpolate(scanLocalFrame, [0, s2], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.quad),
  });

  // Data extraction text floating up
  const extractedData = DOCUMENT_FIELDS.map((field, i) => {
    const appearTime = t1 + Math.round((s2 * (i + 1)) / (DOCUMENT_FIELDS.length + 1));
    const fieldProgress =
      frame >= appearTime
        ? spring({
            frame: frame - appearTime,
            fps,
            config: { damping: 20, stiffness: 200 },
            durationInFrames: Math.round(fps * 0.3),
          })
        : 0;

    // Float up and fade when passport shrinks
    const floatUp = frame >= t2 ? interpolate(shrinkProgress, [0, 1], [0, -40]) : 0;
    const floatFade = frame >= t2 ? interpolate(shrinkProgress, [0, 0.5], [1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }) : 1;

    return { field, fieldProgress, floatUp, floatFade, index: i };
  });

  // --- Scene 4: Form card ---
  const showForm = frame >= t3;
  const formEntrance = showForm
    ? spring({
        frame: frame - t3,
        fps,
        config: { damping: 12, stiffness: 120 },
        durationInFrames: Math.round(fps * 0.6),
      })
    : 0;

  const formTranslateY = interpolate(formEntrance, [0, 1], [60, 0]);

  // --- Scene 5: Complete ---
  const showComplete = frame >= t4;
  const completeFade = showComplete
    ? spring({
        frame: frame - t4,
        fps,
        config: { damping: 12, stiffness: 180 },
        durationInFrames: Math.round(fps * 0.5),
      })
    : 0;

  // Counter animation
  const counterValue = showComplete
    ? Math.min(
        8,
        Math.round(
          interpolate(frame - t4, [0, Math.round(fps * 0.8)], [0, 8], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })
        )
      )
    : 0;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#f8f9fa",
        fontFamily,
      }}
    >
      {/* Passport card (always present, transforms) */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: `translate(-50%, -50%) translate(${passportX}px, ${passportY}px) scale(${passportScale * passportEntrance})`,
          opacity: passportEntrance,
          zIndex: frame >= t3 ? 5 : 20,
        }}
      >
        <div
          style={{
            width: 460,
            backgroundColor: "#ffffff",
            borderRadius: 16,
            padding: 24,
            boxShadow: "0 8px 40px rgba(0,0,0,0.12)",
            border: "1px solid #e5e7eb",
            position: "relative",
            overflow: "hidden",
          }}
        >
          {/* Scan line overlay */}
          {showScan && (
            <>
              <div
                style={{
                  position: "absolute",
                  top: interpolate(scanProgress, [0, 1], [-10, 380]),
                  left: 0,
                  right: 0,
                  height: 3,
                  background:
                    "linear-gradient(90deg, transparent 0%, #2463EB 20%, #2463EB 80%, transparent 100%)",
                  opacity: interpolate(
                    scanProgress,
                    [0, 0.05, 0.9, 1],
                    [0, 1, 1, 0]
                  ),
                  zIndex: 10,
                  boxShadow: "0 0 16px 6px rgba(36, 99, 235, 0.4)",
                }}
              />
              {/* Scan area tint */}
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  right: 0,
                  height: interpolate(scanProgress, [0, 1], [0, 380]),
                  background:
                    "linear-gradient(180deg, rgba(36,99,235,0.03) 0%, rgba(36,99,235,0.06) 100%)",
                  zIndex: 5,
                }}
              />
            </>
          )}

          {/* Header */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 16,
              borderBottom: "2px solid #2463EB",
              paddingBottom: 8,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <div
                style={{
                  width: 24,
                  height: 24,
                  borderRadius: "50%",
                  backgroundColor: "#2463EB",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <span style={{ color: "white", fontSize: 12, fontWeight: 700 }}>
                  P
                </span>
              </div>
              <span style={{ fontSize: 15, fontWeight: 700, color: "#111827" }}>
                PASSPORT
              </span>
            </div>
            <span style={{ fontSize: 11, color: "#6b7280" }}>대한민국</span>
          </div>

          {/* Content */}
          <div style={{ display: "flex", gap: 16 }}>
            <PassportPhoto />
            <div style={{ flex: 1 }}>
              {DOCUMENT_FIELDS.map((field, i) => (
                <div key={i} style={{ marginBottom: 6 }}>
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
                      fontSize: 14,
                      fontWeight: 600,
                      color: "#111827",
                      fontFamily: "monospace",
                      letterSpacing: 1,
                    }}
                  >
                    {field.value}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Floating extracted data */}
        {(showScan || (frame >= t2 && frame < t3)) &&
          extractedData.map(({ field, fieldProgress, floatUp, floatFade, index }) => (
            <div
              key={index}
              style={{
                position: "absolute",
                right: -20,
                top: 80 + index * 38,
                transform: `translateX(${interpolate(fieldProgress, [0, 1], [30, 0])}px) translateY(${floatUp}px)`,
                opacity: fieldProgress * floatFade,
                zIndex: 15,
              }}
            >
              <div
                style={{
                  padding: "4px 10px",
                  borderRadius: 6,
                  backgroundColor: "#2463EB",
                  color: "white",
                  fontSize: 11,
                  fontWeight: 600,
                  fontFamily: "monospace",
                  whiteSpace: "nowrap",
                  boxShadow: "0 2px 8px rgba(36, 99, 235, 0.3)",
                }}
              >
                {field.value}
              </div>
            </div>
          ))}
      </div>

      {/* Form card (appears in scene 4) */}
      {showForm && (
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: `translate(-50%, -50%) translateY(${formTranslateY}px)`,
            opacity: formEntrance,
            zIndex: 10,
          }}
        >
          <div
            style={{
              width: 500,
              backgroundColor: "#ffffff",
              borderRadius: 20,
              padding: 28,
              boxShadow: "0 8px 40px rgba(0,0,0,0.1)",
              border: "1px solid #e5e7eb",
            }}
          >
            {/* Header */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                marginBottom: 20,
              }}
            >
              <div
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: 8,
                  background: "linear-gradient(135deg, #2463EB, #3b82f6)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <svg width="16" height="16" viewBox="0 0 18 18" fill="none">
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
                <div style={{ fontSize: 16, fontWeight: 700, color: "#111827" }}>
                  통합신청서
                </div>
                <div style={{ fontSize: 11, color: "#9ca3af" }}>
                  Unified Application Form
                </div>
              </div>
            </div>

            {/* Fields with fast typing */}
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {FORM_FIELDS.map((field, i) => {
                const fieldStartFrame =
                  t3 + Math.round(fps * 0.3) + Math.round(i * FIELD_DELAY_SEC * fps);
                const localFrame = Math.max(0, frame - fieldStartFrame);
                const totalCharFrames = field.value.length * CHAR_FRAMES;
                const typedChars = Math.min(
                  field.value.length,
                  Math.floor(localFrame / CHAR_FRAMES)
                );
                const typedText = field.value.slice(0, typedChars);
                const isTyping =
                  localFrame > 0 && typedChars < field.value.length;
                const isDone =
                  typedChars >= field.value.length && localFrame > 0;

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
                      gap: 10,
                      opacity: entranceProgress,
                      transform: `translateX(${interpolate(entranceProgress, [0, 1], [15, 0])}px)`,
                    }}
                  >
                    <div
                      style={{
                        width: 90,
                        fontSize: 12,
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
                        height: 36,
                        borderRadius: 7,
                        border: `1.5px solid ${borderColor}`,
                        backgroundColor: bgColor,
                        display: "flex",
                        alignItems: "center",
                        padding: "0 12px",
                        position: "relative",
                      }}
                    >
                      <span
                        style={{
                          fontSize: 14,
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
                            fontSize: 14,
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
                            width: 20,
                            height: 20,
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
        </div>
      )}

      {/* Complete overlay */}
      {showComplete && (
        <AbsoluteFill
          style={{
            justifyContent: "center",
            alignItems: "center",
            backgroundColor: `rgba(255,255,255,${0.92 * completeFade})`,
            zIndex: 30,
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
                  fontSize: 26,
                  fontWeight: 700,
                  color: "#111827",
                  marginBottom: 4,
                }}
              >
                서류 자동 완성!
              </div>
              <div style={{ fontSize: 14, color: "#6b7280", marginBottom: 12 }}>
                OCR 추출 → 양식 자동 입력 완료
              </div>
              {/* Counter */}
              <div
                style={{
                  display: "flex",
                  gap: 24,
                  justifyContent: "center",
                }}
              >
                <div style={{ textAlign: "center" }}>
                  <div
                    style={{
                      fontSize: 32,
                      fontWeight: 700,
                      color: "#2463EB",
                      fontFamily: "monospace",
                    }}
                  >
                    {counterValue}
                  </div>
                  <div style={{ fontSize: 12, color: "#9ca3af" }}>
                    처리 필드
                  </div>
                </div>
                <div style={{ textAlign: "center" }}>
                  <div
                    style={{
                      fontSize: 32,
                      fontWeight: 700,
                      color: "#22c55e",
                      fontFamily: "monospace",
                    }}
                  >
                    7.5
                  </div>
                  <div style={{ fontSize: 12, color: "#9ca3af" }}>초 소요</div>
                </div>
              </div>
            </div>
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
