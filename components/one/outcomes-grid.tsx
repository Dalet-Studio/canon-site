export function OutcomesGrid({
  title,
  items,
  columns = 3,
}: {
  title: string
  items: { title: string; body: string }[]
  columns?: 3 | 4
}) {
  return (
    <section className="border-t border-border py-20 md:py-28">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <h2 className="max-w-2xl text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
          {title}
        </h2>
        <div
          className={
            columns === 4
              ? 'mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4'
              : 'mt-10 grid gap-6 sm:grid-cols-3'
          }
        >
          {items.map((item) => (
            <div
              key={item.title}
              className="flex flex-col gap-2 rounded-2xl border border-border bg-card/40 p-6"
            >
              <h3 className="text-base font-semibold tracking-tight text-foreground">
                {item.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{item.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
