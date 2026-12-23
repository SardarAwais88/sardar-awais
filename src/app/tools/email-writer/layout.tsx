import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Free AI Email Writer for Freelancers & Agencies | Sardar Tools AI',
  description:
    'Write professional client outreach emails, follow-ups, and project status updates in seconds with our free AI Email Writer.',
  alternates: {
    canonical: 'https://sardarawais.com/tools/email-writer',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
