import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
  Sequence,
} from "remotion";

// Animated AI/ML Background with particles
const AIBackground: React.FC<{ frame: number }> = ({ frame }) => {
  const particles = Array.from({ length: 30 }, (_, i) => {
    const offset = i * 13.7;
    const x = interpolate(
      (frame + offset) % 200,
      [0, 200],
      [Math.random() * 100, Math.random() * 100]
    );
    const y = interpolate(
      (frame + offset * 0.8) % 200,
      [0, 200],
      [Math.random() * 100, Math.random() * 100]
    );
    
    return { x, y, size: 2 + Math.random() * 4, opacity: 0.3 + Math.random() * 0.4 };
  });

  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #334155 100%)",
      }}
    >
      {/* Animated Grid */}
      <svg
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          opacity: 0.1,
        }}
      >
        <defs>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path
              d="M 40 0 L 0 0 0 40"
              fill="none"
              stroke="cyan"
              strokeWidth="0.5"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>

      {/* Particles */}
      {particles.map((particle, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: particle.size,
            height: particle.size,
            borderRadius: "50%",
            backgroundColor: i % 3 === 0 ? "#60a5fa" : i % 3 === 1 ? "#34d399" : "#a78bfa",
            opacity: particle.opacity,
            boxShadow: `0 0 ${particle.size * 3}px currentColor`,
          }}
        />
      ))}

      {/* Animated Lines */}
      <svg
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          opacity: 0.3,
        }}
      >
        <line
          x1="0"
          y1="0"
          x2={interpolate(frame, [0, 100], [0, 1920])}
          y2={interpolate(frame, [0, 100], [0, 1080])}
          stroke="#60a5fa"
          strokeWidth="1"
        />
        <line
          x1="1920"
          y1="0"
          x2={interpolate(frame, [0, 100], [1920, 0])}
          y2={interpolate(frame, [0, 100], [0, 1080])}
          stroke="#34d399"
          strokeWidth="1"
        />
      </svg>
    </AbsoluteFill>
  );
};

// 3D-styled Developer Avatar
const DeveloperAvatar: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  const scale = spring({
    frame,
    fps,
    config: {
      damping: 15,
      stiffness: 100,
    },
  });

  const rotation = interpolate(frame, [0, 120], [0, 360], {
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        transform: `scale(${scale}) rotateY(${rotation}deg)`,
        transformStyle: "preserve-3d",
        perspective: "1000px",
      }}
    >
      {/* Avatar Container with 3D effect */}
      <div
        style={{
          width: 300,
          height: 300,
          borderRadius: "50%",
          background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "0 20px 60px rgba(0, 0, 0, 0.5), inset 0 0 40px rgba(255, 255, 255, 0.1)",
          border: "4px solid rgba(255, 255, 255, 0.2)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Shine effect */}
        <div
          style={{
            position: "absolute",
            top: -100,
            left: -100,
            width: 200,
            height: 400,
            background: "linear-gradient(45deg, transparent, rgba(255,255,255,0.3), transparent)",
            transform: `translateX(${interpolate(frame, [30, 90], [-200, 500])}px)`,
          }}
        />
        
        {/* Developer Icon */}
        <div style={{ fontSize: 120, filter: "drop-shadow(0 10px 20px rgba(0,0,0,0.3))" }}>
          👨‍💻
        </div>

        {/* Orbiting elements */}
        {[0, 120, 240].map((offset, i) => {
          const angle = (frame * 3 + offset) * (Math.PI / 180);
          const radius = 180;
          return (
            <div
              key={i}
              style={{
                position: "absolute",
                left: `${50 + Math.cos(angle) * radius}px`,
                top: `${50 + Math.sin(angle) * radius}px`,
                width: 30,
                height: 30,
                borderRadius: "50%",
                backgroundColor: i === 0 ? "#60a5fa" : i === 1 ? "#34d399" : "#a78bfa",
                boxShadow: "0 0 20px currentColor",
              }}
            />
          );
        })}
      </div>
    </div>
  );
};

