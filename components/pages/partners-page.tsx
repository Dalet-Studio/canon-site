'use client'

import Link from 'next/link'
import { ArrowRight, Building2, Check, Code2, Handshake, Store } from 'lucide-react'
import { useLanguage } from '@/components/language-provider'
import { NodeGraph } from '@/components/node-graph'
import { SectionHeading } from '@/components/section-heading'

export function PartnersContent() {
  const { t } = useLanguage()
  const p = t.partnersPage
  const icons = [Code2, Building2, Store, Handshake]
  return (
    <>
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
              href="#partner-form"
              className="inline-flex w-fit items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              {p.cta}
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
          <NodeGraph className="aspect-[380/230] w-full" accent="brand" />
        </div>
      </section>

      <section className="border-t border-border py-20 md:py-28">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <SectionHeading title={p.waysLabel} />
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {p.ways.map((w, i) => {
              const Icon = icons[i]
              return (
                <article key={w.title} className="flex flex-col gap-4 rounded-2xl border border-border bg-card/60 p-6">
                  <span className="flex size-10 items-center justify-center rounded-xl border border-border bg-background/60">
                    <Icon className="size-5 text-brand" aria-hidden="true" />
                  </span>
                  <span className="text-xs font-medium uppercase tracking-[0.16em] text-brand">{w.verb}</span>
                  <h3 className="-mt-2 text-lg font-semibold tracking-tight">{w.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{w.body}</p>
                </article>
              )
            })}
          </div>
          <p className="mt-6 text-sm text-muted-foreground">{p.waysNote}</p>
        </div>
      </section>

      <section className="border-t border-border py-20 md:py-28">
        <div className="mx-auto grid w-full max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-2">
          <div className="flex flex-col gap-6">
            <SectionHeading title={p.getLabel} />
            <ul className="flex flex-col gap-3">
              {p.get.map((g) => (
                <li key={g} className="flex items-start gap-3">
                  <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-brand/15">
                    <Check className="size-3 text-brand" aria-hidden="true" />
                  </span>
                  <span className="text-sm leading-relaxed text-foreground/90">{g}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col justify-center gap-4 rounded-2xl border border-border bg-card/60 p-8">
            <span className="text-xs font-medium uppercase tracking-[0.18em] text-brand">{p.whyLabel}</span>
            <p className="text-pretty text-xl leading-relaxed text-foreground/90">{p.why}</p>
          </div>
        </div>
      </section>
    </>
  )
}
