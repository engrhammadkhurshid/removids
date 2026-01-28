# 🎬 Remotion + Claude Sonnet 4.5 Video Generator

<p align="center">
  <a href="https://github.com/remotion-dev/logo">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://github.com/remotion-dev/logo/raw/main/animated-logo-banner-dark.apng">
      <img alt="Animated Remotion Logo" src="https://github.com/remotion-dev/logo/raw/main/animated-logo-banner-light.gif">
    </picture>
  </a>
</p>

A powerful video generation setup combining Remotion (React-based video framework) with Claude Sonnet 4.5 AI for automated video script generation.

## 🚀 Features

- **AI-Powered Video Scripts**: Generate video content using Claude Sonnet 4.5
- **React-Based Video Creation**: Build videos with React components
- **Multiple Animations**: fadeIn, slideIn, zoomIn, bounce effects
- **TailwindCSS Support**: Easy styling with Tailwind
- **Live Preview**: Real-time video preview with Remotion Studio
- **Export to MP4**: Render high-quality video files

## 📋 Prerequisites

- Node.js 16 or higher
- Anthropic API key (Claude Sonnet 4.5)
- npm or yarn

## 🛠️ Setup

1. **Get your Anthropic API Key**
   - Visit https://console.anthropic.com/
   - Create an account or sign in
   - Generate an API key

2. **Configure Environment Variables**
   ```bash
   cp .env.example .env
   ```
   
   Then edit `.env` and add your API key:
   ```
   ANTHROPIC_API_KEY=your_api_key_here
   ```

3. **Install Dependencies** (already done)
   ```bash
   npm install
   ```

## 🎥 Usage

### Method 1: Preview with Default Scenes

Start the Remotion Studio to preview the default sample video:

```bash
npm run dev
```

This will open the Remotion Studio in your browser where you can:
- Preview your video in real-time
- Adjust props and settings
- Scrub through frames
- Export the video

### Method 2: Generate AI-Powered Video Scripts

Use Claude to generate custom video scripts:

```bash
node scripts/generate-video.js "Create a video about the benefits of exercise"
```

This will:
1. Call Claude Sonnet 4.5 with your prompt
2. Generate a complete video script with scenes
3. Save it to `generated-script.json`

Then update `src/Root.tsx` to use the generated scenes.

### Method 3: Use Claude Code (AI Agent)

Remotion has built-in skills for AI code agents. You can use Claude Code desktop app:

```bash
# In a separate terminal
claude
```

Then prompt Claude to create videos, for example:
- "Create a video about space exploration"
- "Make an animated intro video for a tech startup"
- "Generate a product showcase video"

## 🎬 Rendering Videos

Once you're happy with your video, render it to MP4:

```bash
# Render the video
npx remotion render MyVideo output.mp4

# Render with custom quality
npx remotion render MyVideo output.mp4 --quality 90

# Render specific frame range
npx remotion render MyVideo output.mp4 --frames=0-120
```

## 📁 Project Structure

```
my-video/
├── src/
│   ├── Composition.tsx      # Main video component with animations
│   ├── Root.tsx             # Remotion composition setup
│   ├── utils/
│   │   └── claude.ts        # Claude API integration
│   └── index.css            # Tailwind styles
├── scripts/
│   └── generate-video.js    # CLI tool for generating scripts
├── .env                     # Your API keys (create this)
├── .env.example             # Example environment file
└── package.json
```

## 🎨 Customization

### Adding New Scenes

Edit `src/Root.tsx` and modify the `defaultScenes` array:

```typescript
const defaultScenes = [
  {
    text: "Your text here",
    duration: 60,  // frames
    animation: "fadeIn",  // fadeIn | slideIn | zoomIn | bounce
    backgroundColor: "#4F46E5",  // hex color
  },
  // Add more scenes...
];
```

### Creating New Animations

Edit `src/Composition.tsx` and add your custom animation logic in the `AnimatedScene` component.

### Changing Video Settings

In `src/Root.tsx`, modify the `Composition` props:

```typescript
<Composition
  id="MyVideo"
  component={MyComposition}
  durationInFrames={240}  // Total frames
  fps={30}                // Frames per second
  width={1920}            // Resolution width
  height={1080}           // Resolution height
  defaultProps={{...}}
/>
```

## 🤖 Claude Integration

The project includes utilities for Claude Sonnet 4.5 integration:

### Generate Video Script
```typescript
import { generateVideoScript } from './src/utils/claude';

const script = await generateVideoScript(
  "Create a video about climate change"
);
```

### Generate Video Ideas
```typescript
import { generateVideoIdeas } from './src/utils/claude';

const ideas = await generateVideoIdeas("technology trends");
```

## 📚 Resources

- [Remotion Documentation](https://www.remotion.dev/docs/)
- [Remotion Templates](https://www.remotion.dev/templates)
- [Claude API Documentation](https://docs.anthropic.com/)
- [Remotion Discord](https://remotion.dev/discord)

## 🎓 Learn More

- **Remotion Fundamentals**: https://www.remotion.dev/docs/the-fundamentals
- **Animation with Remotion**: https://www.remotion.dev/docs/animating
- **Rendering Videos**: https://www.remotion.dev/docs/render

## 🐛 Troubleshooting

### API Key Issues
- Ensure your `.env` file exists and has the correct API key
- Restart your terminal after creating the `.env` file

### Video Not Rendering
- Check that all scenes have valid duration values
- Ensure total frames match scene durations

### Performance Issues
- Reduce video resolution for faster preview
- Use `--concurrency=1` flag when rendering on slower machines

## 📝 License

UNLICENSED - Private project

## 🙏 Acknowledgements

- [Remotion](https://remotion.dev) - Video framework
- [Anthropic](https://anthropic.com) - Claude AI
- [TailwindCSS](https://tailwindcss.com) - Styling

---

**Ready to create amazing videos!** 🎉

Start with: `npm run dev`

## License

Note that for some entities a company license is needed. [Read the terms here](https://github.com/remotion-dev/remotion/blob/main/LICENSE.md).
