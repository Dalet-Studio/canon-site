'use client'

import { useState } from 'react'
import { CheckCircle2 } from 'lucide-react'
import { useLanguage } from '@/components/language-provider'

export function EmailCapture() {
  const { t } = useLanguage()
  const f = t.shared.footer
  const [sent, setSent] = useState(false)

  // Stubbed handler — no backend wired up yet.
  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSent(true)
  }

  if (sent) {
    return (
      <p className="flex items-center gap-2 text-sm text-foreground">
        <CheckCircle2 className="size-5 text-brand" aria-hidden="true" />
        {f.emailSuccess}
      </p>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="flex w-full max-w-md flex-col gap-3 sm:flex-row">
      <label className="sr-only" htmlFor="early-access-email">
        {f.emailPlaceholder}
      </label>
      <input
        id="early-access-email"
        name="email"
        type="email"
        required
        autoComplete="email"
        placeholder={f.emailPlaceholder}
        className="w-full rounded-full border border-input bg-background/60 px-4 py-2.5 text-sm placeholder:text-muted-foreground/70 focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/40"
      />
      <button
        type="submit"
        className="shrink-0 rounded-full bg-brand px-5 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
      >
        {f.emailCta}
      </button>
    </form>
  )
}
