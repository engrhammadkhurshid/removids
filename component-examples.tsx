/**
 * Additional Video Component Examples
 * Copy any of these into src/Composition.tsx or create new components
 */

import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";

// Example 1: Simple Text with Gradient Background
export const GradientText = () => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 30], [0, 1]);

  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <h1
        style={{
          fontSize: 100,
          color: "white",
          opacity,
          fontFamily: "Arial, sans-serif",
        }}
      >
        Hello Remotion!
      </h1>
    </AbsoluteFill>
  );
};

// Example 2: Rotating Element
export const RotatingSquare = () => {
  const frame = useCurrentFrame();
  const rotation = interpolate(frame, [0, 100], [0, 360]);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#000",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          width: 200,
          height: 200,
          backgroundColor: "#ff6b6b",
          transform: `rotate(${rotation}deg)`,
        }}
      />
    </AbsoluteFill>
  );
};

// Example 3: Multiple Elements
export const CountdownTimer = () => {
  const frame = useCurrentFrame();
  const countdown = Math.max(10 - Math.floor(frame / 30), 0);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#1a1a1a",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "system-ui",
      }}
    >
      <div style={{ textAlign: "center" }}>
        <h1 style={{ fontSize: 120, color: "#4ade80", margin: 0 }}>
          {countdown}
        </h1>
        <p style={{ fontSize: 40, color: "#888", marginTop: 20 }}>
          seconds remaining
        </p>
      </div>
    </AbsoluteFill>
  );
};

// Example 4: Text Animation with Scale
export const ScalingText = () => {
  const frame = useCurrentFrame();
  const scale = interpolate(frame, [0, 30, 60], [0.5, 1.2, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#0f172a",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <h1
        style={{
          fontSize: 80,
          color: "#60a5fa",
          transform: `scale(${scale})`,
          fontFamily: "Arial, sans-serif",
        }}
      >
        AMAZING!
      </h1>
    </AbsoluteFill>
  );
};

// Example 5: Sliding Text from Side
export const SlidingText = () => {
  const frame = useCurrentFrame();
  const translateX = interpolate(frame, [0, 40], [-1000, 0], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#7c3aed",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <h1
        style={{
          fontSize: 70,
          color: "white",
          transform: `translateX(${translateX}px)`,
          fontFamily: "system-ui",
          fontWeight: "bold",
        }}
      >
        Sliding from Left!
      </h1>
    </AbsoluteFill>
  );
};

/*
To use these examples:

1. Import in src/Root.tsx:
   import { GradientText } from './Composition';

2. Add a new Composition:
   <Composition
     id="GradientExample"
     component={GradientText}
     durationInFrames={90}
     fps={30}
     width={1920}
     height={1080}
   />

3. View in Remotion Studio at http://localhost:3000
*/
