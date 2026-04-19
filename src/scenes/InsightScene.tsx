import { AbsoluteFill, Sequence } from "remotion";
import { AnimatedText } from "../components/AnimatedText";

export const InsightScene: React.FC = () => {
  return (
    <AbsoluteFill>
      <Sequence from={0} durationInFrames={75}>
        <AnimatedText text={"The problem isn't the AI."} />
      </Sequence>
      <Sequence from={75} durationInFrames={135}>
        <AnimatedText
          text={"It's that nobody mapped out what you actually need before you started prompting."}
          size={72}
        />
      </Sequence>
    </AbsoluteFill>
  );
};
