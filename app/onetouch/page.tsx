import { seoMetadata } from '@/lib/seo'
import { OneTouchPage } from '@/components/onetouch/onetouch-page'

export const generateMetadata = seoMetadata('onetouch')

export default function OneTouchRoute() {
  return <OneTouchPage />
}
