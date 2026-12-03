import { seoMetadata } from '@/lib/seo'
import { Footer } from '@/components/footer'
import { LeadForm } from '@/components/lead-form'
import { Nav } from '@/components/nav'
import { FactoryContent } from '@/components/pages/factory-page'

export const generateMetadata = seoMetadata('fabrica')

export default function FactoryPage() {
  return (
    <>
      <Nav variant="canon" />
      <main>
        <FactoryContent />
        <LeadForm producto="Canon Platform" variante="demo" accent="brand" id="demo" />
      </main>
      <Footer variant="canon" />
    </>
  )
}
