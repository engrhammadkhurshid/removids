/**
 * Example: How to use generated scripts in your video
 * 
 * After running: node scripts/generate-video.js "your prompt"
 * You'll get a generated-script.json file with scenes.
 * 
 * Here's how to use it:
 */

// 1. Import the generated script
import generatedScript from './generated-script.json' assert { type: 'json' };

// 2. In src/Root.tsx, replace defaultScenes with:
const scenesFromClaude = generatedScript.scenes;

// 3. Update the Composition:
/*
<Composition
  id="MyVideo"
  component={MyComposition}
  durationInFrames={generatedScript.duration}
  fps={generatedScript.fps}
  width={1920}
  height={1080}
  defaultProps={{
    title: generatedScript.title,
    scenes: scenesFromClaude,
  }}
/>
*/

// That's it! Your AI-generated video is ready to preview and render.
