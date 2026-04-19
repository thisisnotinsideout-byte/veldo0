import { AbsoluteFill, Sequence } from "remotion";
import { AnimatedText } from "../components/AnimatedText";

export const HookScene: React.FC = () => {
  return (
    <AbsoluteFill>
      <Sequence from={0} durationInFrames={45}>
        <AnimatedText text={"You're building with AI."} />
      </Sequence>
      <Sequence from={45} durationInFrames={45}>
        <AnimatedText text={"It works — until you don't get what you want."} size={84} />
      </Sequence>
    </AbsoluteFill>
  );
};
