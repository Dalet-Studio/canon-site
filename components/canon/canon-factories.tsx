'use client'

import { Check } from 'lucide-react'
import { useLanguage } from '@/components/language-provider'
import { NodeGraph } from '@/components/node-graph'
import { SectionHeading } from '@/components/section-heading'

export function CanonFactories() {
  const { t } = useLanguage()
  const factories = t.canon.factories

  return (
    <section className="border-t border-border py-20 md:py-28">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2">
        <NodeGraph className="aspect-[380/230] w-full lg:order-first" accent="brand" />
        <div className="flex flex-col gap-6">
          <SectionHeading label={factories.label} title={factories.title} />
          <p className="text-pretty leading-relaxed text-muted-foreground">{factories.body}</p>
          <ul className="flex flex-col gap-3">
            {factories.bullets.map((bullet) => (
              <li key={bullet} className="flex items-start gap-3">
                <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-brand/15">
                  <Check className="size-3 text-brand" aria-hidden="true" />
                </span>
                <span className="text-sm leading-relaxed text-foreground/90">{bullet}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
