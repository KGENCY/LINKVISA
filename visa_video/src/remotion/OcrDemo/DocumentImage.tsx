import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

const DOCUMENT_FIELDS = [
  { label: "Surname / 성", value: "HONG", x: 180, y: 95, w: 200 },
  { label: "Given names / 이름", value: "GILDONG", x: 180, y: 135, w: 200 },
  { label: "Date of birth / 생년월일", value: "1990.03.15", x: 180, y: 175, w: 160 },
  { label: "Sex / 성별", value: "M", x: 400, y: 175, w: 40 },
  { label: "Nationality / 국적", value: "VIETNAM", x: 180, y: 215, w: 200 },
  { label: "Passport No. / 여권번호", value: "M12345678", x: 180, y: 255, w: 200 },
  { label: "Date of expiry / 만료일", value: "2030.03.14", x: 180, y: 295, w: 160 },
];

const PassportPhoto: React.FC = () => (
  <div
    style={{
      width: 110,
      height: 140,
      backgroundColor: "#e5e7eb",
      borderRadius: 4,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      border: "1px solid #d1d5db",
    }}
  >
    <svg width="50" height="60" viewBox="0 0 50 60" fill="none">
      <circle cx="25" cy="18" r="14" fill="#9ca3af" />
      <ellipse cx="25" cy="52" rx="22" ry="16" fill="#9ca3af" />
    </svg>
  </div>
);

export const DocumentImage: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enterProgress = spring({
    frame,
    fps,
    config: { damping: 200 },
    durationInFrames: Math.round(fps * 0.8),
  });

  const translateY = interpolate(enterProgress, [0, 1], [80, 0]);
  const opacity = interpolate(enterProgress, [0, 1], [0, 1]);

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
          backgroundColor: "#ffffff",
          borderRadius: 16,
          padding: 28,
          boxShadow: "0 8px 40px rgba(0,0,0,0.12)",
          border: "1px solid #e5e7eb",
          transform: `translateY(${translateY}px)`,
          opacity,
          position: "relative",
        }}
      >
        {/* Header */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: 20,
            borderBottom: "2px solid #2463EB",
            paddingBottom: 10,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div
              style={{
                width: 28,
                height: 28,
                borderRadius: "50%",
                backgroundColor: "#2463EB",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <span style={{ color: "white", fontSize: 14, fontWeight: 700 }}>
                P
              </span>
            </div>
            <span style={{ fontSize: 18, fontWeight: 700, color: "#111827" }}>
              PASSPORT
            </span>
          </div>
          <span style={{ fontSize: 13, color: "#6b7280" }}>대한민국</span>
        </div>

        {/* Content */}
        <div style={{ display: "flex", gap: 20 }}>
          <PassportPhoto />
          <div style={{ flex: 1 }}>
            {DOCUMENT_FIELDS.map((field, i) => (
              <div key={i} style={{ marginBottom: 8 }}>
                <div
                  style={{
                    fontSize: 9,
                    color: "#9ca3af",
                    letterSpacing: 0.5,
                    textTransform: "uppercase",
                  }}
                >
                  {field.label}
                </div>
                <div
                  style={{
                    fontSize: 16,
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
    </AbsoluteFill>
  );
};

export { DOCUMENT_FIELDS };