'use client'

import { CalendarClock, Check, Eye, Scale, Trash2 } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useLanguage } from '@/components/language-provider'
import { LeadForm } from '@/components/lead-form'
import { Nav } from '@/components/nav'
import { Footer } from '@/components/footer'
import { NextStepBand } from '@/components/next-step-band'

function ReconciliationVisual({
  invoiceLabel,
  usageLabel,
  gapLabel,
}: {
  invoiceLabel: string
  usageLabel: string
  gapLabel: string
}) {
  // Row widths per column (percent). Index 2 is the mismatched (gap) line.
  const invoice = [82, 64, 90, 48, 72]
  const usage = [82, 64, 58, 48, 72]

  return (
    <div className="rounded-2xl border border-border bg-background/40 p-5">
      <div className="mb-4 flex items-center justify-between text-xs font-medium uppercase tracking-[0.16em] text-muted-foreground">
        <span>{invoiceLabel}</span>
        <span>{usageLabel}</span>
      </div>
      <div className="flex flex-col gap-3">
        {invoice.map((w, i) => {
          const isGap = i === 2
          return (
            <div key={i} className="flex items-center gap-3">
              <div className="flex flex-1 justify-end">
                <div
                  className={cn('h-2.5 rounded-full', isGap ? 'bg-destructive/70' : 'bg-muted')}
                  style={{ width: `${w}%` }}
                />
              </div>
              <div
                aria-hidden="true"
                className={cn(
                  'h-px w-6 shrink-0',
                  isGap ? 'bg-destructive/70' : 'bg-border',
                )}
              />
              <div className="flex flex-1">
                <div
                  className={cn('h-2.5 rounded-full', isGap ? 'bg-brand-3' : 'bg-muted')}
                  style={{ width: `${usage[i]}%` }}
                />
              </div>
            </div>
          )
        })}
      </div>
      <div className="mt-4 flex items-center gap-2 text-xs text-destructive">
        <span aria-hidden="true" className="size-1.5 rounded-full bg-destructive" />
        {gapLabel}
      </div>
    </div>
  )
}

const whatIcons = [Scale, Trash2, CalendarClock]

