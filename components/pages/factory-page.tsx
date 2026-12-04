'use client'

import Link from 'next/link'
import { ArrowRight, ClipboardCheck, FileSearch, Play, ShieldCheck, ShieldOff, type LucideIcon } from 'lucide-react'
import { useLanguage } from '@/components/language-provider'
import { SectionHeading } from '@/components/section-heading'
import { Video } from '@/components/home/video'

const wrap = 'mx-auto w-full max-w-6xl px-4 sm:px-6'

export function FactoryContent() {
  const { t, lang } = useLanguage()
  const en = lang === 'en'
  const f = t.factoryPage
  const gov = t.home.governance
  const govIcons: LucideIcon[] = [ClipboardCheck, ShieldCheck, ShieldOff, FileSearch]

  return (
    <>
      <section className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 -top-40 h-[420px] bg-[radial-gradient(60%_60%_at_50%_50%,color-mix(in_oklab,var(--brand-2)_30%,transparent),transparent_70%)] blur-2xl"
        />
        <div className={`relative ${wrap} pt-16 pb-16 sm:pt-24`}>
          <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 text-center">
            <span className="w-fit rounded-full border border-border bg-card/60 px-3 py-1 text-xs font-medium uppercase tracking-[0.16em] text-brand">
              {f.eyebrow}
            </span>
            <h1 className="text-balance text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl md:text-6xl">
              {f.title}
            </h1>
            <p className="text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">{f.sub}</p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                href="#video"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-card/50 px-6 py-3 text-sm font-medium text-foreground transition-colors hover:border-brand/60"
              >
                <Play className="size-4 text-brand" aria-hidden="true" />
                {f.watch}
              </Link>
              <Link
                href="#demo"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
              >
                {f.primary}
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
          <div id="video" className="mx-auto mt-14 max-w-4xl scroll-mt-24">
            <Video
              key={lang}
              src={en ? '/videos/fabrica-agentes-en.mp4' : '/videos/fabrica-agentes.mp4'}
              poster={en ? '/videos/fabrica-agentes-en.jpg' : '/videos/fabrica-agentes.jpg'}
              title={f.videoTitle}
            />
            {!en && <p className="mt-3 text-center text-xs text-muted-foreground">{t.home.videoNote}</p>}
          </div>
        </div>
      </section>

      <section className="border-t border-border py-20 md:py-28">
        <div className={wrap}>
          <SectionHeading label={f.stepsLabel} title={f.stepsTitle} />
          <ol className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {f.steps.map((step, i) => (
              <li
                key={step.title}
                className={`flex flex-col gap-3 rounded-2xl border bg-card/60 p-6 ${i === 2 ? 'border-brand/60' : 'border-border'}`}
              >
                <span className="flex size-8 items-center justify-center rounded-full bg-brand text-sm font-semibold text-primary-foreground">
                  {i + 1}
                </span>
                <h3 className="text-lg font-semibold tracking-tight">{step.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{step.body}</p>
              </li>
            ))}
          </ol>
          <p className="mt-6 text-sm text-muted-foreground">{f.reviewNote}</p>
        </div>
      </section>

      <section className="border-t border-border py-20 md:py-28">
        <div className={wrap}>
          <SectionHeading label={f.afterLabel} title={f.afterTitle} description={gov.sub} />
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {gov.items.map((item, i) => {
              const Icon = govIcons[i]
              return (
                <article key={item.title} className="flex flex-col gap-4 rounded-2xl border border-border bg-card/60 p-6">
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
    </>
  )
}
