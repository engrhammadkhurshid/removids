#!/usr/bin/env node

/**
 * Generate a video script using Claude Sonnet 4.5
 * Usage: node scripts/generate-video.js "Your video prompt here"
 */

import "dotenv/config";
import { generateVideoScript } from "../src/utils/claude.js";
import { writeFileSync } from "fs";
import { join } from "path";

const prompt = process.argv[2];

if (!prompt) {
  console.error("Please provide a prompt for the video");
  console.error('Usage: node scripts/generate-video.js "Your video prompt"');
  process.exit(1);
}

if (!process.env.ANTHROPIC_API_KEY) {
  console.error("Error: ANTHROPIC_API_KEY is not set in .env file");
  console.error("Please create a .env file with your API key");
  process.exit(1);
}

console.log("🎬 Generating video script with Claude Sonnet 4.5...");
console.log(`📝 Prompt: ${prompt}\n`);

try {
  const script = await generateVideoScript(prompt);
  
  console.log("✅ Video script generated successfully!\n");
  console.log("📊 Script Details:");
  console.log(`   Title: ${script.title}`);
  console.log(`   Duration: ${script.duration} frames (${(script.duration / script.fps).toFixed(2)} seconds)`);
  console.log(`   FPS: ${script.fps}`);
  console.log(`   Scenes: ${script.scenes.length}\n`);

  // Save the script
  const outputPath = join(process.cwd(), "generated-script.json");
  writeFileSync(outputPath, JSON.stringify(script, null, 2));
  
  console.log(`💾 Script saved to: generated-script.json`);
  console.log("\n🎥 Next steps:");
  console.log("   1. Review the generated script in generated-script.json");
  console.log("   2. Update src/Root.tsx to use the generated scenes");
  console.log("   3. Run 'npm run dev' to preview your video");
  console.log("   4. Run 'npx remotion render MyVideo output.mp4' to render\n");

} catch (error) {
  console.error("❌ Error generating video script:", error.message);
  process.exit(1);
}