// Scene 1: Name Introduction
const NameScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const nameOpacity = interpolate(frame, [0, 20], [0, 1]);
  const nameScale = spring({
    frame: frame - 10,
    fps,
    config: {
      damping: 12,
      stiffness: 200,
    },
  });

  return (
    <AbsoluteFill>
      <AIBackground frame={frame} />
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
        }}
      >
        <div
          style={{
            opacity: nameOpacity,
            transform: `scale(${nameScale})`,
          }}
        >
          <h1
            className="text-8xl font-bold text-transparent bg-clip-text mb-4"
            style={{
              backgroundImage: "linear-gradient(to right, #60a5fa, #34d399, #a78bfa)",
              fontFamily: "system-ui, -apple-system, sans-serif",
              letterSpacing: "-0.02em",
              textShadow: "0 4px 20px rgba(96, 165, 250, 0.5)",
            }}
          >
            Engr Hammad Khurshid
          </h1>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// Scene 2: Avatar with Headline
const AvatarScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const avatarOpacity = interpolate(frame, [0, 20], [0, 1]);
  const textOpacity = interpolate(frame, [30, 50], [0, 1]);
  const textY = interpolate(frame, [30, 60], [50, 0], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <AIBackground frame={frame + 100} />
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          flexDirection: "column",
          gap: 60,
        }}
      >
        {/* Avatar */}
        <div style={{ opacity: avatarOpacity }}>
          <DeveloperAvatar frame={frame} fps={fps} />
        </div>

        {/* Headline */}
        <div
          style={{
            opacity: textOpacity,
            transform: `translateY(${textY}px)`,
            textAlign: "center",
            maxWidth: "80%",
          }}
        >
          <div
            className="text-5xl font-bold mb-6"
            style={{
              background: "linear-gradient(to right, #60a5fa, #34d399)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              fontFamily: "system-ui, -apple-system, sans-serif",
            }}
          >
            AI/ML Engineer
          </div>
          
          <div
            className="text-4xl font-medium"
            style={{
              color: "#94a3b8",
              fontFamily: "system-ui, -apple-system, sans-serif",
              lineHeight: 1.6,
            }}
          >
            Chatbots | Automations | MLOPS
          </div>
          
          <div
            className="text-3xl font-light mt-4"
            style={{
              color: "#64748b",
              fontFamily: "system-ui, -apple-system, sans-serif",
              fontStyle: "italic",
            }}
          >
            Building intelligent solutions for businesses
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// Scene 3: Tech Stack Showcase
const TechStackScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const technologies = [
    { name: "Machine Learning", icon: "🤖", color: "#60a5fa" },
    { name: "Deep Learning", icon: "🧠", color: "#34d399" },
    { name: "NLP", icon: "💬", color: "#a78bfa" },
    { name: "Computer Vision", icon: "👁️", color: "#f59e0b" },
    { name: "MLOps", icon: "⚙️", color: "#ec4899" },
    { name: "Python", icon: "🐍", color: "#3b82f6" },
  ];

  return (
    <AbsoluteFill>
      <AIBackground frame={frame + 200} />
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 40,
            maxWidth: 1200,
          }}
        >
          {technologies.map((tech, i) => {
            const delay = i * 5;
            const opacity = interpolate(frame, [delay, delay + 20], [0, 1], {
              extrapolateLeft: "clamp",
            });
            const scale = spring({
              frame: frame - delay,
              fps,
              config: {
                damping: 10,
                stiffness: 150,
              },
            });

            return (
              <div
                key={i}
                style={{
                  opacity,
                  transform: `scale(${scale})`,
                  backgroundColor: "rgba(30, 41, 59, 0.8)",
                  padding: 40,
                  borderRadius: 20,
                  border: `2px solid ${tech.color}`,
                  boxShadow: `0 10px 40px ${tech.color}40`,
                  textAlign: "center",
                  backdropFilter: "blur(10px)",
                }}
              >
                <div style={{ fontSize: 60, marginBottom: 15 }}>{tech.icon}</div>
                <div
                  style={{
                    fontSize: 28,
                    color: tech.color,
                    fontWeight: "bold",
                    fontFamily: "system-ui",
                  }}
                >
                  {tech.name}
                </div>
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// Main Intro Video Composition
export const IntroVideo: React.FC = () => {
  return (
    <AbsoluteFill>
      {/* Scene 1: Name (0-90 frames / 0-3 seconds) */}
      <Sequence from={0} durationInFrames={90}>
        <NameScene />
      </Sequence>

      {/* Scene 2: Avatar & Headline (90-240 frames / 3-8 seconds) */}
      <Sequence from={90} durationInFrames={150}>
        <AvatarScene />
      </Sequence>

      {/* Scene 3: Tech Stack (240-330 frames / 8-11 seconds) */}
      <Sequence from={240} durationInFrames={90}>
        <TechStackScene />
      </Sequence>
    </AbsoluteFill>
  );
};
