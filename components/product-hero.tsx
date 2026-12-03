'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import { NodeGraph } from '@/components/node-graph'

export function ProductHero({
  eyebrow,
  tagline,
  title,
  sub,
  cta,
  accent = 'brand',
  heroImage,
}: {
  eyebrow: string
  tagline?: string
  title: string
  sub: string
  cta: string
  accent?: 'brand' | 'brand-3'
  heroImage?: { src: string; alt: string; mobileSrc?: string; mobileAlt?: string }
}) {
  const isTeal = accent === 'brand-3'

  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute inset-x-0 -top-40 h-[400px] blur-2xl',
          isTeal
            ? 'bg-[radial-gradient(55%_60%_at_40%_50%,color-mix(in_oklab,var(--brand-3)_22%,transparent),transparent_70%)]'
            : 'bg-[radial-gradient(55%_60%_at_40%_50%,color-mix(in_oklab,var(--brand)_26%,transparent),transparent_70%)]',
        )}
      />
      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-4 pt-16 pb-20 sm:px-6 sm:pt-24 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="flex flex-col gap-6">
          <div className="flex flex-wrap items-center gap-3">
            <span
              className={cn(
                'w-fit rounded-full border border-border bg-card/60 px-3 py-1 text-xs font-medium uppercase tracking-[0.16em]',
                isTeal ? 'text-brand-3' : 'text-brand',
              )}
            >
              {eyebrow}
            </span>
            {tagline ? (
              <span className="text-xs uppercase tracking-[0.16em] text-muted-foreground">
                {tagline}
              </span>
            ) : null}
          </div>
          <h1 className="text-balance text-4xl font-semibold leading-[1.07] tracking-tight sm:text-5xl md:text-[3.4rem]">
            {title}
          </h1>
          <p className="max-w-xl text-pretty leading-relaxed text-muted-foreground sm:text-lg">
            {sub}
          </p>
          <Link
            href="#demo"
            className={cn(
              'inline-flex w-fit items-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-opacity hover:opacity-90',
              isTeal ? 'bg-brand-3 text-background' : 'bg-brand text-primary-foreground',
            )}
          >
            {cta}
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
        {heroImage ? (
          <>
            <div className="relative hidden aspect-[16/10] w-full overflow-hidden rounded-2xl border border-border bg-card/60 shadow-2xl md:block">
              <Image
                src={heroImage.src}
                alt={heroImage.alt}
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover object-left-top"
                priority
              />
            </div>
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl border border-border bg-card/60 shadow-2xl md:hidden">
              <Image
                src={heroImage.mobileSrc ?? heroImage.src}
                alt={heroImage.mobileAlt ?? heroImage.alt}
                fill
                sizes="100vw"
                className="object-cover object-top"
                priority
              />
            </div>
          </>
        ) : (
          <NodeGraph className="aspect-[380/230] w-full" accent={accent} />
        )}
      </div>
    </section>
  )
}
