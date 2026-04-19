import { AbsoluteFill, Sequence } from "remotion";
import { HookScene } from "./scenes/HookScene";
import { ProblemScene } from "./scenes/ProblemScene";
import { InsightScene } from "./scenes/InsightScene";
import { TeaseScene } from "./scenes/TeaseScene";
import { CTAScene } from "./scenes/CTAScene";

export const BG = "#0a0a0a";
export const PURPLE = "#7c3aed";
export const WHITE = "#ffffff";

export const Reel: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: BG }}>
      <Sequence from={0} durationInFrames={90} name="Hook">
        <HookScene />
      </Sequence>

      <Sequence from={90} durationInFrames={180} name="Problem">
        <ProblemScene />
      </Sequence>

      <Sequence from={270} durationInFrames={210} name="Insight">
        <InsightScene />
      </Sequence>

      <Sequence from={480} durationInFrames={210} name="Tease">
        <TeaseScene />
      </Sequence>

      <Sequence from={690} durationInFrames={60} name="CTA">
        <CTAScene />
      </Sequence>
    </AbsoluteFill>
  );
};
