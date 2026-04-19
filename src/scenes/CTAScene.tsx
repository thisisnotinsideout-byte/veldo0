import { AbsoluteFill, Sequence } from "remotion";
import { AnimatedText } from "../components/AnimatedText";
import { VeldoWordmark } from "../components/VeldoWordmark";

export const CTAScene: React.FC = () => {
  return (
    <AbsoluteFill>
      <Sequence from={0} durationInFrames={30}>
        <AnimatedText text={"Follow to watch me build it."} size={88} />
      </Sequence>
      <Sequence from={30} durationInFrames={30}>
        <VeldoWordmark />
      </Sequence>
    </AbsoluteFill>
  );
};
