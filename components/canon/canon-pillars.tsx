'use client'

import { Activity, GitBranch, ShieldCheck } from 'lucide-react'
import { useLanguage } from '@/components/language-provider'
import { SectionHeading } from '@/components/section-heading'

const icons = [GitBranch, ShieldCheck, Activity]

export function CanonPillars() {
  const { t } = useLanguage()
  const pillars = t.canon.pillars

  return (
    <section id="platform" className="border-t border-border py-20 md:py-28">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <SectionHeading label={pillars.label} title={pillars.title} />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {pillars.items.map((item, index) => {
            const Icon = icons[index]
            return (
              <article
                key={item.title}
                className="flex flex-col gap-4 rounded-2xl border border-border bg-card/60 p-6 transition-colors hover:border-brand/50"
              >
                <span className="flex size-10 items-center justify-center rounded-xl border border-border bg-background/60">
                  <Icon className="size-5 text-brand" aria-hidden="true" />
                </span>
                <h3 className="text-lg font-semibold tracking-tight">{item.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{item.body}</p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
