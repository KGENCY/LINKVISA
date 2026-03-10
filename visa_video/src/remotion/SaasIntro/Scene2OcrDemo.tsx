import React from "react";
import {
  AbsoluteFill,
  Sequence,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { fontFamily } from "@remotion/google-fonts/Inter";
import { DocumentImage } from "../OcrDemo/DocumentImage";
import { ScanEffect } from "../OcrDemo/ScanEffect";
import { AutoFillForm } from "../OcrDemo/AutoFillForm";

// Sub-scene durations in seconds
const SUB_A_DURATION = 2; // Document slide-in
const SUB_B_DURATION = 3; // Scan effect
const SUB_C_DURATION = 5; // AutoFill form

export const SCENE2_DURATION_SEC =
  SUB_A_DURATION + SUB_B_DURATION + SUB_C_DURATION;

const BottomLabel: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fadeIn = spring({
    frame,
    fps,
    config: { damping: 200 },
    durationInFrames: Math.round(fps * 0.5),
    delay: Math.round(fps * 0.3),
  });

  return (
    <div
      style={{
        position: "absolute",
        bottom: 40,
        left: 0,
        right: 0,
        display: "flex",
        justifyContent: "center",
        opacity: fadeIn,
        transform: `translateY(${interpolate(fadeIn, [0, 1], [15, 0])}px)`,
        fontFamily,
      }}
    >
      <div
        style={{
          padding: "10px 24px",
          borderRadius: 12,
          backgroundColor: "#f0f7ff",
          border: "1px solid #bfdbfe",
          fontSize: 16,
          fontWeight: 500,
          color: "#2463EB",
        }}
      >
        OCR로 서류를 자동으로 인식해요
      </div>
    </div>
  );
};

export const Scene2OcrDemo: React.FC = () => {
  const { fps } = useVideoConfig();

  const subAFrames = Math.round(SUB_A_DURATION * fps);
  const subBFrames = Math.round(SUB_B_DURATION * fps);
  const subCFrames = Math.round(SUB_C_DURATION * fps);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#f8f9fa",
        fontFamily,
      }}
    >
      {/* Sub-A: Document Image slide-in (persists through Sub-B for scan overlay) */}
      <Sequence durationInFrames={subAFrames + subBFrames}>
        <DocumentImage />
      </Sequence>

      {/* Sub-B: Scan effect overlay */}
      <Sequence from={subAFrames} durationInFrames={subBFrames}>
        <ScanEffect />
      </Sequence>

      {/* Sub-C: AutoFill Form */}
      <Sequence from={subAFrames + subBFrames} durationInFrames={subCFrames}>
        <AutoFillForm />
      </Sequence>

      {/* Bottom label (always visible) */}
      <BottomLabel />
    </AbsoluteFill>
  );
};
