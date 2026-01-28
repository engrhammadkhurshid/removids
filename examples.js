// Example: Using Claude to generate a video programmatically

import { generateVideoScript } from "./src/utils/claude.js";

async function example() {
  // Make sure you have ANTHROPIC_API_KEY in your .env file
  
  const prompts = [
    "Create an inspiring video about learning to code",
    "Make a video about the benefits of meditation",
    "Generate a product launch video for a new AI tool",
    "Create a motivational video about achieving goals",
  ];

  console.log("🎬 Claude Video Generation Examples\n");
  console.log("Choose a prompt or create your own:\n");
  
  prompts.forEach((prompt, i) => {
    console.log(`${i + 1}. ${prompt}`);
  });
  
  console.log("\n💡 Usage:");
  console.log('   node scripts/generate-video.js "Your custom prompt here"');
  console.log("\n📝 Or modify the default scenes in src/Root.tsx\n");
}

example();
