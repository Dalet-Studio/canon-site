import { seoMetadata } from '@/lib/seo'
import { OneDriftPage } from '@/components/onedrift/onedrift-page'

export const generateMetadata = seoMetadata('onedrift')

export default function OneDriftRoute() {
  return <OneDriftPage />
}
