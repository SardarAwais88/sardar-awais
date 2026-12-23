import type { Metadata } from 'next';
import Link from 'next/link';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Sardar Tools AI & AI Toolkit | Free & Premium AI Developer Suite',
  description:
    'Explore the Sardar Tools AI toolkit by Sardar Awais. Free AI Proposal Writer, Client Reply Generator, Email Writer, AI Humanizer, Project Estimator, and Code Reviewer.',
  alternates: {
    canonical: 'https://sardarawais.com/tools',
  },
  openGraph: {
    title: 'Sardar Tools AI & AI Toolkit | Free & Premium AI Developer Suite',
    description:
      'Use free AI tools built by Sardar Awais: Upwork/Fiverr Proposal Writer, Client Reply Generator, Email Writer, plus premium AI Humanizer, Estimator, and Code Reviewer.',
    url: 'https://sardarawais.com/tools',
    type: 'website',
  },
  keywords: [
    'sardar tools ai',
    'sardar tools',
    'sardar tool kit',
    'sardar ai prompt',
    'sardar ai',
    'sarda ai tools',
    'AI tools for freelancers',
    'AI proposal writer free',
    'AI reply generator',
    'AI project estimator',
    'AI code reviewer',
    'AI email writer',
    'AI video generator',
    'Upwork proposal AI',
    'Fiverr proposal generator',
  ],
};

const tools = [
  // ── FREE TOOLS ──────────────────────────────────────────
  {
    id: 'proposal-writer',
    title: 'AI Proposal Writer',
    description:
      'Generate winning Upwork & Fiverr proposals instantly. Paste a job description and get a tailored, client-focused cover letter in seconds.',
    icon: '✍️',
    href: '/tools/proposal-writer',
    color: '#00f5d4',
    tier: 'free',
    badge: '🆓 Free',
    badgeColor: '#00f5d4',
  },
  {
    id: 'reply-generator',
    title: 'Client Reply Generator',
    description:
      "Paste the client's message to generate a persuasive, professional reply that handles objections and closes deals.",
    icon: '💬',
    href: '/tools/reply-generator',
    color: '#7b61ff',
    tier: 'free',
    badge: '🆓 Free',
    badgeColor: '#00f5d4',
  },
  {
    id: 'email-writer',
    title: 'AI Email Writer',
    description:
      'Generate professional client emails, follow-ups, and project updates with AI assistance. Never write a cold email from scratch again.',
    icon: '📧',
    href: '/tools/email-writer',
    color: '#ff9f43',
    tier: 'free',
    badge: '🆓 Free',
    badgeColor: '#00f5d4',
  },

  // ── PREMIUM TOOLS ──────────────────────────────────────────
  {
    id: 'video-generator',
    title: 'AI Video Generator',
    description:
      'Create high-quality short and long videos from text or images using the best open-source models like Wan 2.6 and Hailuo 2.3.',
    icon: '🎬',
    href: '/tools/video-generator',
    color: '#ff4d4d',
    tier: 'premium',
    badge: '⭐ Premium',
    badgeColor: '#ffd700',
  },
  {
    id: 'humanizer',
    title: 'AI Humanizer & Plagiarism Checker',
    description:
      'Detect AI-generated text, check plagiarism risk, and rewrite content to sound 100% human — undetectable by any AI detector.',
    icon: '🛡️',
    href: '/tools/humanizer',
    color: '#ff6b6b',
    tier: 'premium',
    badge: '⭐ Premium',
    badgeColor: '#ffd700',
  },
  {
    id: 'estimator',
    title: 'AI Project Estimator',
    description:
      'AI-powered project cost and timeline estimation. Get a detailed proposal-ready breakdown based on your requirements in seconds.',
    icon: '📊',
    href: '/tools/estimator',
    color: '#ffd700',
    tier: 'premium',
    badge: '⭐ Premium',
    badgeColor: '#ffd700',
  },
  {
    id: 'code-reviewer',
    title: 'AI Code Reviewer',
    description:
      'Automated code review, bug detection, security analysis, and optimization suggestions powered by advanced AI models.',
    icon: '🔍',
    href: '/tools/code-reviewer',
    color: '#00d2d3',
    tier: 'premium',
    badge: '⭐ Premium',
    badgeColor: '#ffd700',
  },
];

