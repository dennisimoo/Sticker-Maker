# 🎨 Sticker Crop - AI Sticker Maker

Turn any image into a perfect sticker using AI! This app uses Google's Gemini 2.5 Flash Image model to add sticker outlines and rembg to remove backgrounds.

## Features

- 📸 Drag & drop or click to upload images
- 🤖 AI-powered sticker outline generation (Gemini 2.5 Flash Image)
- 🎯 Automatic background removal (rembg)
- 💾 Download your stickers as PNG files
- 🎨 Beautiful sticker board UI

## Prerequisites

- Node.js 20 or later
- Python 3.10+ (for rembg)
- OpenRouter API key

## Setup

1. **Install Python dependencies:**
   ```bash
   pip install rembg[cpu] pillow
   ```

2. **Install Node.js dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**

   Create a `.env` file with your OpenRouter API key:
   ```
   OPENROUTER_API_KEY=your_api_key_here
   ```

## Development

Run the development server with Turbopack:

```bash
npm run dev
```

Open [http://localhost:4848](http://localhost:4848) in your browser.

## Docker Deployment

Build and run with Docker:

```bash
docker build -t sticker-crop .
docker run -p 4848:4848 -e OPENROUTER_API_KEY=your_api_key_here sticker-crop
```

## How It Works

1. **Upload**: User uploads an image via drag-and-drop or file picker
2. **AI Processing**: Image is sent to Gemini 2.5 Flash Image via OpenRouter with prompt to create sticker outline
3. **Background Removal**: Processed image goes through rembg Python library to remove background
4. **Download**: User can download the final sticker as a transparent PNG

## Tech Stack

- **Frontend**: Next.js 15 with React 19, TypeScript, Tailwind CSS
- **AI Model**: Google Gemini 2.5 Flash Image (via OpenRouter)
- **Background Removal**: rembg Python library
- **Deployment**: Docker-ready with multi-stage build

## API Routes

- `POST /api/process` - Process uploaded image and return sticker PNG

## License

MIT
