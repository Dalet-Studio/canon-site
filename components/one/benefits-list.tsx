import { Check } from 'lucide-react'

export function BenefitsList({ title, items }: { title?: string; items: string[] }) {
  return (
    <section className="border-t border-border py-16 md:py-20">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        {title ? (
          <h2 className="mb-8 max-w-2xl text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
            {title}
          </h2>
        ) : null}
        <ul className="grid gap-4 sm:grid-cols-3">
          {items.map((item) => (
            <li key={item} className="flex items-start gap-3 text-foreground">
              <Check className="mt-0.5 size-4 shrink-0 text-brand-3" aria-hidden="true" />
              <span className="leading-relaxed">{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
