'use client'

import type { LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

export function BenefitCards({
  items,
  icons,
  accent = 'brand',
}: {
  items: readonly { title: string; body: string }[]
  icons: LucideIcon[]
  accent?: 'brand' | 'brand-3'
}) {
  const isTeal = accent === 'brand-3'

  return (
    <div className="grid gap-6 md:grid-cols-3">
      {items.map((item, index) => {
        const Icon = icons[index % icons.length]
        return (
          <article
            key={item.title}
            className={cn(
              'flex flex-col gap-4 rounded-2xl border border-border bg-card/60 p-6 transition-colors',
              isTeal ? 'hover:border-brand-3/50' : 'hover:border-brand/50',
            )}
          >
            <span className="flex size-10 items-center justify-center rounded-xl border border-border bg-background/60">
              <Icon
                className={cn('size-5', isTeal ? 'text-brand-3' : 'text-brand')}
                aria-hidden="true"
              />
            </span>
            <h3 className="text-base font-semibold tracking-tight">{item.title}</h3>
            <p className="text-sm leading-relaxed text-muted-foreground">{item.body}</p>
          </article>
        )
      })}
    </div>
  )
}
