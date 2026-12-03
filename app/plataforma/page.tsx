import { seoMetadata } from '@/lib/seo'
import { CanonArchitecture } from '@/components/canon/canon-architecture'
import { CanonPillars } from '@/components/canon/canon-pillars'
import { Footer } from '@/components/footer'
import { LeadForm } from '@/components/lead-form'
import { Nav } from '@/components/nav'
import { PlatformHero, PlatformIntegrations } from '@/components/pages/platform-page'

export const generateMetadata = seoMetadata('plataforma')

export default function PlatformPage() {
  return (
    <>
      <Nav variant="canon" />
      <main>
        <PlatformHero />
        <CanonPillars />
        <CanonArchitecture />
        <PlatformIntegrations />
        <LeadForm producto="Canon Platform" variante="demo" accent="brand" id="technical-access" />
      </main>
      <Footer variant="canon" />
    </>
  )
}
