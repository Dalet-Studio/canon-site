'use client'

import { useState } from 'react'
import { usePathname } from 'next/navigation'
import { CheckCircle2 } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useLanguage } from '@/components/language-provider'
import { isFreeEmailDomain } from '@/lib/free-email-domains'
import { openCalendly } from '@/components/calendly-popup-button'
import type { Product } from '@/lib/product-catalog'
import { DEFAULT_LEAD_TYPE, WAITLIST_LEAD_TYPE, getLeadOrigin } from '@/lib/lead-origin'

export type LeadFormVariant = 'demo' | 'diagnosis' | 'waitlist'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const COPY = {
  es: {
    demo: {
      title: 'Agenda una entrevista',
      text: '30 minutos para entender tu caso y mostrarte la plataforma funcionando con un ejemplo como el tuyo.',
      notice: 'Después de enviar, eliges el día y la hora en el calendario.',
      button: 'Elegir día y hora',
      successTitle: 'Elige tu horario',
      successText:
        'Se abrió el calendario para que elijas el día y la hora. Si no lo ves, usa el botón de abajo.',
      reopen: 'Abrir el calendario',
    },
    diagnosis: {
      title: 'Pide tu primer diagnóstico',
      text: 'Conectamos en modo solo lectura, sin tocar nada, y en 48-72 horas tienes el primer informe. Empezamos con una charla de 30 minutos para coordinar el acceso.',
      notice: 'Después de enviar, eliges el día y la hora de la charla en el calendario.',
      button: 'Elegir día y hora',
      successTitle: 'Elige tu horario',
      successText:
        'Se abrió el calendario para que elijas el día y la hora. Si no lo ves, usa el botón de abajo.',
      reopen: 'Abrir el calendario',
    },
    waitlist: {
      title: 'Únete a la lista de espera',
      text: 'Te enviamos la hoja del producto y te avisamos cuando esté disponible.',
      notice:
        'Te enviamos la hoja del producto por correo. También podemos escribirte cuando el producto esté disponible.',
      button: 'Únete a la lista de espera',
      successTitle: 'Revisa tu correo',
      successText: 'Te enviamos la hoja del producto. Te avisamos apenas esté disponible.',
      reopen: '',
    },
    name: 'Nombre',
    namePlaceholder: 'Ada Lovelace',
    email: 'Email corporativo',
    emailPlaceholder: 'ada@empresa.com',
    errors: {
      freeEmail: 'Usa tu email corporativo, por favor.',
      invalidEmail: 'Revisa la dirección de correo.',
      required: 'Completa este campo.',
      sendFailed: 'No pudimos enviarte el acceso. Intenta de nuevo en unos minutos.',
    },
  },
  en: {
    demo: {
      title: 'Book a meeting',
      text: '30 minutes to understand your case and show you the platform working on an example like yours.',
      notice: "After you submit, you'll pick a day and time on the calendar.",
      button: 'Pick a day and time',
      successTitle: 'Pick your time',
      successText:
        "The calendar opened so you can pick a day and time. If you don't see it, use the button below.",
      reopen: 'Open the calendar',
    },
    diagnosis: {
      title: 'Get your first diagnosis',
      text: "We connect read-only, without touching anything, and you get the first report in 48-72 hours. We start with a 30-minute call to set up access.",
      notice: "After you submit, you'll pick a day and time for the call on the calendar.",
      button: 'Pick a day and time',
      successTitle: 'Pick your time',
      successText:
        "The calendar opened so you can pick a day and time. If you don't see it, use the button below.",
      reopen: 'Open the calendar',
    },
    waitlist: {
      title: 'Join the waitlist',
      text: "We'll email you the product sheet and let you know when it's available.",
      notice:
        "We'll email you the product sheet. We may also reach out when the product is available.",
      button: 'Join the waitlist',
      successTitle: 'Check your email',
      successText: "We've sent you the product sheet. We'll let you know as soon as it's available.",
      reopen: '',
    },
    name: 'Name',
    namePlaceholder: 'Ada Lovelace',
    email: 'Work email',
    emailPlaceholder: 'ada@company.com',
    errors: {
      freeEmail: 'Please use your work email.',
      invalidEmail: 'Please check the email address.',
      required: 'Please complete this field.',
      sendFailed: "We couldn't send your access. Please try again in a few minutes.",
    },
  },
} as const

const accentClasses = {
  brand: { bar: 'bg-brand', button: 'bg-brand text-primary-foreground', icon: 'text-brand' },
  'brand-3': { bar: 'bg-brand-3', button: 'bg-brand-3 text-background', icon: 'text-brand-3' },
  one: { bar: 'bg-one', button: 'bg-one text-background', icon: 'text-one' },
} as const

/**
 * The single lead-capture form used across the entire site. Every conversion
 * point — live demo access or waitlist signup — renders this component with
 * a different `variante`. It owns its own copy (title, body, notice, button,
 * confirmation, and error text) so wording never drifts between products.
 *
 * Access (and the product sheet / demo credentials) is delivered by email —
 * nothing is ever shown on screen after submit. That's what keeps the email
 * address validated.
 */