const faqs = [
  {
    q: 'Are the Sardar Tools AI free tools really free to use?',
    a: 'Yes! The AI Proposal Writer, Client Reply Generator, and AI Email Writer are 100% free with no credit card or account sign-up required.',
  },
  {
    q: 'Who are these AI tools built for?',
    a: 'They are built by Sardar Awais specifically for freelancers (Upwork, Fiverr, Kwork), software agencies, developers, and founders who want to write winning proposals, reply faster to leads, and estimate software projects accurately.',
  },
  {
    q: 'How do I unlock the Premium AI Tools?',
    a: 'Click "Get Access" on any premium tool or reach out via the Contact page to request an access key for the AI Humanizer, Project Estimator, Code Reviewer, and AI Video Generator.',
  },
  {
    q: 'Can Sardar Awais build a custom AI tool or SaaS for my business?',
    a: 'Yes. Every tool on this page demonstrates real production AI engineering. You can hire Sardar Awais to build custom AI agents, RAG chatbots, Vapi voice bots, or private SaaS tools for your team.',
  },
];

const freeTools = tools.filter((t) => t.tier === 'free');
const premiumTools = tools.filter((t) => t.tier === 'premium');

const toolsJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: 'https://sardarawais.com',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Sardar Tools AI',
          item: 'https://sardarawais.com/tools',
        },
      ],
    },
    {
      '@type': 'ItemList',
      name: 'Sardar Tools AI Suite',
      description: 'Free and premium AI productivity tools for freelancers, agencies, and developers.',
      itemListElement: tools.map((tool, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        item: {
          '@type': 'SoftwareApplication',
          name: tool.title,
          description: tool.description,
          url: `https://sardarawais.com${tool.href}`,
          applicationCategory: 'BusinessApplication',
          operatingSystem: 'Web',
          offers: {
            '@type': 'Offer',
            price: tool.tier === 'free' ? '0' : '19',
            priceCurrency: 'USD',
          },
        },
      })),
    },
    {
      '@type': 'FAQPage',
      mainEntity: faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.a,
        },
      })),
    },
  ],
};

