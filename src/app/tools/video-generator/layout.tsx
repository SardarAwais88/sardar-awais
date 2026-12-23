import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'AI Video Generator (Text & Image to Video) | Sardar Tools AI',
  description:
    'Generate high-quality short and long AI videos from text prompts or images using Wan 2.6 and Hailuo 2.3 models.',
  alternates: {
    canonical: 'https://sardarawais.com/tools/video-generator',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
