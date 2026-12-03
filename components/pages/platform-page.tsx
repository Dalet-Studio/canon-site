'use client'

import Link from 'next/link'
import { ArrowRight, Plug } from 'lucide-react'
import { useLanguage } from '@/components/language-provider'
import { NodeGraph } from '@/components/node-graph'
import { SectionHeading } from '@/components/section-heading'

export function PlatformHero() {
  const { t } = useLanguage()
  const p = t.platformPage
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-40 h-[420px] bg-[radial-gradient(60%_60%_at_50%_50%,color-mix(in_oklab,var(--brand)_28%,transparent),transparent_70%)] blur-2xl"
      />
      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-4 pt-16 pb-20 sm:px-6 sm:pt-24 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="flex flex-col gap-6">
          <span className="w-fit rounded-full border border-border bg-card/60 px-3 py-1 text-xs font-medium uppercase tracking-[0.16em] text-brand">
            {p.eyebrow}
          </span>
          <h1 className="text-balance text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl">{p.title}</h1>
          <p className="max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">{p.sub}</p>
          <Link
            href="#demo"
            className="inline-flex w-fit items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            {p.cta}
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
        <NodeGraph className="aspect-[380/230] w-full" />
      </div>
    </section>
  )
}

export function PlatformIntegrations() {
  const { t } = useLanguage()
  const p = t.platformPage
  return (
    <section className="border-t border-border py-20 md:py-28">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 sm:px-6 md:flex-row md:items-center">
        <span className="flex size-14 shrink-0 items-center justify-center rounded-2xl border border-border bg-card/60">
          <Plug className="size-6 text-brand" aria-hidden="true" />
        </span>
        <div className="flex flex-col gap-3">
          <SectionHeading label={p.integrationsLabel} title={p.integrationsTitle} />
          <p className="max-w-3xl text-pretty leading-relaxed text-muted-foreground">{p.integrations}</p>
          <span className="mt-3 text-[11px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
            {p.systemsLabel}
          </span>
          <div className="flex flex-wrap gap-2">
            {p.systems.map((x) => (
              <span key={x} className="rounded-full border border-border bg-card/60 px-3 py-1 text-xs text-foreground/85">
                {x}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
