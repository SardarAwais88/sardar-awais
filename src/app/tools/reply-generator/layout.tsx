import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Free AI Client Reply Generator | Close More Freelance Deals',
  description:
    'Paste any client message and generate a persuasive, professional reply that handles objections and wins contracts. Free AI tool by Sardar Awais.',
  alternates: {
    canonical: 'https://sardarawais.com/tools/reply-generator',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
