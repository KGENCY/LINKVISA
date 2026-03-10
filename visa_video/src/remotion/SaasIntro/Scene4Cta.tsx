import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { fontFamily } from "@remotion/google-fonts/Inter";

export const Scene4Cta: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Logo entrance
  const logoEntrance = spring({
    frame,
    fps,
    config: { damping: 200 },
    durationInFrames: Math.round(fps * 0.6),
  });

  const logoScale = interpolate(logoEntrance, [0, 1], [0.8, 1]);

  // Tagline entrance
  const taglineEntrance = spring({
    frame,
    fps,
    config: { damping: 200 },
    durationInFrames: Math.round(fps * 0.5),
    delay: Math.round(fps * 0.4),
  });

  const taglineY = interpolate(taglineEntrance, [0, 1], [15, 0]);

  // CTA button entrance
  const ctaEntrance = spring({
    frame,
    fps,
    config: { damping: 200 },
    durationInFrames: Math.round(fps * 0.5),
    delay: Math.round(fps * 0.8),
  });

  const ctaY = interpolate(ctaEntrance, [0, 1], [20, 0]);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#f8f9fa",
        fontFamily,
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          height: "100%",
          gap: 16,
        }}
      >
        {/* LINKVISA wordmark */}
        <div
          style={{
            fontSize: 56,
            fontWeight: 700,
            opacity: logoEntrance,
            transform: `scale(${logoScale})`,
            letterSpacing: -1,
          }}
        >
          <span style={{ color: "#111827" }}>LINK</span>
          <span style={{ color: "#2463EB" }}>VISA</span>
        </div>

        {/* Tagline */}
        <div
          style={{
            fontSize: 22,
            fontWeight: 400,
            color: "#6b7280",
            opacity: taglineEntrance,
            transform: `translateY(${taglineY}px)`,
          }}
        >
          비자 업무, 이제 쉽게.
        </div>

        {/* CTA Button */}
        <div
          style={{
            marginTop: 20,
            opacity: ctaEntrance,
            transform: `translateY(${ctaY}px)`,
          }}
        >
          <div
            style={{
              padding: "16px 40px",
              borderRadius: 12,
              backgroundColor: "#2463EB",
              color: "#ffffff",
              fontSize: 20,
              fontWeight: 600,
              boxShadow: "0 4px 16px rgba(36, 99, 235, 0.3)",
            }}
          >
            지금 시작하기
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
