import { seoMetadata } from '@/lib/seo'
import { OneLagPage } from '@/components/onelag/onelag-page'

export const generateMetadata = seoMetadata('onelag')

export default function OneLagRoute() {
  return <OneLagPage />
}
