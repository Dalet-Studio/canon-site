'use client'

import { useLanguage } from '@/components/language-provider'
import { LeadForm } from '@/components/lead-form'
import { Nav } from '@/components/nav'
import { Footer } from '@/components/footer'
import { ProductHero } from '@/components/one/product-hero'
import { ComingSoonBadge } from '@/components/one/coming-soon-badge'
import { PainBlock } from '@/components/one/pain-block'
import { PrincipleBand } from '@/components/one/principle-band'
import { StepsList } from '@/components/one/steps-list'
import { ApprovalBlock } from '@/components/one/approval-block'
import { LimitsList } from '@/components/one/limits-list'
import { PairLink } from '@/components/one/pair-link'

export function OneWastePage() {
  const { t } = useLanguage()
  const o = t.onewaste
  const nav = t.shared.nav

  return (
    <>
      <Nav
        variant="product"
        productName="OneWaste"
        accent="one"
        ctaLabel={nav.joinWaitlist}
        ctaHref="#demo"
      />
      <main>
        <ProductHero
          eyebrow={o.hero.eyebrow}
          suiteTagline={o.suite}
          titlePre={o.hero.titlePre}
          titleHighlight={o.hero.titleHighlight}
          titlePost={o.hero.titlePost}
          sub={o.hero.sub}
          badge={<ComingSoonBadge label={o.badge} accent="one" />}
        >
          <div className="pt-2">
            <a
              href="#demo"
              className="inline-flex items-center justify-center rounded-full bg-one px-6 py-3 text-sm font-medium text-background transition-opacity hover:opacity-90"
            >
              {o.hero.primaryCta}
            </a>
          </div>
        </ProductHero>

        <PainBlock body={o.pain} />

        <PrincipleBand title={o.principle.title} body={o.principle.body} />

        <StepsList title={o.steps.title} items={o.steps.items} />

        <ApprovalBlock title={o.approval.title} body={o.approval.body} />

        <LimitsList title={o.limits.title} items={o.limits.items} />

        <PairLink
          title={o.pair.title}
          body={o.pair.body}
          linkLabel={`${o.pair.linkLabel} →`}
          href={o.pair.href}
        />

        <LeadForm producto="OneWaste" variante="waitlist" accent="one" />
      </main>
      <Footer variant="product" />
    </>
  )
}
