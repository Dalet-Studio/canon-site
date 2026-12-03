'use client'

import { useEffect } from 'react'
import { useLanguage } from '@/components/language-provider'

// The report's own markup no longer has its own header or ES/EN toggle (removed
// so the page shows a single language switcher, not two). This keeps the
// `.zd-report` element's `data-lang` attribute — which the report's scoped CSS
// uses to show/hide `.es` / `.en` spans — in sync with the site's language
// toggle in SampleReportHeader.
export function ReportLanguageSync() {
  const { lang } = useLanguage()

  useEffect(() => {
    document.querySelectorAll('.zd-report').forEach((el) => {
      el.setAttribute('data-lang', lang)
    })
  }, [lang])

  return null
}
