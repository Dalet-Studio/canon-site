'use client'

import { ChevronRight, Cloud, Lock } from 'lucide-react'
import { useLanguage } from '@/components/language-provider'
import { SectionHeading } from '@/components/section-heading'

const modeIcons = [Cloud, Lock]

export function CanonArchitecture() {
  const { t } = useLanguage()
  const architecture = t.canon.architecture
  const deployment = t.canon.deployment

  return (
    <section id="architecture" className="border-t border-border py-20 md:py-28">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <SectionHeading label={architecture.label} title={architecture.title} align="center" />

        <div className="mt-12 rounded-2xl border border-brand/40 bg-brand/5 p-4">
          <span className="block pb-3 text-center text-[11px] font-medium uppercase tracking-[0.16em] text-brand">
            {architecture.productsLabel}
          </span>
          <div className="flex flex-wrap justify-center gap-2">
            {architecture.products.map((p) => (
              <span
                key={p}
                className="rounded-full border border-border bg-background/70 px-3 py-1.5 text-sm font-medium"
              >
                {p}
              </span>
            ))}
          </div>
        </div>
        <span className="mt-6 block text-center text-[11px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
          {architecture.baseLabel}
        </span>
        <div className="mt-3 flex flex-col items-stretch gap-2 lg:flex-row lg:items-center">
          {architecture.layers.map((layer, index) => (
            <div key={layer} className="flex flex-1 items-center gap-2">
              <div className="flex-1 rounded-xl border border-border bg-card/60 px-4 py-4 text-center text-sm font-medium tracking-tight">
                {layer}
              </div>
              {index < architecture.layers.length - 1 && (
                <ChevronRight
                  className="size-4 shrink-0 rotate-90 text-brand lg:rotate-0"
                  aria-hidden="true"
                />
              )}
            </div>
          ))}
        </div>
        <p className="mt-6 text-center text-sm text-muted-foreground">{architecture.caption}</p>

        <div className="mt-20 md:mt-24">
          <SectionHeading label={deployment.label} title={deployment.title} />
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {deployment.modes.map((mode, index) => {
              const Icon = modeIcons[index]
              return (
                <article
                  key={mode.title}
                  className="flex flex-col gap-4 rounded-2xl border border-border bg-card/60 p-6 transition-colors hover:border-brand/50"
                >
                  <span className="flex size-10 items-center justify-center rounded-xl border border-border bg-background/60">
                    <Icon className="size-5 text-brand-2" aria-hidden="true" />
                  </span>
                  <h3 className="text-lg font-semibold tracking-tight">{mode.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{mode.body}</p>
                </article>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
