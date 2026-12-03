'use client'

import Link from 'next/link'
import { useLanguage } from '@/components/language-provider'
import { Logo } from '@/components/logo'

const productGroups = [
  { key: 'helpdesk' as const, zeroHref: '/zerotouch', oneHref: '/onetouch' },
  { key: 'infrastructure' as const, zeroHref: '/zerodrift', oneHref: '/onedrift' },
  { key: 'licenses' as const, zeroHref: '/zerowaste', oneHref: '/onewaste' },
  { key: 'cloudspend' as const, zeroHref: '/zerospend', oneHref: '/onespend' },
  { key: 'complaints' as const, zeroHref: '/zerolag', oneHref: '/onelag' },
]

export function Footer({ variant = 'canon' }: { variant?: 'canon' | 'product' }) {
  const { t } = useLanguage()
  const f = t.shared.footer
  const nav = t.shared.nav
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6">
        <div className="flex flex-col gap-10 md:flex-row md:justify-between">
          <div className="flex max-w-xs flex-col gap-3">
            <Link href="/" className="inline-flex" aria-label="Canon Platform">
              <Logo />
            </Link>
            <p className="text-sm leading-relaxed text-muted-foreground">{f.tagline}</p>
            {variant === 'product' && (
              <Link
                href="/"
                className="mt-1 inline-flex w-fit rounded-full border border-border px-3 py-1 text-xs text-muted-foreground transition-colors hover:border-brand/60 hover:text-foreground"
              >
                {f.aCanonProduct}
              </Link>
            )}
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-[minmax(15rem,1.6fr)_1fr_1fr_1fr] md:gap-12">
            <div className="col-span-2 flex flex-col gap-4 sm:col-span-1">
              <span className="text-xs font-medium uppercase tracking-[0.16em] text-foreground">
                {f.solutions}
              </span>
              <ul className="flex flex-col gap-3">
                <li className="flex flex-col gap-1.5">
                  <span className="text-[10px] uppercase tracking-[0.12em] text-muted-foreground/60">
                    {nav.customerService}
                  </span>
                  <Link
                    href="/workspace"
                    className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <span className="size-1.5 shrink-0 rounded-full bg-brand" aria-hidden="true" />
                    {nav.workspace}
                  </Link>
                </li>
                {productGroups.map((group) => {
                  const copy = nav.productGroups[group.key]
                  return (
                    <li key={group.key} className="flex flex-col gap-1.5">
                      <span className="text-[10px] uppercase tracking-[0.12em] text-muted-foreground/60">
                        {copy.category}
                      </span>
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                        <Link
                          href={group.zeroHref}
                          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
                        >
                          <span className="size-1.5 shrink-0 rounded-full bg-brand-3" aria-hidden="true" />
                          {copy.zero}
                        </Link>
                        <Link
                          href={group.oneHref}
                          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
                        >
                          <span className="size-1.5 shrink-0 rounded-full bg-one" aria-hidden="true" />
                          {copy.one}
                        </Link>
                      </div>
                    </li>
                  )
                })}
                <li className="flex flex-col gap-1.5">
                  <span className="text-[10px] uppercase tracking-[0.12em] text-muted-foreground/60">
                    {nav.governed}
                  </span>
                  <Link
                    href="/fabrica-de-agentes"
                    className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <span className="size-1.5 shrink-0 rounded-full bg-brand-2" aria-hidden="true" />
                    {nav.agentFactory}
                  </Link>
                </li>
              </ul>
            </div>

            <div className="flex flex-col gap-3">
              <span className="text-xs font-medium uppercase tracking-[0.16em] text-foreground">
                {nav.company}
              </span>
              <ul className="flex flex-col gap-2">
                {[
                  { href: '/partners', label: nav.partners },
                  { href: '/plataforma', label: nav.platform },
                ].map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-3">
              <span className="text-xs font-medium uppercase tracking-[0.16em] text-foreground">
                {f.legal}
              </span>
              <ul className="flex flex-col gap-2">
                <li>
                  <Link
                    href="/privacy"
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {f.legalLinks.privacy}
                  </Link>
                </li>
                <li>
                  <Link
                    href="/terms"
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {f.legalLinks.terms}
                  </Link>
                </li>
              </ul>
            </div>

            <div className="flex flex-col gap-3">
              <span className="text-xs font-medium uppercase tracking-[0.16em] text-foreground">
                {f.contact}
              </span>
              <ul className="flex flex-col gap-2">
                <li>
                  <a
                    href="mailto:contact@canonplatform.com"
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {f.contactLinks.sales}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-border pt-6 text-xs text-muted-foreground">
          © {year} Canon Platform. {f.rights}
        </div>
      </div>
    </footer>
  )
}
