import { Ban } from 'lucide-react'

export function LimitsList({ title, items }: { title: string; items: string[] }) {
  return (
    <section className="border-t border-border py-20 md:py-28">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <h2 className="max-w-2xl text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
          {title}
        </h2>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2">
          {items.map((item) => (
            <li key={item} className="flex items-start gap-3 text-muted-foreground">
              <Ban className="mt-0.5 size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
              <span className="leading-relaxed">{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