export function ZeroSpendPage() {
  const { t } = useLanguage()
  const z = t.zerospend
  const nav = t.shared.nav

  return (
    <>
      <Nav
        variant="product"
        productName="ZeroSpend"
        accent="brand-3"
        ctaLabel={z.hero.submit}
        ctaHref="#demo"
      />
      <main>
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 -top-40 h-[400px] bg-[radial-gradient(55%_60%_at_45%_50%,color-mix(in_oklab,var(--brand-3)_20%,transparent),transparent_70%)] blur-2xl"
          />
          <div
            aria-hidden="true"
            className="grid-backdrop pointer-events-none absolute inset-0 opacity-40 [mask-image:radial-gradient(70%_60%_at_50%_0%,black,transparent)]"
          />
          <div className="relative mx-auto grid w-full max-w-6xl grid-cols-1 gap-10 px-4 pt-16 pb-20 sm:px-6 sm:pt-24 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div className="flex flex-col gap-6">
              <div className="flex flex-wrap items-center gap-3">
                <span className="w-fit rounded-full border border-border bg-card/60 px-3 py-1 text-xs font-medium uppercase tracking-[0.16em] text-brand-3">
                  {z.hero.eyebrow}
                </span>
                <span className="text-xs uppercase tracking-[0.16em] text-muted-foreground">
                  {z.suite}
                </span>
              </div>
              <h1 className="max-w-2xl text-balance text-4xl font-semibold leading-[1.07] tracking-tight sm:text-5xl md:text-[3.2rem]">
                {z.hero.title}
              </h1>
              <p className="max-w-xl text-pretty leading-relaxed text-muted-foreground sm:text-lg">
                {z.hero.sub}
              </p>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-2 text-sm text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <Check className="size-4 text-brand-3" aria-hidden="true" />
                  {z.hero.reassurance}
                </span>
                <a
                  href="mailto:contact@canonplatform.com"
                  className="font-medium text-foreground underline underline-offset-4 hover:no-underline"
                >
                  {z.hero.secondaryCta}
                </a>
              </div>
            </div>
            <ReconciliationVisual
              invoiceLabel={z.diff.invoiceLabel}
              usageLabel={z.diff.usageLabel}
              gapLabel={z.diff.gapLabel}
            />
          </div>
        </section>

        <LeadForm producto="ZeroSpend" variante="demo" accent="brand-3" />

        {/* What it does */}
        <section id="how" className="scroll-mt-16 border-t border-border py-20 md:py-28">
          <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
            <span className="text-xs font-medium uppercase tracking-[0.16em] text-brand-3">
              {z.what.label}
            </span>
            <h2 className="mt-3 max-w-2xl text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
              {z.what.title}
            </h2>
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {z.what.items.map((item, index) => {
                const Icon = whatIcons[index]
                return (
                  <div
                    key={item.title}
                    className="flex flex-col gap-3 rounded-2xl border border-border bg-card/60 p-6"
                  >
                    <span className="inline-flex size-10 items-center justify-center rounded-xl bg-brand-3/12 text-brand-3">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <h3 className="text-lg font-medium">{item.title}</h3>
                    <p className="leading-relaxed text-muted-foreground">{item.body}</p>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* Differential */}
        <section className="border-t border-border py-20 md:py-28">
          <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
            <div className="rounded-3xl border border-brand-3/30 bg-brand-3/[0.06] p-8 sm:p-10">
              <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
                <div className="flex flex-col gap-4">
                  <span className="text-xs font-medium uppercase tracking-[0.16em] text-brand-3">
                    {z.diff.label}
                  </span>
                  <h2 className="max-w-xl text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
                    {z.diff.title}
                  </h2>
                  <p className="max-w-xl text-pretty leading-relaxed text-muted-foreground">
                    {z.diff.body}
                  </p>
                  <span className="inline-flex w-fit items-center gap-2 rounded-full border border-brand-3/40 bg-background/40 px-3 py-1.5 font-mono text-xs text-brand-3">
                    {z.diff.badge}
                  </span>
                </div>
                <ReconciliationVisual
                  invoiceLabel={z.diff.invoiceLabel}
                  usageLabel={z.diff.usageLabel}
                  gapLabel={z.diff.gapLabel}
                />
              </div>
            </div>
          </div>
        </section>

        {/* Connects with */}
        <section className="border-t border-border py-20 md:py-28">
          <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
            <span className="text-xs font-medium uppercase tracking-[0.16em] text-brand-3">
              {z.connects.label}
            </span>
            <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
              {z.connects.title}
            </h2>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              {z.connects.items.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-border bg-card/60 px-4 py-2 font-mono text-sm font-medium"
                >
                  {item}
                </span>
              ))}
            </div>
            <p className="mt-4 max-w-2xl text-sm italic leading-relaxed text-muted-foreground">
              {z.connects.note}
            </p>
          </div>
        </section>

        {/* Read-only principle */}
        <section className="border-t border-border py-20 md:py-28">
          <div className="mx-auto w-full max-w-4xl px-4 sm:px-6">
            <span className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-brand-3">
              <Eye className="size-4" aria-hidden="true" />
              {z.readonly.label}
            </span>
            <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
              {z.readonly.title}
            </h2>
            <p className="mt-4 text-balance text-lg leading-relaxed text-muted-foreground sm:text-xl">
              {z.readonly.body}
            </p>
          </div>
        </section>

        {/* How to start */}
        <section className="border-t border-border py-20 md:py-28">
          <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
            <span className="text-xs font-medium uppercase tracking-[0.16em] text-brand-3">
              {z.steps.label}
            </span>
            <h2 className="mt-3 max-w-2xl text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
              {z.steps.title}
            </h2>
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {z.steps.items.map((item, index) => (
                <div
                  key={item.title}
                  className="flex flex-col gap-3 rounded-2xl border border-border bg-card/60 p-6"
                >
                  <span className="inline-flex size-9 items-center justify-center rounded-full border border-brand-3/40 bg-brand-3/10 font-mono text-sm font-semibold text-brand-3">
                    {index + 1}
                  </span>
                  <h3 className="text-base font-medium leading-snug">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <NextStepBand
          title={z.nextStep.title}
          body={z.nextStep.body}
          linkLabel={`${z.nextStep.linkLabel} →`}
          href={z.nextStep.href}
        />
      </main>
      <Footer variant="product" />
    </>
  )
}
