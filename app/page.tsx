'use client';

import { useState, useRef } from 'react';

export default function Home() {
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [processedImages, setProcessedImages] = useState<string[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const [processingTime, setProcessingTime] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleFile = async (file: File) => {
    if (!file.type.startsWith('image/')) {
      alert('Please upload an image file');
      return;
    }

    // Check file size (5MB limit)
    const maxSize = 5 * 1024 * 1024; // 5MB in bytes
    if (file.size > maxSize) {
      alert('Image too large! Please upload an image smaller than 5MB.');
      return;
    }

    // Show preview
    const reader = new FileReader();
    reader.onload = (e) => {
      setUploadedImage(e.target?.result as string);
    };
    reader.readAsDataURL(file);

    // Process image
    setIsProcessing(true);
    setProcessingTime(0);

    // Start timer
    timerRef.current = setInterval(() => {
      setProcessingTime(prev => prev + 1);
    }, 1000);

    try {
      const formData = new FormData();
      formData.append('image', file);

      const response = await fetch('/api/process', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error('Failed to process image');
      }

      const data = await response.json();

      // Only show the final sticker
      const finalUrl = `data:image/png;base64,${data.finalImage}`;
      setProcessedImages([finalUrl]);
    } catch (error) {
      console.error('Error processing image:', error);
      alert('Failed to process image. Please try again.');
    } finally {
      // Clear timer
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
      setIsProcessing(false);
    }
  };

  const handleClear = () => {
    processedImages.forEach((url) => URL.revokeObjectURL(url));
    setProcessedImages([]);
    setUploadedImage(null);
  };

  const handleDownload = (imageUrl: string, index: number) => {
    const link = document.createElement('a');
    link.href = imageUrl;
    link.download = `sticker-${index + 1}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen relative overflow-hidden bg-black">
      {/* Background image */}
      <div
        className="fixed inset-0 bg-cover bg-center bg-no-repeat opacity-80"
        style={{ backgroundImage: 'url(/background.png)' }}
      />

      {/* Main content */}
      <div className="relative z-10 min-h-screen flex flex-col">
        {/* Upload/Display area - centered */}
        <div className="flex-1 flex items-center justify-center px-4">
          <div className="w-full max-w-3xl">
            {processedImages.length > 0 ? (
              // Show final sticker
              <div className="text-center">
                <div
                  className="border-4 border-dashed rounded-3xl p-20 border-gray-700 bg-black bg-opacity-60 min-h-[500px] flex items-center justify-center cursor-pointer"
                  onClick={() => {
                    setProcessedImages([]);
                    setUploadedImage(null);
                    fileInputRef.current?.click();
                  }}
                >
                  <img
                    src={processedImages[0]}
                    alt="Sticker"
                    className="max-h-96 w-auto mx-auto"
                  />
                </div>

                {/* Buttons below image */}
                <div className="mt-6 flex justify-center gap-4">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleClear();
                    }}
                    className="px-6 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-700 transition border border-gray-700"
                  >
                    Clear
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDownload(processedImages[0], 0);
                    }}
                    className="px-6 py-2 bg-white text-black rounded-lg hover:bg-gray-100 transition font-semibold"
                  >
                    Save Image
                  </button>
                </div>
              </div>
            ) : (
              // Show upload area
              <div
                className={`border-4 border-dashed rounded-3xl p-20 text-center transition-all cursor-pointer min-h-[500px] flex items-center justify-center ${
                  dragActive
                    ? 'border-blue-500 bg-blue-500 bg-opacity-10'
                    : 'border-gray-700 bg-black bg-opacity-60'
                }`}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleChange}
                  className="hidden"
                />

                {uploadedImage && isProcessing ? (
                  <div className="space-y-6 w-full">
                    <img
                      src={uploadedImage}
                      alt="Uploaded"
                      className="max-h-96 w-auto mx-auto rounded-lg"
                    />
                    <div className="flex items-center justify-center gap-3">
                      <div className="animate-spin rounded-full h-8 w-8 border-4 border-white border-t-transparent"></div>
                      <p className="text-white text-base">
                        Processing... {Math.max(0, 15 - processingTime)}s remaining
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-6">
                    <div className="text-white">
                      <p className="text-2xl mb-3">
                        Drop your image here or click to browse
                      </p>
                      <p className="text-base text-gray-400">
                        We'll turn it into a perfect sticker!
                      </p>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
