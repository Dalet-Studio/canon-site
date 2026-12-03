import type { Metadata } from 'next'
import { PrivacyContent } from '@/components/privacy/privacy-content'

export const metadata: Metadata = {
  title: 'Privacy Policy | Canon Platform',
  description: 'Privacy policy for Canon Platform.',
  robots: { index: false, follow: false },
}

export default function PrivacyPage() {
  return <PrivacyContent />
}
