'use client'

import { useLanguage } from '@/components/language-provider'
import { LeadForm } from '@/components/lead-form'
import { Nav } from '@/components/nav'
import { Footer } from '@/components/footer'
import { ProductHero } from '@/components/one/product-hero'
import { PainBlock } from '@/components/one/pain-block'
import { PrincipleBand } from '@/components/one/principle-band'
import { StepsList } from '@/components/one/steps-list'
import { OutcomesGrid } from '@/components/one/outcomes-grid'
import { BenefitsList } from '@/components/one/benefits-list'
import { NextStepBand } from '@/components/next-step-band'

export function ZeroLagPage() {
  const { t } = useLanguage()
  const z = t.zerolag

  return (
    <>
      <Nav variant="product" productName="ZeroLag" accent="brand-3" ctaLabel={z.hero.cta} ctaHref="#demo" />
      <main>
        <ProductHero
          eyebrow={z.hero.eyebrow}
          suiteTagline={z.hero.tagline}
          titlePre={z.hero.titlePre}
          titleHighlight={z.hero.titleHighlight}
          titlePost={z.hero.titlePost}
          sub={z.hero.sub}
          accent="brand-3"
        />

        <PainBlock body={z.pain} />

        <PrincipleBand
          label={z.principle.label}
          title={z.principle.title}
          body={z.principle.body}
          accent="brand-3"
        />

        <StepsList title={z.steps.title} items={z.steps.items} accent="brand-3" />

        <OutcomesGrid title={z.find.title} items={z.find.items} columns={4} />

        <BenefitsList items={z.benefits} />

        <NextStepBand
          title={z.nextStep.title}
          body={z.nextStep.body}
          linkLabel={`${z.nextStep.linkLabel} →`}
          href={z.nextStep.href}
        />

        <LeadForm producto="ZeroLag" variante="demo" accent="brand-3" />
      </main>
      <Footer variant="product" />
    </>
  )
}
