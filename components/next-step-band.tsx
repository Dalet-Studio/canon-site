import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'

export function NextStepBand({
  title,
  body,
  linkLabel,
  href,
  variant = 'normal',
}: {
  title: string
  body: string
  linkLabel: string
  href: string
  variant?: 'normal' | 'soft'
}) {
  const isSoft = variant === 'soft'

  return (
    <section className="border-t border-border py-16 md:py-20">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <Link
          href={href}
          className={cn(
            'group relative flex flex-col gap-6 overflow-hidden rounded-3xl p-8 transition-colors sm:flex-row sm:items-center sm:justify-between sm:p-10',
            isSoft
              ? 'border border-border bg-card/50 hover:border-one/30'
              : 'border border-one/25 bg-[color-mix(in_oklab,var(--background)_70%,black)] hover:border-one/50',
          )}
        >
          {!isSoft ? (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-20 size-64 rounded-full bg-[radial-gradient(circle,color-mix(in_oklab,var(--one)_55%,transparent),transparent_70%)] blur-2xl"
            />
          ) : null}
          <div className="relative flex max-w-2xl flex-col gap-3">
            <h2
              className={cn(
                'text-balance font-semibold tracking-tight',
                isSoft ? 'text-lg text-foreground/90 sm:text-xl' : 'text-2xl text-foreground sm:text-3xl md:text-[2.1rem]',
              )}
            >
              {title}
            </h2>
            <p
              className={cn(
                'max-w-xl text-pretty leading-relaxed',
                isSoft ? 'text-sm text-muted-foreground' : 'text-base text-foreground/65 sm:text-lg',
              )}
            >
              {body}
            </p>
          </div>
          <span
            className={cn(
              'relative inline-flex w-fit shrink-0 items-center gap-2 whitespace-nowrap text-sm font-medium',
              isSoft ? 'text-one/75' : 'text-one',
            )}
          >
            {linkLabel}
            <ArrowRight
              className="size-4 transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </span>
        </Link>
      </div>
    </section>
  )
}
