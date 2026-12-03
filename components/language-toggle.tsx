'use client'

import { cn } from '@/lib/utils'
import { useLanguage } from '@/components/language-provider'
import type { Lang } from '@/lib/i18n'

const options: { value: Lang; label: string }[] = [
  { value: 'es', label: 'ES' },
  { value: 'en', label: 'EN' },
]

export function LanguageToggle({ className }: { className?: string }) {
  const { lang, setLang } = useLanguage()

  return (
    <div
      className={cn(
        'inline-flex items-center rounded-full border border-border bg-card/60 p-0.5',
        className,
      )}
      role="group"
      aria-label={lang === 'es' ? 'Seleccionar idioma' : 'Select language'}
    >
      {options.map((option) => {
        const active = option.value === lang
        return (
          <button
            key={option.value}
            type="button"
            onClick={() => {
              setLang(option.value)
              // Keep the address in sync with the chosen language (?lang=en is the English URL).
              const url = new URL(window.location.href)
              if (option.value === 'en') url.searchParams.set('lang', 'en')
              else url.searchParams.delete('lang')
              window.history.replaceState(null, '', url)
            }}
            aria-pressed={active}
            className={cn(
              'rounded-full px-2.5 py-1 text-xs font-medium tracking-wide transition-colors',
              active
                ? 'bg-brand text-primary-foreground'
                : 'text-muted-foreground hover:text-foreground',
            )}
          >
            {option.label}
          </button>
        )
      })}
    </div>
  )
}
