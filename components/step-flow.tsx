'use client'

import type { LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

export function StepFlow({
  steps,
  icons,
  accent = 'brand',
}: {
  steps: readonly { title: string; body: string }[]
  icons: LucideIcon[]
  accent?: 'brand' | 'brand-3'
}) {
  const isTeal = accent === 'brand-3'

  return (
    <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-[repeat(auto-fit,minmax(0,1fr))]">
      {steps.map((step, index) => {
        const Icon = icons[index % icons.length]
        return (
          <li
            key={step.title}
            className="relative flex flex-col gap-3 rounded-2xl border border-border bg-card/60 p-5"
          >
            <div className="flex items-center justify-between">
              <span className="flex size-9 items-center justify-center rounded-xl border border-border bg-background/60">
                <Icon
                  className={cn('size-4', isTeal ? 'text-brand-3' : 'text-brand')}
                  aria-hidden="true"
                />
              </span>
              <span className="font-mono text-xs text-muted-foreground">
                {String(index + 1).padStart(2, '0')}
              </span>
            </div>
            <h3 className="text-base font-semibold tracking-tight">{step.title}</h3>
            <p className="text-sm leading-relaxed text-muted-foreground">{step.body}</p>
          </li>
        )
      })}
    </ol>
  )
}
