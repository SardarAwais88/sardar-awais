import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'AI Humanizer & Plagiarism Risk Checker | Sardar Tools AI',
  description:
    'Detect AI-generated content, check originality, and rewrite text to sound natural and human-written with Sardar Tools AI.',
  alternates: {
    canonical: 'https://sardarawais.com/tools/humanizer',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
