import type { Metadata } from 'next'
import { ZeroDriftMaPage } from '@/components/zerodrift-ma/zerodrift-ma-page'

export const metadata: Metadata = {
  title: 'ZeroDrift M&A',
  description:
    'A focused technical assessment that maps knowledge concentration and dependency risk in a target\u2019s codebase — delivered in days, not weeks.',
}

export default function Page() {
  return <ZeroDriftMaPage />
}
