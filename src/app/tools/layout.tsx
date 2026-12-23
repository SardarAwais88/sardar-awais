import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Sardar Tools AI | Free & Premium AI Developer Suite',
  description: 'Free & Premium AI Tools by Sardar Awais — AI Proposal Writer, Client Reply Generator, Email Writer, AI Humanizer, Project Estimator, and Code Reviewer.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
