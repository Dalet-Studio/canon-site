import { Eye } from 'lucide-react'

export function PrincipleBand({
  title,
  body,
  label,
  accent = 'one',
}: {
  title: string
  body: string
  label?: string
  accent?: 'one' | 'brand-3'
}) {
  const accentText = accent === 'brand-3' ? 'text-brand-3' : 'text-one'

  return (
    <section className="border-y border-border bg-card/40 py-16 md:py-20">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        {label ? (
          <span
            className={`mb-4 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] ${accentText}`}
          >
            <Eye className="size-4" aria-hidden="true" />
            {label}
          </span>
        ) : null}
        <div className="grid gap-4 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-10">
          <h2 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
            {title}
          </h2>
          <p className="max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
            {body}
          </p>
        </div>
      </div>
    </section>
  )
}
