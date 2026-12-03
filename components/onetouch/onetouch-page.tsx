'use client'

import Link from 'next/link'
import { useLanguage } from '@/components/language-provider'
import { Nav } from '@/components/nav'
import { Footer } from '@/components/footer'
import { LeadForm } from '@/components/lead-form'
import { ProductHero } from '@/components/one/product-hero'
import { PainBlock } from '@/components/one/pain-block'
import { PrincipleBand } from '@/components/one/principle-band'
import { StepsList } from '@/components/one/steps-list'
import { ApprovalBlock } from '@/components/one/approval-block'
import { OutcomesGrid } from '@/components/one/outcomes-grid'
import { LimitsList } from '@/components/one/limits-list'
import { PairLink } from '@/components/one/pair-link'

export function OneTouchPage() {
  const { t } = useLanguage()
  const o = t.onetouch

  return (
    <>
      <Nav variant="product" productName="OneTouch" accent="one" />
      <main>
        <ProductHero
          eyebrow={o.hero.eyebrow}
          suiteTagline={o.suite}
          titlePre={o.hero.titlePre}
          titleHighlight={o.hero.titleHighlight}
          titlePost={o.hero.titlePost}
          sub={o.hero.sub}
        >
          <div className="pt-2">
            <Link
              href="#demo"
              className="inline-flex items-center justify-center rounded-full bg-one px-6 py-3 text-sm font-medium text-background transition-opacity hover:opacity-90"
            >
              {o.hero.primaryCta}
            </Link>
          </div>
        </ProductHero>

        <PainBlock body={o.pain} />

        <PrincipleBand title={o.principle.title} body={o.principle.body} />

        <StepsList title={o.steps.title} items={o.steps.items} />

        <ApprovalBlock title={o.approval.title} body={o.approval.body} />

        <OutcomesGrid title={o.impact.title} items={o.impact.items} />

        <LimitsList title={o.limits.title} items={o.limits.items} />

        <PairLink
          title={o.pair.title}
          body={o.pair.body}
          linkLabel={o.pair.linkLabel}
          href={o.pair.href}
        />

        <LeadForm producto="OneTouch" variante="demo" accent="one" />
      </main>
      <Footer variant="product" />
    </>
  )
}
