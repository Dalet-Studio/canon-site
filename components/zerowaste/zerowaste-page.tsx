'use client'

import { BellRing, Check, Ghost, Sparkles, Users, X } from 'lucide-react'
import { useLanguage } from '@/components/language-provider'
import { LeadForm } from '@/components/lead-form'
import { Nav } from '@/components/nav'
import { Footer } from '@/components/footer'
import { NextStepBand } from '@/components/next-step-band'

function ComingSoonBadge({ label }: { label: string }) {
  return (
    <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-brand-3/40 bg-brand-3/10 px-3 py-1 text-xs font-medium uppercase tracking-[0.16em] text-brand-3">
      <span
        aria-hidden="true"
        className="size-1.5 rounded-full bg-brand-3 shadow-[0_0_8px_2px_color-mix(in_oklab,var(--brand-3)_60%,transparent)]"
      />
      {label}
    </span>
  )
}

const whatIcons = [Ghost, Users, BellRing]

export function ZeroWastePage() {
  const { t } = useLanguage()
  const z = t.zerowaste
  const nav = t.shared.nav

  return (
    <>
      <Nav
        variant="product"
        productName="ZeroWaste"
        accent="brand-3"
        ctaLabel={nav.joinWaitlist}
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
          <div className="relative mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 pt-16 pb-20 sm:px-6 sm:pt-24">
            <div className="flex flex-wrap items-center gap-3">
              <span className="w-fit rounded-full border border-border bg-card/60 px-3 py-1 text-xs font-medium uppercase tracking-[0.16em] text-brand-3">
                {z.hero.eyebrow}
              </span>
              <span className="text-xs uppercase tracking-[0.16em] text-muted-foreground">
                {z.suite}
              </span>
            </div>
            <ComingSoonBadge label={z.badge} />
            <h1 className="max-w-4xl text-balance text-4xl font-semibold leading-[1.07] tracking-tight sm:text-5xl md:text-[3.2rem]">
              {z.hero.title}
            </h1>
            <p className="max-w-2xl text-pretty leading-relaxed text-muted-foreground sm:text-lg">
              {z.hero.sub}
            </p>
          </div>
        </section>

        <LeadForm producto="ZeroWaste" variante="waitlist" accent="brand-3" />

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

        {/* Comparison */}
        <section className="border-t border-border py-20 md:py-28">
          <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
            <span className="text-xs font-medium uppercase tracking-[0.16em] text-brand-3">
              {z.comparison.label}
            </span>
            <h2 className="mt-3 max-w-2xl text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
              {z.comparison.title}
            </h2>
            <div className="mt-10 overflow-hidden rounded-2xl border border-border">
              <div className="grid grid-cols-2">
                <div className="border-b border-r border-border bg-muted/30 px-5 py-4 text-sm font-medium text-muted-foreground">
                  {z.comparison.colA}
                </div>
                <div className="border-b border-border bg-brand-3/10 px-5 py-4 text-sm font-semibold text-brand-3">
                  {z.comparison.colB}
                </div>
                {z.comparison.rows.map((row) => (
                  <div key={row.a} className="contents">
                    <div className="flex items-start gap-2.5 border-b border-r border-border px-5 py-4 text-sm leading-relaxed text-muted-foreground last:border-b-0">
                      <X
                        className="mt-0.5 size-4 shrink-0 text-muted-foreground/60"
                        aria-hidden="true"
                      />
                      {row.a}
                    </div>
                    <div className="flex items-start gap-2.5 border-b border-border px-5 py-4 text-sm leading-relaxed text-foreground">
                      <Check className="mt-0.5 size-4 shrink-0 text-brand-3" aria-hidden="true" />
                      {row.b}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Integrations */}
        <section className="border-t border-border py-20 md:py-28">
          <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
            <span className="text-xs font-medium uppercase tracking-[0.16em] text-brand-3">
              {z.integrations.label}
            </span>
            <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
              {z.integrations.title}
            </h2>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              {z.integrations.items.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-border bg-card/60 px-4 py-2 text-sm font-medium"
                >
                  {item}
                </span>
              ))}
              <span className="text-sm italic text-muted-foreground">{z.integrations.note}</span>
            </div>
          </div>
        </section>

        {/* Authority */}
        <section className="border-t border-border py-20 md:py-28">
          <div className="mx-auto w-full max-w-4xl px-4 sm:px-6">
            <span className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-brand-3">
              <Sparkles className="size-4" aria-hidden="true" />
              {z.authority.label}
            </span>
            <p className="mt-4 text-balance text-2xl font-medium leading-snug tracking-tight sm:text-3xl">
              {z.authority.body}
            </p>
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
