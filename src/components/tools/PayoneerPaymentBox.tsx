'use client';

import { useState } from 'react';

export default function PayoneerPaymentBox() {
  const [copied, setCopied] = useState(false);
  const payoneerEmail = 'khanowais8888@gmail.com';

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(payoneerEmail);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <div
      id="payoneer-checkout"
      style={{
        marginTop: '2.25rem',
        background: 'linear-gradient(135deg, rgba(255, 72, 0, 0.08), rgba(0, 245, 212, 0.06))',
        border: '1px solid rgba(255, 115, 0, 0.35)',
        borderRadius: 'var(--radius-xl)',
        padding: '2rem',
      }}
    >
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1.25rem' }}>
        <div style={{ maxWidth: '580px' }}>
          <span
            style={{
              display: 'inline-block',
              fontSize: '0.75rem',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.06em',
              color: '#ff8a3d',
              background: 'rgba(255, 138, 61, 0.14)',
              border: '1px solid rgba(255, 138, 61, 0.35)',
              padding: '0.25rem 0.7rem',
              borderRadius: '999px',
              marginBottom: '0.7rem',
            }}
          >
            💳 Direct Payoneer Checkout — Instant Worldwide Payment
          </span>
          <h3 style={{ fontSize: '1.35rem', fontWeight: 700, margin: '0 0 0.5rem 0', color: 'var(--text-primary)' }}>
            Pay Directly via Payoneer (USD / EUR / GBP)
          </h3>
          <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.65 }}>
            1. Open your Payoneer account &rarr; <strong>Pay &rarr; Make a Payment</strong> to the email below.<br />
            2. Add your package name in the note (<em>Pro Pass $29</em>, <em>Source Code $149</em>, <em>Custom Build</em>, or <em>Full Suite Buyout $10,000</em>).<br />
            3. Send the Payoneer receipt screenshot on WhatsApp for <strong>instant access &amp; delivery</strong>.
          </p>
        </div>

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '0.75rem',
            minWidth: '270px',
            background: 'rgba(10, 14, 26, 0.65)',
            border: '1px solid var(--glass-border)',
            borderRadius: 'var(--radius-lg)',
            padding: '1.25rem',
          }}
        >
          <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Payoneer Recipient Email
          </span>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', justifyContent: 'space-between' }}>
            <code
              style={{
                fontSize: '0.95rem',
                fontWeight: 700,
                color: '#00f5d4',
                fontFamily: 'var(--font-mono)',
                wordBreak: 'break-all',
              }}
            >
              {payoneerEmail}
            </code>
            <button
              type="button"
              onClick={handleCopy}
              style={{
                padding: '0.4rem 0.75rem',
                fontSize: '0.78rem',
                fontWeight: 600,
                borderRadius: 'var(--radius-md)',
                border: '1px solid rgba(0, 245, 212, 0.4)',
                background: copied ? 'rgba(0, 245, 212, 0.2)' : 'rgba(0, 245, 212, 0.08)',
                color: '#00f5d4',
                cursor: 'pointer',
                whiteSpace: 'nowrap',
              }}
            >
              {copied ? '✓ Copied!' : 'Copy'}
            </button>
          </div>
          <a
            href="https://wa.me/923472725754?text=Hi%20Sardar%20Awais!%20I%20just%20sent%20a%20Payoneer%20payment%20to%20khanowais8888%40gmail.com%20for%20Sardar%20Tools%20AI.%20Here%20is%20my%20receipt:"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
            style={{ textAlign: 'center', justifyContent: 'center', fontSize: '0.86rem', padding: '0.65rem 1rem' }}
          >
            ✅ Confirm Payoneer Payment on WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
