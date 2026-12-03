import { seoMetadata } from '@/lib/seo'
import { OneSpendPage } from '@/components/onespend/onespend-page'

export const generateMetadata = seoMetadata('onespend')

export default function OneSpendRoute() {
  return <OneSpendPage />
}
