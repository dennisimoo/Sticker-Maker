import { NextRequest, NextResponse } from 'next/server';
import { spawn } from 'child_process';
import path from 'path';

const OPENROUTER_API_KEY = process.env.OPENROUTER_API_KEY;

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get('image') as File;

    if (!file) {
      return NextResponse.json({ error: 'No image provided' }, { status: 400 });
    }

    // Convert file to buffer
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    // Step 1: Process with Gemini 2.5 Flash Image (Nano Banana) to add white outline
    const geminiResult = await processWithGemini(buffer);

    if (!geminiResult) {
      console.error('Gemini processing failed');
      return NextResponse.json(
        { error: 'Failed to process image with AI. Please try again.' },
        { status: 500 }
      );
    }

    // Step 2: Remove background from Gemini's result
    const finalImage = await removeBackground(geminiResult);

    // Return final sticker
    return NextResponse.json({
      finalImage: finalImage.toString('base64'),
    });
  } catch (error) {
    console.error('Error processing image:', error);
    return NextResponse.json(
      { error: 'Failed to process image' },
      { status: 500 }
    );
  }
}

async function processWithGemini(imageBuffer: Buffer): Promise<Buffer | null> {
  try {
    const base64Image = imageBuffer.toString('base64');
    const mimeType = 'image/jpeg';

    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${OPENROUTER_API_KEY}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': process.env.YOUR_SITE_URL || 'http://localhost:4848',
        'X-Title': 'Sticker Crop App',
      },
      body: JSON.stringify({
        model: 'google/gemini-2.5-flash-image',
        messages: [
          {
            role: 'user',
            content: [
              {
                type: 'image_url',
                image_url: {
                  url: `data:${mimeType};base64,${base64Image}`,
                },
              },
              {
                type: 'text',
                text: 'Edit this image: Take the main person/object of interest in this image and add a THICK white outline around the entire figure (it should cover the figure in its entirety, including at the edges) to make it look like a sticker. Then make the rest of the background a solid black color (leave some negative space between the edges of the image itself and the edges of the sticker). Return the edited image.',
              },
            ],
          },
        ],
        modalities: ['image', 'text'],
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('OpenRouter API error:', errorText);
      return null;
    }

    const data = await response.json();
    console.log('Gemini response received');

    // For Gemini image generation, images are in message.images array
    if (data.choices?.[0]?.message?.images) {
      const images = data.choices[0].message.images;
      console.log('Found images array, length:', images.length);

      if (images.length > 0) {
        const imageUrl = images[0].image_url.url;
        console.log('Found Gemini generated image!');

        // It's a base64 data URL
        if (imageUrl.startsWith('data:image/')) {
          const base64Match = imageUrl.match(/^data:image\/[^;]+;base64,(.+)$/);
          if (base64Match) {
            console.log('Extracting base64 image');
            return Buffer.from(base64Match[1], 'base64');
          }
        } else if (imageUrl.startsWith('http')) {
          // It's a URL, fetch it
          console.log('Fetching image from URL');
          const imageResponse = await fetch(imageUrl);
          return Buffer.from(await imageResponse.arrayBuffer());
        }
      }
    }

    console.warn('Gemini did not return processed image');
    return null;
  } catch (error) {
    console.error('Error in Gemini processing:', error);
    return null;
  }
}

async function removeBackground(imageBuffer: Buffer): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    const pythonScript = path.join(process.cwd(), 'scripts', 'remove_bg.py');
    const python = spawn('python3', [pythonScript]);

    const chunks: Buffer[] = [];

    python.stdout.on('data', (data) => {
      chunks.push(data);
    });

    python.stderr.on('data', (data) => {
      console.error(`Python stderr: ${data}`);
    });

    python.on('close', (code) => {
      if (code !== 0) {
        reject(new Error(`Python process exited with code ${code}`));
      } else {
        resolve(Buffer.concat(chunks));
      }
    });

    // Write image buffer to python process stdin
    python.stdin.write(imageBuffer);
    python.stdin.end();
  });
}
