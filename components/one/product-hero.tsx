import type { ReactNode } from 'react'

export function ProductHero({
  eyebrow,
  suiteTagline,
  titlePre,
  titleHighlight,
  titlePost,
  sub,
  accent = 'one',
  badge,
  children,
}: {
  eyebrow: string
  suiteTagline: string
  titlePre: string
  titleHighlight: string
  titlePost: string
  sub: string
  accent?: 'one' | 'brand-3'
  badge?: ReactNode
  children?: ReactNode
}) {
  const accentVar = accent === 'brand-3' ? '--brand-3' : '--one'
  const accentText = accent === 'brand-3' ? 'text-brand-3' : 'text-one'

  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-40 h-[400px] blur-2xl"
        style={{
          backgroundImage: `radial-gradient(55% 60% at 45% 50%, color-mix(in oklab, var(${accentVar}) 20%, transparent), transparent 70%)`,
        }}
      />
      <div
        aria-hidden="true"
        className="grid-backdrop pointer-events-none absolute inset-0 opacity-40 [mask-image:radial-gradient(70%_60%_at_50%_0%,black,transparent)]"
      />
      <div className="relative mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 pt-16 pb-20 sm:px-6 sm:pt-24">
        <div className="flex flex-wrap items-center gap-3">
          <span
            className={`w-fit rounded-full border border-border bg-card/60 px-3 py-1 text-xs font-medium uppercase tracking-[0.16em] ${accentText}`}
          >
            {eyebrow}
          </span>
          <span className="text-xs uppercase tracking-[0.16em] text-muted-foreground">
            {suiteTagline}
          </span>
        </div>
        {badge}
        <h1 className="max-w-3xl text-balance text-4xl font-semibold leading-[1.07] tracking-tight sm:text-5xl md:text-[3.2rem]">
          {titlePre}
          <span
            className={accentText}
            style={{
              textShadow: `0 0 28px color-mix(in oklab, var(${accentVar}) 55%, transparent)`,
            }}
          >
            {titleHighlight}
          </span>
          {titlePost}
        </h1>
        <p className="max-w-2xl text-pretty leading-relaxed text-muted-foreground sm:text-lg">
          {sub}
        </p>
        {children}
      </div>
    </section>
  )
}
