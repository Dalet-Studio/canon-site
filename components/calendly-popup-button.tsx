'use client'

import { useCallback, useEffect, useRef } from 'react'

export const CALENDLY_URL = 'https://calendly.com/contact-canonplatform'
const SCRIPT_SRC = 'https://assets.calendly.com/assets/external/widget.js'
const CSS_HREF = 'https://assets.calendly.com/assets/external/widget.css'

// Module-level promise so the heavy third-party script is only ever fetched once,
// no matter how many CalendlyPopupButton instances are mounted on the page.
let scriptPromise: Promise<void> | null = null

function loadCalendly(): Promise<void> {
  if (typeof window === 'undefined') return Promise.reject(new Error('no window'))
  if ((window as unknown as { Calendly?: unknown }).Calendly) return Promise.resolve()
  if (scriptPromise) return scriptPromise

  scriptPromise = new Promise<void>((resolve, reject) => {
    if (!document.querySelector(`link[href="${CSS_HREF}"]`)) {
      const link = document.createElement('link')
      link.rel = 'stylesheet'
      link.href = CSS_HREF
      document.head.appendChild(link)
    }

    const existing = document.querySelector(
      `script[src="${SCRIPT_SRC}"]`,
    ) as HTMLScriptElement | null

    if (existing) {
      if ((window as unknown as { Calendly?: unknown }).Calendly) {
        resolve()
      } else {
        existing.addEventListener('load', () => resolve())
        existing.addEventListener('error', () => {
          scriptPromise = null
          reject(new Error('calendly failed'))
        })
      }
      return
    }

    const script = document.createElement('script')
    script.src = SCRIPT_SRC
    script.async = true
    script.onload = () => resolve()
    script.onerror = () => {
      scriptPromise = null
      reject(new Error('calendly failed'))
    }
    document.body.appendChild(script)
  })

  return scriptPromise
}

/** Opens the Calendly popup (prefilled when name/email are given); falls back to a new tab. */
export async function openCalendly(prefill?: { name?: string; email?: string }) {
  const url = new URL(CALENDLY_URL)
  if (prefill?.name) url.searchParams.set('name', prefill.name)
  if (prefill?.email) url.searchParams.set('email', prefill.email)
  try {
    await loadCalendly()
    const calendly = (
      window as unknown as { Calendly?: { initPopupWidget: (opts: { url: string }) => void } }
    ).Calendly
    if (calendly?.initPopupWidget) {
      calendly.initPopupWidget({ url: url.toString() })
      return
    }
    throw new Error('calendly unavailable')
  } catch {
    window.open(url.toString(), '_blank', 'noopener,noreferrer')
  }
}

export function CalendlyPopupButton({
  className,
  children,
  'aria-label': ariaLabel,
}: {
  className?: string
  children: React.ReactNode
  'aria-label'?: string
}) {
  const ref = useRef<HTMLButtonElement>(null)

  // Warm the script once the button scrolls near the viewport, so the popup
  // opens instantly on click — without paying the cost on initial page load.
  useEffect(() => {
    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined') return
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          loadCalendly().catch(() => {})
          io.disconnect()
        }
      },
      { rootMargin: '200px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const openCalendly = useCallback(async () => {
    try {
      await loadCalendly()
      const calendly = (
        window as unknown as {
          Calendly?: { initPopupWidget: (opts: { url: string }) => void }
        }
      ).Calendly
      if (calendly?.initPopupWidget) {
        calendly.initPopupWidget({ url: CALENDLY_URL })
        return
      }
      throw new Error('calendly unavailable')
    } catch {
      // Never leave a dead button: fall back to opening Calendly in a new tab.
      window.open(CALENDLY_URL, '_blank', 'noopener,noreferrer')
    }
  }, [])

  return (
    <button
      ref={ref}
      type="button"
      onClick={openCalendly}
      onMouseEnter={() => loadCalendly().catch(() => {})}
      onFocus={() => loadCalendly().catch(() => {})}
      className={className}
      aria-label={ariaLabel}
    >
      {children}
    </button>
  )
}
