import { seoMetadata } from '@/lib/seo'
import { OneWastePage } from '@/components/onewaste/onewaste-page'

export const generateMetadata = seoMetadata('onewaste')

export default function OneWasteRoute() {
  return <OneWastePage />
}
