import { ShieldCheck } from 'lucide-react'

export function ApprovalBlock({ title, body }: { title: string; body: string }) {
  return (
    <section className="border-t border-border py-20 md:py-28">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="rounded-3xl border border-one/30 bg-one/[0.06] p-8 sm:p-10">
          <span className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-one">
            <ShieldCheck className="size-4" aria-hidden="true" />
            {title}
          </span>
          <p className="mt-4 max-w-2xl text-balance text-lg leading-relaxed text-foreground sm:text-xl">
            {body}
          </p>
        </div>
      </div>
    </section>
  )
}
