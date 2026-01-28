import Anthropic from "@anthropic-ai/sdk";

// Initialize the Anthropic client
const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

export interface VideoScript {
  title: string;
  scenes: Scene[];
  duration: number;
  fps: number;
}

export interface Scene {
  text: string;
  duration: number;
  animation: string;
  backgroundColor: string;
}

/**
 * Generate a video script using Claude Sonnet 4.5
 */
export async function generateVideoScript(
  prompt: string
): Promise<VideoScript> {
  const message = await anthropic.messages.create({
    model: "claude-sonnet-4-20250514",
    max_tokens: 4096,
    messages: [
      {
        role: "user",
        content: `You are a video script generator for Remotion. Generate a video script based on this prompt: "${prompt}"

Return ONLY valid JSON in this exact format:
{
  "title": "Video Title",
  "duration": 150,
  "fps": 30,
  "scenes": [
    {
      "text": "Scene text to display",
      "duration": 30,
      "animation": "fadeIn|slideIn|zoomIn|bounce",
      "backgroundColor": "#hexcolor"
    }
  ]
}

Make it engaging and visually appealing. Each scene should be 30-60 frames.`,
      },
    ],
  });

  const content = message.content[0];
  if (content.type !== "text") {
    throw new Error("Unexpected response type from Claude");
  }

  // Extract JSON from the response
  const jsonMatch = content.text.match(/\{[\s\S]*\}/);
  if (!jsonMatch) {
    throw new Error("Failed to extract JSON from Claude response");
  }

  return JSON.parse(jsonMatch[0]);
}

/**
 * Generate creative ideas for video content
 */
export async function generateVideoIdeas(topic: string): Promise<string[]> {
  const message = await anthropic.messages.create({
    model: "claude-sonnet-4-20250514",
    max_tokens: 1024,
    messages: [
      {
        role: "user",
        content: `Generate 5 creative video ideas about: ${topic}. Return as a JSON array of strings.`,
      },
    ],
  });

  const content = message.content[0];
  if (content.type !== "text") {
    throw new Error("Unexpected response type from Claude");
  }

  const jsonMatch = content.text.match(/\[[\s\S]*\]/);
  if (!jsonMatch) {
    throw new Error("Failed to extract JSON from Claude response");
  }

  return JSON.parse(jsonMatch[0]);
}
