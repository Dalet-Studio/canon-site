import { seoMetadata } from '@/lib/seo'
import { Footer } from '@/components/footer'
import { HomeHero } from '@/components/home/home-hero'
import {
  HomeCase,
  HomeForWhom,
  HomeGovernance,
  HomeModular,
  HomePartnersStrip,
  HomeMetrics,
  HomeProblem,
  HomeSolutions,
  HomeStart,
} from '@/components/home/home-sections'
import { LeadForm } from '@/components/lead-form'
import { Nav } from '@/components/nav'

export const generateMetadata = seoMetadata('home')

export default function CanonPage() {
  return (
    <>
      <Nav variant="canon" />
      <main>
        <HomeHero />
        <HomeProblem />
        <HomeForWhom />
        <HomeSolutions />
        <HomeGovernance />
        <HomeCase />
        <HomeMetrics />
        <HomeStart />
        <HomeModular />
        <HomePartnersStrip />
        <LeadForm producto="Canon Platform" variante="demo" accent="brand" id="diagnosis" />
      </main>
      <Footer variant="canon" />
    </>
  )
}
