import { seoMetadata } from '@/lib/seo'
import { ZeroLagPage } from '@/components/zerolag/zerolag-page'

export const generateMetadata = seoMetadata('zerolag')

export default function ZeroLagRoute() {
  return <ZeroLagPage />
}
