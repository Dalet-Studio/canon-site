'use client'

import Link from 'next/link'
import { useState } from 'react'
import {
  Activity,
  ArrowRight,
  Code2,
  Database,
  GitBranch,
  History,
  Layers,
  MessageCircle,
  Network,
  ShieldAlert,
  Users,
  Target,
  Plug,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { useLanguage } from '@/components/language-provider'
import { LeadForm } from '@/components/lead-form'
import { NextStepBand } from '@/components/next-step-band'
import { ProductHero } from '@/components/product-hero'
import { SectionHeading } from '@/components/section-heading'
import { Video } from '@/components/home/video'

const seesIcons = [Layers, Network, History, Database, Code2, Target]
const tabIcons = [Users, Activity, GitBranch, ShieldAlert, MessageCircle]

export function ZeroDriftHero() {
  const { t, lang } = useLanguage()
  const hero = t.zerodrift.hero

  return (
    <ProductHero
      eyebrow={hero.eyebrow}
      title={hero.title}
      sub={hero.sub}
      cta={hero.primary}
      heroImage={
        lang === 'en'
          ? {
              src: '/images/zerodrift-dashboard-en.png',
              alt: 'ZeroDrift dependency graph with single point of failure, orphaned resources, and cross-domain coupling findings',
              mobileSrc: '/images/zerodrift-dashboard-en-mobile.png',
              mobileAlt:
                'ZeroDrift mobile view with single point of failure, orphaned resources, and cross-domain coupling findings',
            }
          : {
              src: '/images/zerodrift-dashboard-es.png',
              alt: 'Grafo de dependencias de ZeroDrift con hallazgos de punto único de falla, recursos huérfanos y acople cruzado',
              mobileSrc: '/images/zerodrift-dashboard-es-mobile.png',
              mobileAlt:
                'Vista mobile de ZeroDrift con hallazgos de punto único de falla, recursos huérfanos y acople cruzado',
            }
      }
    />
  )
}

export function ZeroDriftVideo() {
  const { t } = useLanguage()
  const v = t.zerodrift.video
  return (
    <section id="video" className="scroll-mt-20 border-t border-border py-20 md:py-28">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <SectionHeading label={v.label} title={v.title} align="center" />
        <Video
          src="/videos/zerodrift.mp4"
          poster="/videos/zerodrift.jpg"
          title={v.title}
          className="mx-auto mt-12 max-w-4xl"
        />
        <p className="mt-3 text-center text-xs text-muted-foreground">{t.home.videoNote}</p>
      </div>
    </section>
  )
}

export function ZeroDriftSees() {
  const { t } = useLanguage()
  const sees = t.zerodrift.sees

  return (
    <section id="how" className="border-t border-border py-20 md:py-28">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <SectionHeading label={sees.label} title={sees.title} />
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {sees.items.map((item, index) => {
            const Icon = seesIcons[index]
            return (
              <li
                key={item}
                className="flex items-center gap-4 rounded-2xl border border-border bg-card/60 p-5"
              >
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-border bg-background/60">
                  <Icon className="size-5 text-brand" aria-hidden="true" />
                </span>
                <span className="text-sm font-medium leading-relaxed">{item}</span>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

export function ZeroDriftIntegrations() {
  const { t } = useLanguage()
  const it = t.zerodrift.integrations
  return (
    <section className="border-t border-border py-20 md:py-28">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 sm:px-6 md:flex-row md:items-center">
        <span className="flex size-14 shrink-0 items-center justify-center rounded-2xl border border-border bg-card/60">
          <Plug className="size-6 text-brand" aria-hidden="true" />
        </span>
        <div className="flex flex-col gap-4">
          <SectionHeading label={it.label} title={it.title} />
          <p className="max-w-3xl text-pretty leading-relaxed text-muted-foreground">{it.body}</p>
          <div className="flex flex-wrap gap-2">
            {it.items.map((x) => (
              <span key={x} className="rounded-full border border-border bg-card/60 px-3 py-1.5 text-sm font-medium">
                {x}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export function ZeroDriftUseCases() {
  const { t } = useLanguage()
  const useCases = t.zerodrift.useCases
  const [active, setActive] = useState(0)
  const current = useCases.tabs[active]

  return (
    <section className="border-t border-border py-20 md:py-28">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <SectionHeading label={useCases.label} title={useCases.title} />

        <div className="mt-12 flex flex-col gap-6 lg:flex-row lg:gap-10">
          <div
            className="flex gap-2 overflow-x-auto pb-2 lg:w-72 lg:shrink-0 lg:flex-col lg:overflow-visible lg:pb-0"
            role="tablist"
            aria-label={useCases.title}
          >
            {useCases.tabs.map((tab, index) => {
              const Icon = tabIcons[index]
              const isActive = index === active
              return (
                <button
                  key={tab.title}
                  type="button"
                  role="tab"
                  id={`zerodrift-tab-${index}`}
                  aria-selected={isActive}
                  aria-controls="zerodrift-tabpanel"
                  onClick={() => setActive(index)}
                  className={cn(
                    'flex shrink-0 items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm font-medium transition-colors',
                    isActive
                      ? 'border-brand/60 bg-brand/10 text-foreground'
                      : 'border-border bg-card/50 text-muted-foreground hover:text-foreground',
                  )}
                >
                  <Icon
                    className={cn('size-4 shrink-0', isActive ? 'text-brand' : 'text-muted-foreground')}
                    aria-hidden="true"
                  />
                  <span className="whitespace-nowrap lg:whitespace-normal">{tab.title}</span>
                </button>
              )
            })}
          </div>

          <div
            key={active}
            id="zerodrift-tabpanel"
            role="tabpanel"
            aria-labelledby={`zerodrift-tab-${active}`}
            className="flex-1 animate-in fade-in duration-200 rounded-2xl border border-border bg-card/60 p-6 sm:p-8"
          >
            <div className="flex flex-col gap-6">
              <div className="flex flex-col gap-2">
                <span className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
                  {useCases.painLabel}
                </span>
                <p className="text-balance text-xl font-medium leading-snug sm:text-2xl">
                  {current.pain}
                </p>
              </div>
              <div className="h-px w-full bg-border" aria-hidden="true" />
              <div className="flex flex-col gap-2">
                <span className="text-xs font-medium uppercase tracking-[0.18em] text-brand">
                  {useCases.pitchLabel}
                </span>
                <p className="text-pretty leading-relaxed text-muted-foreground">{current.pitch}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export function ZeroDriftMigration() {
  const { t } = useLanguage()
  const migration = t.zerodrift.migration

  return (
    <section className="border-t border-border py-16 md:py-20">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl border border-brand/30 bg-brand/[0.07] p-8 sm:p-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-20 -bottom-24 size-64 rounded-full bg-[radial-gradient(circle,color-mix(in_oklab,var(--brand-2)_40%,transparent),transparent_70%)] blur-2xl"
          />
          <div className="relative flex flex-col gap-5">
            <span className="text-xs font-medium uppercase tracking-[0.18em] text-brand">
              {migration.label}
            </span>
            <p className="max-w-3xl text-balance text-xl leading-relaxed sm:text-2xl">
              {migration.body}
            </p>
            <Link
              href="#demo"
              className="inline-flex w-fit items-center gap-2 rounded-full border border-brand/50 px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-brand/15"
            >
              {migration.cta}
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

export function ZeroDriftNextStep() {
  const { t } = useLanguage()
  const nextStep = t.zerodrift.nextStep

  return (
    <NextStepBand
      title={nextStep.title}
      body={nextStep.body}
      linkLabel={`${nextStep.linkLabel} →`}
      href={nextStep.href}
    />
  )
}

export function ZeroDriftCta() {
  return <LeadForm producto="ZeroDrift" variante="diagnosis" accent="brand" />
}

export function ZeroDriftMaBand() {
  const { t } = useLanguage()
  const maBand = t.zerodrift.maBand

  return (
    <section className="border-t border-border py-10 md:py-12">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-4 sm:px-6">
        <h2 className="text-balance text-lg font-semibold tracking-tight sm:text-xl">
          {maBand.heading}
        </h2>
        <p className="max-w-2xl text-pretty text-sm leading-relaxed text-muted-foreground sm:text-base">
          {maBand.body}
        </p>
        <Link
          href={maBand.href}
          className="group inline-flex w-fit items-center gap-1.5 text-sm font-medium text-brand"
        >
          {maBand.linkLabel}
          <ArrowRight
            className="size-3.5 transition-transform group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </Link>
      </div>
    </section>
  )
}
