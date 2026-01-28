# 🚀 Quick Start Guide

## ✅ Setup Complete!

Your Remotion + Claude Sonnet 4.5 video generator is now running!

**Remotion Studio**: http://localhost:3000

## 🎬 What You Can Do Now

### 1. Preview Your Video (Running Now!)
The Remotion Studio is already open at http://localhost:3000
- You'll see a sample 8-second video with 4 animated scenes
- Use the timeline to scrub through frames
- Adjust settings in real-time

### 2. Add Your Claude API Key (Required for AI Features)

Edit the `.env` file and add your Anthropic API key:

```bash
# Open .env file
code .env

# Add your key:
ANTHROPIC_API_KEY=sk-ant-api03-...your-key-here...
```

Get your API key from: https://console.anthropic.com/

### 3. Generate AI-Powered Videos

Once you've added your API key, you can generate videos with prompts:

```bash
node scripts/generate-video.js "Create a video about the future of AI"
```

This will:
- Generate a complete video script using Claude Sonnet 4.5
- Save it to `generated-script.json`
- Provide instructions to use the generated content

### 4. Customize Your Video

Edit the scenes in `src/Root.tsx`:

```typescript
const defaultScenes = [
  {
    text: "Your Custom Text",
    duration: 60,  // frames (60 frames = 2 seconds at 30fps)
    animation: "fadeIn",  // fadeIn | slideIn | zoomIn | bounce
    backgroundColor: "#4F46E5",  // any hex color
  },
];
```

Changes will hot-reload in the browser!

### 5. Render Your Video

When you're happy with your video:

```bash
npx remotion render MyVideo output.mp4
```

This will create a high-quality MP4 file.

## 📁 Key Files

- [src/Composition.tsx](src/Composition.tsx) - Video component with animations
- [src/Root.tsx](src/Root.tsx) - Configure scenes and video settings
- [src/utils/claude.ts](src/utils/claude.ts) - Claude API integration
- [scripts/generate-video.js](scripts/generate-video.js) - CLI tool for AI generation

## 🎨 Available Animations

- **fadeIn** - Smooth fade in effect
- **slideIn** - Slide up from bottom
- **zoomIn** - Zoom in effect
- **bounce** - Spring bounce effect

## 💡 Pro Tips

1. **Hot Reload**: Changes to your code will automatically update in the preview
2. **Timeline**: Use the timeline in Remotion Studio to scrub through your video
3. **Props Panel**: Edit props directly in the studio without touching code
4. **Render Quality**: Add `--quality=90` to render commands for higher quality

## 🆘 Need Help?

- Check [README.md](README.md) for full documentation
- Visit [Remotion Docs](https://www.remotion.dev/docs/)
- Join [Remotion Discord](https://remotion.dev/discord)

## 🎉 Next Steps

1. Open http://localhost:3000 to see your video
2. Add your Claude API key to `.env`
3. Try generating a video with AI
4. Customize the animations and scenes
5. Render your final video!

---

**Happy video creating!** 🎬
