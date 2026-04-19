import { useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";
import { loadFont } from "@remotion/google-fonts/Outfit";

const { fontFamily } = loadFont();

type Props = {
  text: string;
  color?: string;
  weight?: number;
  size?: number;
  letterSpacing?: number;
  lineHeight?: number;
  maxWidth?: number;
};

export const AnimatedText: React.FC<Props> = ({
  text,
  color = "#ffffff",
  weight = 700,
  size = 96,
  letterSpacing = -2,
  lineHeight = 1.05,
  maxWidth = 900,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame,
    fps,
    config: { damping: 100, mass: 0.5, stiffness: 100 },
  });

  const translateY = interpolate(entrance, [0, 1], [40, 0]);
  const opacity = interpolate(entrance, [0, 1], [0, 1]);
  const scale = interpolate(entrance, [0, 1], [0.96, 1]);

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 80,
      }}
    >
      <div
        style={{
          fontFamily,
          fontWeight: weight,
          color,
          fontSize: size,
          letterSpacing,
          lineHeight,
          textAlign: "center",
          maxWidth,
          opacity,
          transform: `translateY(${translateY}px) scale(${scale})`,
          willChange: "transform, opacity",
        }}
      >
        {text}
      </div>
    </div>
  );
};
