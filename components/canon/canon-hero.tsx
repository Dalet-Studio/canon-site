'use client'

import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { useLanguage } from '@/components/language-provider'
import { NodeGraph } from '@/components/node-graph'

export function CanonHero() {
  const { t } = useLanguage()
  const hero = t.canon.hero
  const problem = t.canon.problem

  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-40 h-[420px] bg-[radial-gradient(60%_60%_at_50%_50%,color-mix(in_oklab,var(--brand)_28%,transparent),transparent_70%)] blur-2xl"
      />
      <div className="relative mx-auto w-full max-w-6xl px-4 pt-16 pb-20 sm:px-6 sm:pt-24 md:pb-28">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="flex flex-col gap-6">
            <span className="w-fit rounded-full border border-border bg-card/60 px-3 py-1 text-xs font-medium uppercase tracking-[0.16em] text-brand">
              {hero.eyebrow}
            </span>
            <h1 className="text-balance text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl md:text-6xl">
              {hero.title}
            </h1>
            <p className="max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
              {hero.sub}
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                href="#early-access"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
              >
                {hero.primary}
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <Link
                href="#architecture"
                className="inline-flex items-center justify-center rounded-full border border-border bg-card/50 px-6 py-3 text-sm font-medium text-foreground transition-colors hover:border-brand/60"
              >
                {hero.secondary}
              </Link>
            </div>
          </div>

          <NodeGraph className="aspect-[380/230] w-full" />
        </div>

        <div className="mx-auto mt-20 max-w-3xl text-center md:mt-28">
          <span className="text-xs font-medium uppercase tracking-[0.18em] text-brand">
            {problem.label}
          </span>
          <p className="mt-4 text-pretty text-xl leading-relaxed text-foreground/90 sm:text-2xl">
            {problem.body}
          </p>
        </div>
      </div>
    </section>
  )
}
