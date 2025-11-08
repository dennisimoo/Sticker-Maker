import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Sticker Crop - AI Sticker Maker',
  description: 'Turn any image into a perfect sticker with AI',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
