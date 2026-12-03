import { seoMetadata } from '@/lib/seo'
import { Footer } from '@/components/footer'
import { LeadForm } from '@/components/lead-form'
import { Nav } from '@/components/nav'
import { WorkspaceContent } from '@/components/pages/workspace-page'

export const generateMetadata = seoMetadata('workspace')

export default function WorkspacePage() {
  return (
    <>
      <Nav variant="canon" />
      <main>
        <WorkspaceContent />
        <LeadForm producto="Workspace" variante="demo" accent="brand" id="demo" />
      </main>
      <Footer variant="canon" />
    </>
  )
}
