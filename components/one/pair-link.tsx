import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export function PairLink({
  title,
  body,
  linkLabel,
  href,
}: {
  title: string
  body: string
  linkLabel: string
  href: string
}) {
  return (
    <section className="border-t border-border py-20 md:py-28">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-5 rounded-2xl border border-border bg-card/60 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div className="flex flex-col gap-2">
            <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">{title}</h2>
            <p className="max-w-xl leading-relaxed text-muted-foreground">{body}</p>
          </div>
          <Link
            href={href}
            className="inline-flex w-fit items-center gap-1.5 whitespace-nowrap rounded-full border border-border px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-brand-3/60 hover:text-brand-3"
          >
            {linkLabel}
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  )
}
