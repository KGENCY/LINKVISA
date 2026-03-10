import React from "react";
import {
  AbsoluteFill,
  Sequence,
  spring,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { fontFamily, loadFont } from "@remotion/google-fonts/Inter";
import { DocumentImage } from "./DocumentImage";
import { ScanEffect } from "./ScanEffect";
import { AutoFillForm } from "./AutoFillForm";
import { CompleteBadge } from "./CompleteBadge";

loadFont("normal", {
  subsets: ["latin"],
  weights: ["400", "500", "600", "700"],
});

// Scene timings in seconds
const SCENE_1_DURATION = 2; // Document upload
const SCENE_2_DURATION = 3; // OCR scanning
const SCENE_3_DURATION = 5; // AutoFill form
const SCENE_4_DURATION = 1.5; // Complete badge

export const OCR_DEMO_DURATION_SEC =
  SCENE_1_DURATION + SCENE_2_DURATION + SCENE_3_DURATION + SCENE_4_DURATION;

const StepIndicator: React.FC<{
  currentStep: number;
}> = ({ currentStep }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const steps = [
    { num: 1, label: "서류 업로드" },
    { num: 2, label: "OCR 스캔" },
    { num: 3, label: "자동 입력" },
    { num: 4, label: "완료" },
  ];

  const entrance = spring({
    frame,
    fps,
    config: { damping: 200 },
    durationInFrames: Math.round(fps * 0.5),
  });

  return (
    <div
      style={{
        position: "absolute",
        top: 30,
        left: 0,
        right: 0,
        display: "flex",
        justifyContent: "center",
        gap: 8,
        opacity: entrance,
        fontFamily,
      }}
    >
      {steps.map((step) => {
        const isActive = step.num === currentStep;
        const isDone = step.num < currentStep;
        return (
          <div
            key={step.num}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 6,
              padding: "6px 14px",
              borderRadius: 20,
              backgroundColor: isActive
                ? "#2463EB"
                : isDone
                  ? "#dcfce7"
                  : "#f3f4f6",
              color: isActive ? "white" : isDone ? "#16a34a" : "#9ca3af",
              fontSize: 13,
              fontWeight: isActive || isDone ? 600 : 400,
            }}
          >
            {isDone ? (
              <svg width="14" height="14" viewBox="0 0 14 14">
                <path
                  d="M3 7L6 10L11 4"
                  stroke="#16a34a"
                  strokeWidth="2"
                  fill="none"
                  strokeLinecap="round"
                />
              </svg>
            ) : (
              <span>{step.num}</span>
            )}
            <span>{step.label}</span>
          </div>
        );
      })}
    </div>
  );
};

const UploadLabel: React.FC = () => {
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
        bottom: 60,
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
          display: "flex",
          alignItems: "center",
          gap: 8,
        }}
      >
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
          <path
            d="M9 2v10M5 6l4-4 4 4"
            stroke="#2463EB"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M2 12v3a1 1 0 001 1h12a1 1 0 001-1v-3"
            stroke="#2463EB"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
        여권을 업로드하면...
      </div>
    </div>
  );
};

const ScanLabel: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fadeIn = spring({
    frame,
    fps,
    config: { damping: 200 },
    durationInFrames: Math.round(fps * 0.5),
    delay: Math.round(fps * 0.5),
  });

  // Dot animation
  const dotCount = Math.floor(frame / Math.round(fps * 0.4)) % 4;

  return (
    <div
      style={{
        position: "absolute",
        bottom: 60,
        left: 0,
        right: 0,
        display: "flex",
        justifyContent: "center",
        opacity: fadeIn,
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
        OCR로 텍스트를 인식하고 있어요{".".repeat(dotCount)}
      </div>
    </div>
  );
};

export const OcrDemo: React.FC = () => {
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();

  const scene1Frames = Math.round(SCENE_1_DURATION * fps);
  const scene2Frames = Math.round(SCENE_2_DURATION * fps);
  const scene3Frames = Math.round(SCENE_3_DURATION * fps);
  const scene4Frames = Math.round(SCENE_4_DURATION * fps);

  // Determine current step for indicator
  let currentStep = 1;
  if (frame >= scene1Frames + scene2Frames + scene3Frames) currentStep = 4;
  else if (frame >= scene1Frames + scene2Frames) currentStep = 3;
  else if (frame >= scene1Frames) currentStep = 2;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#f8f9fa",
        fontFamily,
      }}
    >
      {/* Step indicator (always visible) */}
      <StepIndicator currentStep={currentStep} />

      {/* Scene 1: Document Upload */}
      <Sequence
        durationInFrames={scene1Frames + scene2Frames}
        premountFor={Math.round(fps)}
      >
        <div
          style={{
            position: "absolute",
            top: 80,
            left: 0,
            right: 0,
            bottom: 0,
          }}
        >
          <DocumentImage />
          <UploadLabel />
        </div>
      </Sequence>

      {/* Scene 2: OCR Scanning (overlaps with document) */}
      <Sequence
        from={scene1Frames}
        durationInFrames={scene2Frames}
        premountFor={Math.round(fps)}
      >
        <div
          style={{
            position: "absolute",
            top: 80,
            left: 0,
            right: 0,
            bottom: 0,
          }}
        >
          <ScanEffect />
          <ScanLabel />
        </div>
      </Sequence>

      {/* Scene 3: AutoFill Form */}
      <Sequence
        from={scene1Frames + scene2Frames}
        durationInFrames={scene3Frames}
        premountFor={Math.round(fps)}
      >
        <div
          style={{
            position: "absolute",
            top: 80,
            left: 0,
            right: 0,
            bottom: 0,
          }}
        >
          <AutoFillForm />
        </div>
      </Sequence>

      {/* Scene 4: Complete */}
      <Sequence
        from={scene1Frames + scene2Frames + scene3Frames}
        durationInFrames={scene4Frames}
        premountFor={Math.round(fps)}
      >
        <CompleteBadge />
      </Sequence>
    </AbsoluteFill>
  );
};