'use client'

import Link from 'next/link'
import { useState } from 'react'
import { ChevronDown, Menu, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useLanguage } from '@/components/language-provider'
import { LanguageToggle } from '@/components/language-toggle'
import { Logo } from '@/components/logo'

const productGroups = [
  { key: 'helpdesk' as const, zeroHref: '/zerotouch', oneHref: '/onetouch' },
  { key: 'infrastructure' as const, zeroHref: '/zerodrift', oneHref: '/onedrift' },
  { key: 'licenses' as const, zeroHref: '/zerowaste', oneHref: '/onewaste' },
  { key: 'cloudspend' as const, zeroHref: '/zerospend', oneHref: '/onespend' },
  { key: 'complaints' as const, zeroHref: '/zerolag', oneHref: '/onelag' },
]

export function Nav({
  variant = 'canon',
  productName,
  accent = 'brand',
  ctaLabel: ctaLabelProp,
  ctaHref: ctaHrefProp,
}: {
  variant?: 'canon' | 'product'
  productName?: string
  accent?: 'brand' | 'brand-3' | 'one'
  ctaLabel?: string
  ctaHref?: string
}) {
  const { t } = useLanguage()
  const nav = t.shared.nav
  const [productsOpen, setProductsOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [openAccordion, setOpenAccordion] = useState<string | null>(null)

  const ctaLabel = ctaLabelProp ?? (variant === 'canon' ? nav.diagnosis : nav.requestDemo)
  const ctaHref = ctaHrefProp ?? (variant === 'canon' ? '/#diagnosis' : '#demo')
  const canonLinks = [
    { href: '/partners', label: nav.partners },
    { href: '/plataforma', label: nav.platform },
  ]
  const ctaClass =
    accent === 'brand-3'
      ? 'bg-brand-3 text-background hover:opacity-90'
      : accent === 'one'
        ? 'bg-one text-background hover:opacity-90'
        : 'bg-brand text-primary-foreground hover:opacity-90'

  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <div className="flex items-center gap-3">
          {variant === 'canon' ? (
            <Link href="/" className="flex items-center gap-2" aria-label="Canon Platform">
              <Logo />
            </Link>
          ) : (
            <div className="flex items-center gap-2.5">
              <span className="text-base font-semibold tracking-tight">{productName}</span>
              <Link
                href="/"
                className="rounded-full border border-border px-2.5 py-1 text-[11px] font-medium text-muted-foreground transition-colors hover:border-brand/60 hover:text-foreground"
              >
                {nav.byCanon}
              </Link>
            </div>
          )}
        </div>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {variant === 'canon' && (
            <div
              className="relative"
              onMouseEnter={() => setProductsOpen(true)}
              onMouseLeave={() => setProductsOpen(false)}
            >
              <button
                type="button"
                aria-expanded={productsOpen}
                aria-haspopup="true"
                onClick={() => setProductsOpen((v) => !v)}
                className="flex items-center gap-1 rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {nav.productsLabel}
                <ChevronDown
                  className={cn('size-4 transition-transform', productsOpen && 'rotate-180')}
                  aria-hidden="true"
                />
              </button>
              {productsOpen && (
                <div className="absolute left-0 top-full pt-2">
                  <div className="w-[420px] rounded-xl border border-border bg-popover p-3 shadow-2xl shadow-background/60">
                    <div className="border-b border-border/60 pb-2">
                      <span className="block px-2.5 pb-1.5 text-[10px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
                        {nav.customerService}
                      </span>
                      <Link
                        href="/workspace"
                        className="flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-sm text-popover-foreground transition-colors hover:bg-accent"
                      >
                        <span className="size-1.5 shrink-0 rounded-full bg-brand" aria-hidden="true" />
                        {nav.workspace}
                      </Link>
                    </div>
                    <div className="pt-2" />
                    <div className="grid grid-cols-2 gap-x-4 px-2.5 pb-2">
                      <span className="text-[10px] font-medium uppercase tracking-[0.14em] text-muted-foreground/70">
                        {nav.diagnosisLabel}
                      </span>
                      <span className="text-[10px] font-medium uppercase tracking-[0.14em] text-muted-foreground/70">
                        {nav.executorLabel}
                      </span>
                    </div>
                    {productGroups.map((group) => {
                      const copy = nav.productGroups[group.key]
                      return (
                        <div
                          key={group.key}
                          className="border-t border-border/60 py-2 first:border-t-0"
                        >
                          <span className="block px-2.5 pb-1.5 text-[10px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
                            {copy.category}
                          </span>
                          <div className="grid grid-cols-2 gap-1">
                            <Link
                              href={group.zeroHref}
                              className="flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-sm text-popover-foreground transition-colors hover:bg-accent"
                            >
                              <span
                                className="size-1.5 shrink-0 rounded-full bg-brand-3"
                                aria-hidden="true"
                              />
                              {copy.zero}
                            </Link>
                            <Link
                              href={group.oneHref}
                              className="flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-sm text-popover-foreground transition-colors hover:bg-accent"
                            >
                              <span
                                className="size-1.5 shrink-0 rounded-full bg-one"
                                aria-hidden="true"
                              />
                              {copy.one}
                            </Link>
                          </div>
                        </div>
                      )
                    })}
                    <div className="border-t border-border/60 pt-2">
                      <span className="block px-2.5 pb-1.5 text-[10px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
                        {nav.governed}
                      </span>
                      <Link
                        href="/fabrica-de-agentes"
                        className="flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-sm text-popover-foreground transition-colors hover:bg-accent"
                      >
                        <span className="size-1.5 shrink-0 rounded-full bg-brand-2" aria-hidden="true" />
                        {nav.agentFactory}
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {variant === 'canon' &&
            canonLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {l.label}
              </Link>
            ))}

          {variant === 'product' && (
            <>
              <Link
                href="#how"
                className="rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {t.shared.footer.platform}
              </Link>
              <a
                href="mailto:contact@canonplatform.com"
                className="rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {t.shared.footer.contact}
              </a>
            </>
          )}
        </nav>

        <div className="flex items-center gap-2">
          <LanguageToggle />
          <Link
            href={ctaHref}
            className={cn(
              'hidden rounded-full px-4 py-2 text-sm font-medium transition-opacity sm:inline-flex',
              ctaClass,
            )}
          >
            {ctaLabel}
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex size-9 items-center justify-center rounded-md border border-border text-muted-foreground md:hidden"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? nav.closeMenu : nav.openMenu}
          >
            {mobileOpen ? (
              <X className="size-4" aria-hidden="true" />
            ) : (
              <Menu className="size-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-border bg-background md:hidden">
          <div className="mx-auto flex w-full max-w-6xl flex-col gap-1 px-4 py-4 sm:px-6">
            {variant === 'canon' && (
              <>
                <span className="px-1 pb-1 text-xs uppercase tracking-widest text-muted-foreground">
                  {nav.productsLabel}
                </span>
                <Link
                  href="/workspace"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between border-b border-border/60 px-1 py-2.5 text-sm"
                >
                  {nav.customerService}
                  <span className="text-muted-foreground">{nav.workspace}</span>
                </Link>
                {productGroups.map((group) => {
                  const copy = nav.productGroups[group.key]
                  const isOpen = openAccordion === group.key
                  return (
                    <div key={group.key} className="border-b border-border/60 last:border-b-0">
                      <button
                        type="button"
                        onClick={() => setOpenAccordion(isOpen ? null : group.key)}
                        aria-expanded={isOpen}
                        className="flex w-full items-center justify-between px-1 py-2.5 text-left text-sm"
                      >
                        {copy.category}
                        <ChevronDown
                          className={cn('size-4 shrink-0 transition-transform', isOpen && 'rotate-180')}
                          aria-hidden="true"
                        />
                      </button>
                      {isOpen && (
                        <div className="grid grid-cols-2 gap-2 px-1 pb-3">
                          <Link
                            href={group.zeroHref}
                            onClick={() => setMobileOpen(false)}
                            className="flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-sm transition-colors hover:border-brand-3/60"
                          >
                            <span className="size-1.5 shrink-0 rounded-full bg-brand-3" aria-hidden="true" />
                            {copy.zero}
                          </Link>
                          <Link
                            href={group.oneHref}
                            onClick={() => setMobileOpen(false)}
                            className="flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-sm transition-colors hover:border-one/60"
                          >
                            <span className="size-1.5 shrink-0 rounded-full bg-one" aria-hidden="true" />
                            {copy.one}
                          </Link>
                        </div>
                      )}
                    </div>
                  )
                })}
                <Link
                  href="/fabrica-de-agentes"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between border-b border-border/60 px-1 py-2.5 text-sm"
                >
                  {nav.governed}
                  <span className="text-muted-foreground">{nav.agentFactory}</span>
                </Link>
              </>
            )}
            {variant === 'canon' &&
              canonLinks.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-1 py-2.5 text-sm transition-colors hover:text-brand"
                >
                  {l.label}
                </Link>
              ))}
            {variant === 'product' && (
              <>
                <Link
                  href="#how"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-1 py-2 text-sm transition-colors hover:text-brand"
                >
                  {t.shared.footer.platform}
                </Link>
                <a
                  href="mailto:contact@canonplatform.com"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-1 py-2 text-sm transition-colors hover:text-brand"
                >
                  {t.shared.footer.contact}
                </a>
              </>
            )}
            <Link
              href={ctaHref}
              onClick={() => setMobileOpen(false)}
              className={cn(
                'mt-2 rounded-full px-4 py-2.5 text-center text-sm font-medium',
                ctaClass,
              )}
            >
              {ctaLabel}
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
