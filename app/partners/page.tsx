import { seoMetadata } from '@/lib/seo'
import { Footer } from '@/components/footer'
import { LeadForm } from '@/components/lead-form'
import { Nav } from '@/components/nav'
import { PartnersContent } from '@/components/pages/partners-page'

export const generateMetadata = seoMetadata('partners')

export default function PartnersPage() {
  return (
    <>
      <Nav variant="canon" />
      <main>
        <PartnersContent />
        <LeadForm producto="Canon Platform" variante="demo" accent="brand" id="partner-form" />
      </main>
      <Footer variant="canon" />
    </>
  )
}
