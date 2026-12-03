import { seoMetadata } from '@/lib/seo'
import { ZeroWastePage } from '@/components/zerowaste/zerowaste-page'

export const generateMetadata = seoMetadata('zerowaste')

export default function ZeroWasteRoute() {
  return <ZeroWastePage />
}
