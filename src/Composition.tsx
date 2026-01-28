import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

export interface Scene {
  text: string;
  duration: number;
  animation: string;
  backgroundColor: string;
}

export interface MyCompositionProps {
  title: string;
  scenes: Scene[];
}

const AnimatedScene: React.FC<{
  scene: Scene;
  frame: number;
}> = ({ scene, frame }) => {
  const { fps } = useVideoConfig();
  const progress = Math.min(frame / scene.duration, 1);

  let scale = 1;
  let opacity = 1;
  let translateY = 0;

  switch (scene.animation) {
    case "fadeIn":
      opacity = interpolate(progress, [0, 0.5], [0, 1]);
      break;
    case "slideIn":
      translateY = interpolate(progress, [0, 0.5], [50, 0]);
      opacity = interpolate(progress, [0, 0.3], [0, 1]);
      break;
    case "zoomIn":
      scale = interpolate(progress, [0, 0.5], [0.8, 1]);
      opacity = interpolate(progress, [0, 0.3], [0, 1]);
      break;
    case "bounce":
      scale = spring({
        frame: frame,
        fps,
        config: {
          damping: 12,
          stiffness: 200,
          mass: 0.5,
        },
      });
      break;
  }

  return (
    <AbsoluteFill
      style={{
        backgroundColor: scene.backgroundColor,
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "system-ui",
      }}
    >
      <div
        style={{
          transform: `scale(${scale}) translateY(${translateY}px)`,
          opacity,
          transition: "all 0.3s ease-out",
        }}
        className="px-20 text-center"
      >
        <h1 className="text-7xl font-bold text-white drop-shadow-2xl">
          {scene.text}
        </h1>
      </div>
    </AbsoluteFill>
  );
};

export const MyComposition: React.FC<MyCompositionProps> = ({
  title,
  scenes,
}) => {
  const frame = useCurrentFrame();

  // Calculate which scene to show
  let currentSceneIndex = 0;
  let frameInCurrentScene = frame;
  let accumulatedFrames = 0;

  for (let i = 0; i < scenes.length; i++) {
    if (frame < accumulatedFrames + scenes[i].duration) {
      currentSceneIndex = i;
      frameInCurrentScene = frame - accumulatedFrames;
      break;
    }
    accumulatedFrames += scenes[i].duration;
  }

  const currentScene = scenes[currentSceneIndex] || scenes[0];

  return (
    <AnimatedScene scene={currentScene} frame={frameInCurrentScene} />
  );
};
