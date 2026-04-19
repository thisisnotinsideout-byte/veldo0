import { AbsoluteFill, Sequence } from "remotion";
import { AnimatedText } from "../components/AnimatedText";

export const TeaseScene: React.FC = () => {
  return (
    <AbsoluteFill>
      <Sequence from={0} durationInFrames={105}>
        <AnimatedText
          text={"So I'm building a tool that talks through your project first —"}
          size={76}
        />
      </Sequence>
      <Sequence from={105} durationInFrames={105}>
        <AnimatedText
          text={"then gives you the exact prompts to get what you want the first time."}
          size={76}
          color="#ffffff"
        />
      </Sequence>
    </AbsoluteFill>
  );
};
