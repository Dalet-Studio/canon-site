import { seoMetadata } from '@/lib/seo'
import { Footer } from '@/components/footer'
import { Nav } from '@/components/nav'
import {
  ZeroDriftCta,
  ZeroDriftHero,
  ZeroDriftIntegrations,
  ZeroDriftMaBand,
  ZeroDriftMigration,
  ZeroDriftNextStep,
  ZeroDriftSees,
  ZeroDriftUseCases,
  ZeroDriftVideo,
} from '@/components/zerodrift/zerodrift-sections'

export const generateMetadata = seoMetadata('zerodrift')

export default function ZeroDriftPage() {
  return (
    <>
      <Nav variant="product" productName="ZeroDrift" />
      <main>
        <ZeroDriftHero />
        <ZeroDriftVideo />
        <ZeroDriftSees />
        <ZeroDriftIntegrations />
        <ZeroDriftUseCases />
        <ZeroDriftMigration />
        <ZeroDriftNextStep />
        <ZeroDriftCta />
        <ZeroDriftMaBand />
      </main>
      <Footer variant="product" />
    </>
  )
}
