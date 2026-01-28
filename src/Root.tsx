import "./index.css";
import { Composition } from "remotion";
import { MyComposition } from "./Composition";
import { IntroVideo } from "./IntroVideo";

// Default sample scenes
const defaultScenes = [
  {
    text: "Welcome to Remotion",
    duration: 60,
    animation: "fadeIn",
    backgroundColor: "#4F46E5",
  },
  {
    text: "Powered by React",
    duration: 60,
    animation: "slideIn",
    backgroundColor: "#7C3AED",
  },
  {
    text: "And Claude Sonnet 4.5",
    duration: 60,
    animation: "zoomIn",
    backgroundColor: "#2563EB",
  },
  {
    text: "Create Amazing Videos!",
    duration: 60,
    animation: "bounce",
    backgroundColor: "#0891B2",
  },
];

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* Professional Intro Video for Engr Hammad Khurshid */}
      <Composition
        id="HammadIntro"
        component={IntroVideo}
        durationInFrames={330}
        fps={30}
        width={1920}
        height={1080}
      />

      {/* Original Sample Video */}
      <Composition
        id="MyVideo"
        component={MyComposition}
        durationInFrames={240}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{
          title: "My AI Generated Video",
          scenes: defaultScenes,
        }}
      />
    </>
  );
};
