import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'AI Software Project Cost & Timeline Estimator | Sardar Tools AI',
  description:
    'Get instant AI-powered software project cost breakdowns, sprint timelines, and tech stack recommendations for web, mobile, and AI apps.',
  alternates: {
    canonical: 'https://sardarawais.com/tools/estimator',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
