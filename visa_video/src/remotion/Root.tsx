import { Composition } from "remotion";
import {
  COMP_NAME,
  defaultMyCompProps,
  DURATION_IN_FRAMES,
  VIDEO_FPS,
  VIDEO_HEIGHT,
  VIDEO_WIDTH,
} from "../../types/constants";
import { Main } from "./MyComp/Main";
import { NextLogo } from "./MyComp/NextLogo";
import { OcrDemo, OCR_DEMO_DURATION_SEC } from "./OcrDemo/OcrDemo";
import {
  OcrDemoSplit,
  OCR_DEMO_SPLIT_DURATION_SEC,
} from "./OcrDemo/OcrDemoSplit";
import {
  OcrDemoStack,
  OCR_DEMO_STACK_DURATION_SEC,
} from "./OcrDemo/OcrDemoStack";
import {
  SaasIntro,
  SAAS_INTRO_DURATION_SEC,
} from "./SaasIntro/SaasIntro";

const OCR_FPS = 30;

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id={COMP_NAME}
        component={Main}
        durationInFrames={DURATION_IN_FRAMES}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        defaultProps={defaultMyCompProps}
      />
      <Composition
        id="OcrDemo"
        component={OcrDemo}
        durationInFrames={Math.round(OCR_DEMO_DURATION_SEC * OCR_FPS)}
        fps={OCR_FPS}
        width={1280}
        height={720}
      />
      <Composition
        id="OcrDemoSplit"
        component={OcrDemoSplit}
        durationInFrames={Math.round(OCR_DEMO_SPLIT_DURATION_SEC * OCR_FPS)}
        fps={OCR_FPS}
        width={1280}
        height={720}
      />
      <Composition
        id="OcrDemoStack"
        component={OcrDemoStack}
        durationInFrames={Math.round(OCR_DEMO_STACK_DURATION_SEC * OCR_FPS)}
        fps={OCR_FPS}
        width={1280}
        height={720}
      />
      <Composition
        id="SaasIntro"
        component={SaasIntro}
        durationInFrames={Math.round(SAAS_INTRO_DURATION_SEC * OCR_FPS)}
        fps={OCR_FPS}
        width={1280}
        height={720}
      />
      <Composition
        id="NextLogo"
        component={NextLogo}
        durationInFrames={300}
        fps={30}
        width={140}
        height={140}
        defaultProps={{
          outProgress: 0,
        }}
      />
    </>
  );
};
