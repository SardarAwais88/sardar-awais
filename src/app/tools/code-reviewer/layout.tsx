import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'AI Code Reviewer & Security Analyzer | Sardar Tools AI',
  description:
    'Run instant automated code reviews, bug detection, security vulnerability checks, and performance optimizations with AI.',
  alternates: {
    canonical: 'https://sardarawais.com/tools/code-reviewer',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
