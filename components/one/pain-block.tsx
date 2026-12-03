export function PainBlock({ body }: { body: string }) {
  return (
    <section className="border-t border-border py-16 md:py-20">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <p className="max-w-3xl text-balance text-xl leading-relaxed text-foreground sm:text-2xl">
          {body}
        </p>
      </div>
    </section>
  )
}
