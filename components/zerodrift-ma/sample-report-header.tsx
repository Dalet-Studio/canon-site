'use client'

import type React from 'react'
import Link from 'next/link'
import { useLanguage } from '@/components/language-provider'
import { CalendlyPopupButton } from '@/components/calendly-popup-button'

// Site chrome for the standalone sample report page — matches the ZeroDrift M&A
// landing page's header (dark, amber accent, same language-toggle position) so a
// reader who is forwarded straight to this report stays inside the M&A context
// instead of landing in the general Canon Platform nav.
const copy = {
  es: { back: 'ZeroDrift M&A', cta: 'Agendar una llamada' },
  en: { back: 'ZeroDrift M&A', cta: 'Book a call' },
} as const

export function SampleReportHeader() {
  const { lang, setLang } = useLanguage()
  const t = copy[lang]

  return (
    <header
      className="print:hidden border-b border-[var(--dr-border)] bg-[var(--dr-bg)]"
      style={
        {
          '--dr-bg': '#0a0807',
          '--dr-fg': '#f4ece0',
          '--dr-fg-muted': '#a89a89',
          '--dr-border': 'rgba(244,236,224,0.12)',
          '--dr-amber': '#e0983c',
        } as React.CSSProperties
      }
    >
      <div className="mx-auto flex w-full max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-6">
        <Link
          href="/zerodrift/ma"
          className="inline-flex items-center gap-1.5 rounded-sm text-sm font-medium text-[var(--dr-fg)] underline-offset-4 transition-colors hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--dr-amber)]"
        >
          <span aria-hidden="true">←</span> {t.back}
        </Link>
        <div className="flex items-center gap-3">
          <div
            className="flex items-center gap-1 rounded-full border border-[var(--dr-border)] p-1"
            role="group"
            aria-label="Language"
          >
            {(['es', 'en'] as const).map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => setLang(l)}
                aria-pressed={lang === l}
                className={
                  lang === l
                    ? 'rounded-full bg-[var(--dr-amber)] px-3 py-1 text-xs font-semibold uppercase tracking-wide text-[#141009]'
                    : 'rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide text-[var(--dr-fg-muted)] transition-colors hover:text-[var(--dr-fg)]'
                }
              >
                {l.toUpperCase()}
              </button>
            ))}
          </div>
          <CalendlyPopupButton
            className="inline-flex items-center rounded-full bg-[var(--dr-amber)] px-4 py-1.5 text-xs font-semibold text-[#141009] transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--dr-amber)]"
            aria-label={t.cta}
          >
            {t.cta}
          </CalendlyPopupButton>
        </div>
      </div>
    </header>
  )
}
