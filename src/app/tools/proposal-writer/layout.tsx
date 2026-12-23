import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Free AI Proposal Writer for Upwork & Fiverr | Sardar Tools AI',
  description:
    'Generate high-converting Upwork, Fiverr, and Kwork proposals in seconds. Free AI Proposal Writer by Sardar Awais — no sign-up required.',
  alternates: {
    canonical: 'https://sardarawais.com/tools/proposal-writer',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
