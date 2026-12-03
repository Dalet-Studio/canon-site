import { seoMetadata } from '@/lib/seo'
import { ZeroSpendPage } from '@/components/zerospend/zerospend-page'

export const generateMetadata = seoMetadata('zerospend')

export default function ZeroSpendRoute() {
  return <ZeroSpendPage />
}
