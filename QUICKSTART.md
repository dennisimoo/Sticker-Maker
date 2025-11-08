# 🚀 Quick Start Guide

## Your Sticker Crop App is Ready!

The app is **already running** at: **http://localhost:4848** 🎉

## What's Built

✅ **Next.js 15** with Turbopack for blazing-fast development
✅ **Beautiful UI** matching your design with sticker board layout
✅ **AI Integration** using Google Gemini 2.5 Flash Image via OpenRouter
✅ **Background Removal** using rembg Python library
✅ **Docker Support** for easy deployment
✅ **TypeScript** for type safety
✅ **Tailwind CSS** for styling

## Features

- 📸 **Drag & Drop Upload** - Drop any image to convert it to a sticker
- 🎨 **AI Sticker Generation** - Gemini adds thick white outline around objects
- 🗑️ **Background Removal** - rembg removes background for transparent PNG
- 💾 **Download Stickers** - Save your stickers as PNG files
- 🎭 **Multiple Stickers** - Create and save multiple stickers in one session
- 🧹 **Clear Function** - Clear all stickers and start fresh

## How to Use

1. **Open the app**: Visit http://localhost:4848
2. **Upload an image**: Drag & drop or click to browse
3. **Wait for processing**: AI will add outline and remove background
4. **Download**: Hover over a sticker and click "Save Image"

## API Endpoint

The app uses OpenRouter to access Google's Gemini 2.5 Flash Image model with this prompt:

> "the main person/object of interest in this image into a PNG with a transparent background. Then add a THICK white outline around the entire figure (it should cover the figure in its entirety, including at the edges) to make it look like a sticker. Then make the rest of the background a solid black color (leave some negative space between the edges of the image itself and the edges of the sticker)"

## File Structure

```
crop sticker/
├── app/
│   ├── api/process/route.ts  # API endpoint for image processing
│   ├── globals.css           # Global styles
│   ├── layout.tsx           # Root layout
│   └── page.tsx            # Main UI component
├── scripts/
│   └── remove_bg.py        # Python script for background removal
├── .env                    # Environment variables (OpenRouter API key)
├── Dockerfile             # Docker configuration
├── package.json          # Node dependencies
└── tailwind.config.ts   # Tailwind configuration
```

## Commands

```bash
npm run dev      # Start development server (already running!)
npm run build    # Build for production
npm start        # Start production server
```

## Docker Deployment

```bash
docker build -t sticker-crop .
docker run -p 4848:4848 -e OPENROUTER_API_KEY=$OPENROUTER_API_KEY sticker-crop
```

## Tech Stack

- **Frontend**: Next.js 15, React 19, TypeScript, Tailwind CSS
- **AI**: Google Gemini 2.5 Flash Image (via OpenRouter)
- **Background Removal**: rembg (Python)
- **Build Tool**: Turbopack (Next.js 15 built-in)

## Environment Variables

Your `.env` file contains:
```
OPENROUTER_API_KEY=sk-or-v1-...
```

## Tips

- The first image upload might take a bit longer as rembg downloads the AI model
- Subsequent uploads will be faster as the model is cached
- Works best with images that have clear subjects (people, objects, characters)
- The app runs on port 4848 as requested

Enjoy creating stickers! 🎨✨
