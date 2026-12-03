export function StepsList({
  title,
  items,
  accent = 'one',
}: {
  title: string
  items: { title: string; body: string }[]
  accent?: 'one' | 'brand-3'
}) {
  const accentText = accent === 'brand-3' ? 'text-brand-3' : 'text-one'

  return (
    <section id="how" className="scroll-mt-16 border-t border-border py-20 md:py-28">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <h2 className="max-w-2xl text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
          {title}
        </h2>
        <ol className="mt-10 flex flex-col gap-6">
          {items.map((item, index) => (
            <li
              key={item.title}
              className="flex flex-col gap-2 border-t border-border pt-6 first:border-t-0 first:pt-0 sm:flex-row sm:gap-6"
            >
              <span className={`font-mono text-sm font-semibold sm:w-12 sm:shrink-0 ${accentText}`}>
                {String(index + 1).padStart(2, '0')}
              </span>
              <div className="flex flex-col gap-1.5">
                <h3 className="text-base font-medium leading-snug sm:text-lg">{item.title}</h3>
                <p className="leading-relaxed text-muted-foreground">{item.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
