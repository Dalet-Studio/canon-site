import { seoMetadata } from '@/lib/seo'
import { Footer } from '@/components/footer'
import {
  ZeroTouchBenefits,
  ZeroTouchCta,
  ZeroTouchFind,
  ZeroTouchHero,
  ZeroTouchHow,
  ZeroTouchNav,
  ZeroTouchPair,
  ZeroTouchPrinciple,
} from '@/components/zerotouch/zerotouch-sections'

export const generateMetadata = seoMetadata('zerotouch')

export default function ZeroTouchPage() {
  return (
    <>
      <ZeroTouchNav />
      <main>
        <ZeroTouchHero />
        <ZeroTouchPrinciple />
        <ZeroTouchHow />
        <ZeroTouchFind />
        <ZeroTouchBenefits />
        <ZeroTouchPair />
        <ZeroTouchCta />
      </main>
      <Footer variant="product" />
    </>
  )
}