export function LeadForm({
  producto,
  variante,
  origen,
  accent = 'brand',
  id = 'demo',
}: {
  producto: Product
  variante: LeadFormVariant
  origen?: string
  accent?: keyof typeof accentClasses
  id?: string
}) {
  const { lang } = useLanguage()
  const pathname = usePathname()
  const resolvedOrigen =
    origen ?? getLeadOrigin(pathname, variante === 'waitlist' ? WAITLIST_LEAD_TYPE : DEFAULT_LEAD_TYPE)

  const copy = COPY[lang]
  const variantCopy = copy[variante]
  const classes = accentClasses[accent]

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const [error, setError] = useState('')

  function validate(): string | null {
    if (!name.trim()) return copy.errors.required
    const trimmedEmail = email.trim()
    if (!trimmedEmail) return copy.errors.required
    if (!EMAIL_RE.test(trimmedEmail)) return copy.errors.invalidEmail
    if (isFreeEmailDomain(trimmedEmail)) return copy.errors.freeEmail
    return null
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const validationError = validate()
    if (validationError) {
      setError(validationError)
      setStatus('error')
      return
    }
    setStatus('submitting')
    if (variante !== 'waitlist') {
      // Meeting request: notify the team, then let the visitor pick a slot in Calendly.
      try {
        await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: name.trim(),
            email: email.trim(),
            product: producto,
            lang,
            origen: resolvedOrigen,
            message: variante === 'diagnosis' ? 'Pidió un diagnóstico' : 'Pidió agendar una entrevista',
          }),
        })
      } catch {
        // The calendar still opens; the booking itself reaches the team through Calendly.
      }
      setStatus('success')
      openCalendly({ name: name.trim(), email: email.trim() })
      return
    }
    try {
      const res = await fetch('/api/access', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nombre: name.trim(),
          email: email.trim(),
          producto,
          origen: resolvedOrigen,
          locale: lang,
        }),
      })
      if (!res.ok) throw new Error('access request failed')
      setStatus('success')
    } catch {
      setError(copy.errors.sendFailed)
      setStatus('error')
    }
  }

  const fieldClass =
    'w-full rounded-lg border border-input bg-background/60 px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/70 focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/40'
  const labelClass = 'mb-1.5 block text-xs font-medium uppercase tracking-wider text-muted-foreground'

  return (
    <section id={id} className="scroll-mt-24 border-t border-border py-20 md:py-28">
      <div className="mx-auto grid w-full max-w-6xl items-start gap-10 px-4 sm:px-6 lg:grid-cols-2">
        <div className="flex flex-col gap-4">
          <h2 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
            {variantCopy.title}
          </h2>
          <p className="max-w-md leading-relaxed text-muted-foreground">{variantCopy.text}</p>
          <div aria-hidden="true" className={cn('mt-2 h-px w-24', classes.bar)} />
        </div>

        {status === 'success' ? (
          <div className="flex flex-col items-start gap-3 rounded-2xl border border-border bg-card/70 p-6">
            <CheckCircle2 className={cn('size-7', classes.icon)} aria-hidden="true" />
            <h3 className="text-lg font-semibold">{variantCopy.successTitle}</h3>
            <p className="text-sm leading-relaxed text-muted-foreground">{variantCopy.successText}</p>
            {variante !== 'waitlist' && (
              <button
                type="button"
                onClick={() => openCalendly({ name: name.trim(), email: email.trim() })}
                className={cn(
                  'mt-1 inline-flex items-center justify-center rounded-full px-5 py-2 text-sm font-medium transition-opacity hover:opacity-90',
                  classes.button,
                )}
              >
                {variantCopy.reopen}
              </button>
            )}
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            noValidate
            className="flex flex-col gap-4 rounded-2xl border border-border bg-card/70 p-6"
          >
            <div>
              <label className={labelClass} htmlFor="lead-name">
                {copy.name}
              </label>
              <input
                id="lead-name"
                name="name"
                autoComplete="name"
                placeholder={copy.namePlaceholder}
                value={name}
                onChange={(event) => {
                  setName(event.target.value)
                  if (status === 'error') setStatus('idle')
                }}
                className={fieldClass}
              />
            </div>
            <div>
              <label className={labelClass} htmlFor="lead-email">
                {copy.email}
              </label>
              <input
                id="lead-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder={copy.emailPlaceholder}
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value)
                  if (status === 'error') setStatus('idle')
                }}
                className={fieldClass}
              />
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{variantCopy.notice}</p>
            </div>
            <button
              type="submit"
              disabled={status === 'submitting'}
              className={cn(
                'mt-1 inline-flex w-fit items-center justify-center self-start rounded-full px-6 py-2.5 text-sm font-medium transition-opacity hover:opacity-90 disabled:opacity-60',
                classes.button,
              )}
            >
              {status === 'submitting' ? `${variantCopy.button}…` : variantCopy.button}
            </button>
            {status === 'error' && error ? (
              <p role="alert" className="text-sm text-destructive">
                {error}
              </p>
            ) : null}
          </form>
        )}
      </div>
    </section>
  )
}
