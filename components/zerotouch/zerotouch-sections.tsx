'use client'

import {
  BadgeDollarSign,
  BookOpen,
  Eye,
  Filter,
  ListOrdered,
  Search,
  UserPlus,
  Users,
  Repeat,
  Tags,
  Hourglass,
  TrendingUp,
} from 'lucide-react'
import { BenefitCards } from '@/components/benefit-cards'
import { useLanguage } from '@/components/language-provider'
import { LeadForm } from '@/components/lead-form'
import { Nav } from '@/components/nav'
import { NextStepBand } from '@/components/next-step-band'
import { ProductHero } from '@/components/product-hero'
import { SectionHeading } from '@/components/section-heading'
import { StepFlow } from '@/components/step-flow'

export function ZeroTouchNav() {
  const { t } = useLanguage()

  return (
    <Nav
      variant="product"
      productName="ZeroTouch"
      accent="brand-3"
      ctaLabel={t.zerotouch.hero.primary}
      ctaHref="#demo"
    />
  )
}

export function ZeroTouchHero() {
  const { t, lang } = useLanguage()
  const hero = t.zerotouch.hero

  return (
    <ProductHero
      eyebrow={hero.eyebrow}
      tagline={hero.tagline}
      title={hero.title}
      sub={hero.sub}
      cta={hero.primary}
      accent="brand-3"
      heroImage={
        lang === 'en'
          ? {
              src: '/images/zerotouch-dashboard-en.png',
              alt: 'ZeroTouch analytics dashboard with ticket metrics, findings, and operational data',
              mobileSrc: '/images/zerotouch-dashboard-en-mobile.png',
              mobileAlt: 'ZeroTouch mobile view with ticket metrics, findings, and operational data',
            }
          : {
              src: '/images/zerotouch-dashboard-es.png',
              alt: 'Panel analítico de ZeroTouch con métricas de tickets, hallazgos y datos operativos',
              mobileSrc: '/images/zerotouch-dashboard-es-mobile.png',
              mobileAlt: 'Vista mobile de ZeroTouch con métricas de tickets, hallazgos y datos operativos',
            }
      }
    />
  )
}

export function ZeroTouchPrinciple() {
  const { t } = useLanguage()
  const principle = t.zerotouch.principle

  return (
    <section className="border-y border-border bg-card/40 py-16 md:py-20">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <span className="mb-4 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-brand-3">
          <Eye className="size-4" aria-hidden="true" />
          {principle.label}
        </span>
        <div className="grid gap-4 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-10">
          <h2 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
            {principle.title}
          </h2>
          <p className="max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
            {principle.body}
          </p>
        </div>
      </div>
    </section>
  )
}

export function ZeroTouchCta() {
  return <LeadForm producto="ZeroTouch" variante="diagnosis" accent="brand-3" />
}

export function ZeroTouchHow() {
  const { t } = useLanguage()
  const how = t.zerotouch.how
  const integrations = t.zerotouch.integrations

  return (
    <section id="how" className="border-t border-border py-20 md:py-28">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <SectionHeading label={how.label} title={how.title} accent="brand-3" />
        <div className="mt-12">
          <StepFlow
            steps={how.steps}
            icons={[Search, Filter, BadgeDollarSign, ListOrdered]}
            accent="brand-3"
          />
        </div>

        <div className="mt-16 flex flex-col items-center gap-6 rounded-2xl border border-border bg-card/40 px-6 py-8">
          <p className="text-sm font-medium uppercase tracking-[0.16em] text-muted-foreground">
            {integrations.title}
          </p>
          <ul className="flex flex-wrap items-center justify-center gap-3">
            {integrations.items.map((item) => (
              <li
                key={item}
                className="rounded-full border border-border bg-background/60 px-4 py-2 text-sm text-foreground/90"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

const findIcons = [Repeat, Tags, Hourglass, TrendingUp]

export function ZeroTouchFind() {
  const { t } = useLanguage()
  const find = t.zerotouch.find

  return (
    <section className="border-t border-border py-20 md:py-28">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <SectionHeading label={find.label} title={find.title} accent="brand-3" />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {find.items.map((item, index) => {
            const Icon = findIcons[index % findIcons.length]
            return (
              <div
                key={item.title}
                className="flex flex-col gap-3 rounded-2xl border border-border bg-card/60 p-6"
              >
                <span className="inline-flex size-10 items-center justify-center rounded-xl bg-brand-3/12 text-brand-3">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <h3 className="text-base font-medium leading-snug">{item.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{item.body}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export function ZeroTouchBenefits() {
  const { t } = useLanguage()
  const benefits = t.zerotouch.benefits

  return (
    <section className="border-t border-border py-20 md:py-28">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <SectionHeading label={benefits.label} title={benefits.title} accent="brand-3" />
        <div className="mt-12">
          <BenefitCards items={benefits.items} icons={[Eye, BadgeDollarSign, BookOpen]} accent="brand-3" />
        </div>
      </div>
    </section>
  )
}

export function ZeroTouchPair() {
  const { t } = useLanguage()
  const nextStep = t.zerotouch.nextStep

  return (
    <NextStepBand
      title={nextStep.title}
      body={nextStep.body}
      linkLabel={`${nextStep.linkLabel} →`}
      href={nextStep.href}
    />
  )
}
