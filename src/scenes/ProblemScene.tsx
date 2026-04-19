import { AbsoluteFill, Sequence } from "remotion";
import { AnimatedText } from "../components/AnimatedText";

export const ProblemScene: React.FC = () => {
  return (
    <AbsoluteFill>
      <Sequence from={0} durationInFrames={36}>
        <AnimatedText text={"You keep reprompting."} />
      </Sequence>
      <Sequence from={36} durationInFrames={30}>
        <AnimatedText text={"Tweaking."} size={120} />
      </Sequence>
      <Sequence from={66} durationInFrames={36}>
        <AnimatedText text={"Starting new chats."} />
      </Sequence>
      <Sequence from={102} durationInFrames={78}>
        <AnimatedText
          text={"Three hours in and you're further from your vision than when you started."}
          size={72}
        />
      </Sequence>
    </AbsoluteFill>
  );
};