export default function ToolsPage() {
  return (
    <div className="page-content">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(toolsJsonLd) }}
      />
      <section className={`section ${styles.toolsSection}`}>
        <div className="container">
          {/* Header */}
          <div className="section-header">
            <span className="section-label">// Sardar Awais Tools</span>
            <h1 className="section-title">
              Sardar Tools <span className="gradient-text">AI Suite</span>
            </h1>
            <p className="section-subtitle">
              Built by <strong>Sardar Awais</strong> — practical AI tools that save
              hours of work every day. Free tools available instantly with zero sign-up. Premium tools unlock
              advanced AI features.
            </p>
          </div>

          {/* Stats bar */}
          <div className={styles.statsBar}>
            {[
              { n: '7+', label: 'AI Tools' },
              { n: '3', label: 'Free Forever' },
              { n: '4', label: 'Premium Features' },
              { n: '50+', label: 'Happy Users' },
            ].map((s) => (
              <div key={s.label} className={styles.stat}>
                <span className={styles.statN}>{s.n}</span>
                <span className={styles.statLabel}>{s.label}</span>
              </div>
            ))}
          </div>

          {/* ── Free Tools ── */}
          <div className={styles.tierSection}>
            <div className={styles.tierHeader}>
              <span className={styles.tierBadge} style={{ background: 'rgba(0,245,212,0.12)', color: '#00f5d4', borderColor: 'rgba(0,245,212,0.3)' }}>
                🆓 Free Tools
              </span>
              <h2 className={styles.tierTitle}>Start for Free — No Credit Card Required</h2>
              <p className={styles.tierDesc}>
                These tools are completely free to use. No sign-up, no limits. Built to help
                freelancers and agencies win more clients.
              </p>
            </div>

            <div className={styles.toolsGrid}>
              {freeTools.map((tool) => (
                <Link
                  key={tool.id}
                  href={tool.href}
                  className={`${styles.toolCard} ${styles.freeCard}`}
                  style={{ borderColor: `${tool.color}25` }}
                >
                  <div className={styles.cardGlow} style={{ background: `radial-gradient(circle at 50% 0%, ${tool.color}12, transparent 70%)` }} />
                  <div className={styles.toolHeader}>
                    <span className={styles.toolIcon} style={{ background: `${tool.color}15`, color: tool.color }}>
                      {tool.icon}
                    </span>
                    <span className={styles.toolBadge} style={{ background: 'rgba(0,245,212,0.1)', color: '#00f5d4', borderColor: 'rgba(0,245,212,0.25)' }}>
                      {tool.badge}
                    </span>
                  </div>
                  <h3 className={styles.toolTitle}>{tool.title}</h3>
                  <p className={styles.toolDesc}>{tool.description}</p>
                  <span className={styles.toolCta} style={{ color: tool.color }}>
                    Use Free Tool <span>→</span>
                  </span>
                </Link>
              ))}
            </div>
          </div>

          {/* ── Premium Tools ── */}
          <div className={styles.tierSection}>
            <div className={styles.tierHeader}>
              <span className={styles.tierBadge} style={{ background: 'rgba(255,215,0,0.1)', color: '#ffd700', borderColor: 'rgba(255,215,0,0.3)' }}>
                ⭐ Premium Tools
              </span>
              <h2 className={styles.tierTitle}>Premium — Advanced AI, Unlimited Access</h2>
              <p className={styles.tierDesc}>
                Premium tools give you access to advanced AI models, video generation, plagiarism
                detection, and more. <strong>Contact Awais</strong> to get access.
              </p>
            </div>

            <div className={styles.toolsGrid}>
              {premiumTools.map((tool) => (
                <div
                  key={tool.id}
                  className={`${styles.toolCard} ${styles.premiumCard}`}
                  style={{ borderColor: `${tool.color}25` }}
                >
                  <div className={styles.cardGlow} style={{ background: `radial-gradient(circle at 50% 0%, ${tool.color}10, transparent 70%)` }} />
                  <div className={styles.premiumLock}>
                    <span className={styles.lockIcon}>🔒</span>
                    <span>Premium Access Required</span>
                  </div>
                  <div className={styles.toolHeader}>
                    <span className={styles.toolIcon} style={{ background: `${tool.color}15`, color: tool.color }}>
                      {tool.icon}
                    </span>
                    <span className={styles.toolBadge} style={{ background: 'rgba(255,215,0,0.1)', color: '#ffd700', borderColor: 'rgba(255,215,0,0.3)' }}>
                      {tool.badge}
                    </span>
                  </div>
                  <h3 className={styles.toolTitle}>{tool.title}</h3>
                  <p className={styles.toolDesc}>{tool.description}</p>
                  <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', position: 'relative', zIndex: 1 }}>
                    <Link href={tool.href} className={styles.premiumCta}>
                      Open Tool <span>→</span>
                    </Link>
                    <Link href="/contact" style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', textDecoration: 'underline' }}>
                      Request Key
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ── FAQ Section for SEO & User Clarity ── */}
          <div className={styles.tierSection} style={{ marginTop: '4rem' }}>
            <div className={styles.tierHeader}>
              <span className={styles.tierBadge} style={{ background: 'rgba(123,97,255,0.12)', color: '#7b61ff', borderColor: 'rgba(123,97,255,0.3)' }}>
                ❓ FAQ
              </span>
              <h2 className={styles.tierTitle}>Frequently Asked Questions</h2>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.25rem' }}>
              {faqs.map((faq) => (
                <div
                  key={faq.q}
                  style={{
                    background: 'var(--bg-card)',
                    border: '1px solid var(--glass-border)',
                    borderRadius: 'var(--radius-lg)',
                    padding: '1.5rem',
                  }}
                >
                  <h3 style={{ fontSize: '1.02rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '0.6rem' }}>
                    {faq.q}
                  </h3>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.65, margin: 0 }}>
                    {faq.a}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* CTA Banner */}
          <div className={styles.ctaBanner}>
            <div className={styles.ctaContent}>
              <h2 className={styles.ctaTitle}>
                Need a <span className="holographic">Custom AI Tool</span>?
              </h2>
              <p className={styles.ctaDesc}>
                Sardar Awais builds custom AI solutions tailored to your
                business. From internal tools to client-facing SaaS platforms. Let&apos;s discuss your project.
              </p>
              <div className={styles.ctaActions}>
                <Link href="/contact" className="btn btn-primary">
                  🚀 Request Custom Tool
                </Link>
                <Link href="/services/ai-agent-development" className="btn btn-outline">
                  Explore AI Services
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
