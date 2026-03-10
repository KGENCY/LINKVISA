import React from "react";
import { AbsoluteFill, Sequence, useVideoConfig } from "remotion";
import { loadFont, fontFamily } from "@remotion/google-fonts/Inter";
import { Scene1Hook } from "./Scene1Hook";
import { Scene2OcrDemo, SCENE2_DURATION_SEC } from "./Scene2OcrDemo";
import { Scene3ValueProp } from "./Scene3ValueProp";
import { Scene4Cta } from "./Scene4Cta";

loadFont("normal", {
  subsets: ["latin"],
  weights: ["400", "500", "600", "700"],
});

// Scene durations in seconds
const SCENE1_DURATION = 4;
const SCENE3_DURATION = 4;
const SCENE4_DURATION = 4;

export const SAAS_INTRO_DURATION_SEC =
  SCENE1_DURATION + SCENE2_DURATION_SEC + SCENE3_DURATION + SCENE4_DURATION;

export const SaasIntro: React.FC = () => {
  const { fps } = useVideoConfig();

  const scene1Frames = Math.round(SCENE1_DURATION * fps);
  const scene2Frames = Math.round(SCENE2_DURATION_SEC * fps);
  const scene3Frames = Math.round(SCENE3_DURATION * fps);
  const scene4Frames = Math.round(SCENE4_DURATION * fps);

  return (
    <AbsoluteFill style={{ backgroundColor: "#f8f9fa", fontFamily }}>
      {/* Scene 1: Hook — 0~119 */}
      <Sequence durationInFrames={scene1Frames}>
        <Scene1Hook />
      </Sequence>

      {/* Scene 2: OCR Demo — 120~419 */}
      <Sequence from={scene1Frames} durationInFrames={scene2Frames}>
        <Scene2OcrDemo />
      </Sequence>

      {/* Scene 3: Value Proposition — 420~539 */}
      <Sequence
        from={scene1Frames + scene2Frames}
        durationInFrames={scene3Frames}
      >
        <Scene3ValueProp />
      </Sequence>

      {/* Scene 4: CTA — 540~659 */}
      <Sequence
        from={scene1Frames + scene2Frames + scene3Frames}
        durationInFrames={scene4Frames}
      >
        <Scene4Cta />
      </Sequence>
    </AbsoluteFill>
  );
};
