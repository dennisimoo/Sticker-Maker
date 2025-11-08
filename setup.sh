#!/bin/bash

echo "🎨 Setting up Sticker Crop App..."

# Check Python
if ! command -v python3 &> /dev/null; then
    echo "❌ Python 3 is not installed. Please install Python 3.10 or later."
    exit 1
fi

echo "✅ Python 3 found: $(python3 --version)"

# Install Python dependencies
echo "📦 Installing Python dependencies..."
pip3 install rembg[cpu] pillow

# Install Node dependencies
echo "📦 Installing Node.js dependencies..."
npm install

# Check .env file
if [ ! -f .env ]; then
    echo "⚠️  .env file not found. Creating template..."
    echo "OPENROUTER_API_KEY=your_api_key_here" > .env
    echo "Please edit .env and add your OpenRouter API key"
else
    echo "✅ .env file found"
fi

echo ""
echo "✨ Setup complete! Run 'npm run dev' to start the development server."
echo "🚀 The app will be available at http://localhost:4848"
