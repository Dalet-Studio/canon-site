'use client'

import Link from 'next/link'
import {
  ArrowRight,
  Bot,
  Check,
  ClipboardCheck,
  FileSearch,
  Headphones,
  LifeBuoy,
  MessagesSquare,
  Network,
  Receipt,
  Repeat,
  ShieldCheck,
  ShieldOff,
  TrendingUp,
  Workflow,
  type LucideIcon,
} from 'lucide-react'
import { useLanguage } from '@/components/language-provider'
import { SectionHeading } from '@/components/section-heading'
import { Video } from '@/components/home/video'

function Card({ icon: Icon, title, body }: { icon: LucideIcon; title: string; body: string }) {
  return (
    <article className="flex h-full flex-col gap-4 rounded-2xl border border-border bg-card/60 p-6 transition-colors hover:border-brand/50">
      <span className="flex size-10 items-center justify-center rounded-xl border border-border bg-background/60">
        <Icon className="size-5 text-brand" aria-hidden="true" />
      </span>
      <h3 className="text-lg font-semibold tracking-tight">{title}</h3>
      <p className="text-sm leading-relaxed text-muted-foreground">{body}</p>
    </article>
  )
}

const wrap = 'mx-auto w-full max-w-6xl px-4 sm:px-6'

export function HomeProblem() {
  const { t } = useLanguage()
  const p = t.home.problem
  const icons = [Network, Repeat, MessagesSquare, Workflow, TrendingUp]
  return (
    <section className="border-t border-border py-20 md:py-28">
      <div className={wrap}>
        <SectionHeading label={p.label} title={p.title} />
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-6">
          {p.items.map((item, i) => (
            <div key={item.title} className={i < 2 ? 'lg:col-span-3' : 'lg:col-span-2'}>
              <Card icon={icons[i]} title={item.title} body={item.body} />
            </div>
          ))}
        </div>
        <p className="mx-auto mt-12 max-w-3xl text-center text-pretty text-xl leading-relaxed text-foreground/90 sm:text-2xl">
          {p.closing}
        </p>
      </div>
    </section>
  )
}

export function HomeForWhom() {
  const { t } = useLanguage()
  const f = t.home.forWhom
  return (
    <section className="border-t border-border py-20 md:py-28">
      <div className={`${wrap} flex flex-col gap-10`}>
        <SectionHeading label={f.label} title={f.title} />
        <p className="-mt-4 text-lg font-medium text-foreground/90">{f.lead}</p>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {f.yes.map((y) => (
            <li key={y} className="flex items-start gap-3 rounded-2xl border border-border bg-card/60 p-5">
              <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-brand/15">
                <Check className="size-3 text-brand" aria-hidden="true" />
              </span>
              <span className="text-sm leading-relaxed text-foreground/90">{y}</span>
            </li>
          ))}
        </ul>
        <div className="flex flex-col gap-3 rounded-2xl border border-brand/40 bg-brand/5 p-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm leading-relaxed text-foreground/90">
            <span className="font-semibold">{f.start.lead}</span> {f.start.text}
          </p>
          <Link
            href="#diagnosis"
            className="inline-flex shrink-0 items-center gap-1 text-sm font-medium text-brand hover:opacity-90"
          >
            {f.start.cta}
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-6 flex flex-col gap-4">
          <h3 className="text-2xl font-semibold tracking-tight">{f.compareTitle}</h3>
          <div className="overflow-hidden rounded-2xl border border-border">
            <div className="hidden grid-cols-[1fr_1.2fr_1.4fr] border-b border-border bg-card/40 text-xs font-medium uppercase tracking-[0.14em] md:grid">
              <span className="p-4" />
              <span className="p-4 text-muted-foreground">{f.colA}</span>
              <span className="p-4 text-brand">{f.colB}</span>
            </div>
            {f.rows.map((r, i) => (
              <div
                key={r.label}
                className={`grid grid-cols-2 md:grid-cols-[1fr_1.2fr_1.4fr] ${i < f.rows.length - 1 ? 'border-b border-border' : ''}`}
              >
                <span className="col-span-2 px-4 pt-4 text-sm font-semibold md:col-span-1 md:p-4">{r.label}</span>
                <span className="p-4 text-sm leading-relaxed text-muted-foreground">
                  <span className="mb-1 block text-[10px] uppercase tracking-[0.12em] md:hidden">{f.colA}</span>
                  {r.a}
                </span>
                <span className="bg-brand/5 p-4 text-sm leading-relaxed text-foreground">
                  <span className="mb-1 block text-[10px] uppercase tracking-[0.12em] text-brand md:hidden">{f.colB}</span>
                  {r.b}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

// Los chips con página propia son links internos; Apunte y Casus no tienen página.
const chipPages: Record<string, string> = {
  ZeroDrift: '/zerodrift',
  OneDrift: '/onedrift',
  ZeroTouch: '/zerotouch',
  OneTouch: '/onetouch',
  Workspace: '/workspace',
  ZeroSpend: '/zerospend',
  OneSpend: '/onespend',
  ZeroWaste: '/zerowaste',
  OneWaste: '/onewaste',
}
function chipHref(chip: string) {
  if (chip === 'Agent factory' || chip === 'Fábrica de agentes') return '/fabrica-de-agentes'
  return chipPages[chip.split(' ')[0]]
}

export function HomeSolutions() {
  const { t } = useLanguage()
  const s = t.home.solutions
  const icons = [Network, LifeBuoy, Headphones, Bot, Receipt]
  return (
    <section id="solutions" className="border-t border-border py-20 md:py-28">
      <div className={wrap}>
        <SectionHeading label={s.label} title={s.title} />
        <div className="mt-8 grid gap-6 rounded-2xl border border-border bg-card/40 p-6 lg:grid-cols-[auto_1fr] lg:items-center">
          <div className="flex items-center gap-3">
            <span className="rounded-full border border-border bg-background/70 px-4 py-2 text-sm font-semibold">{s.zeroOne.zero}</span>
            <ArrowRight className="size-4 text-muted-foreground" aria-hidden="true" />
            <span className="rounded-full border border-brand/50 bg-brand/10 px-4 py-2 text-sm font-semibold text-brand">{s.zeroOne.one}</span>
          </div>
          <p className="text-pretty leading-relaxed text-foreground/90">{s.zeroOne.rule}</p>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-6">
          {s.items.map((item, i) => {
            const Icon = icons[i]
            return (
              <div
                key={item.title}
                className={`group relative flex flex-col gap-4 rounded-2xl border border-border bg-card/60 p-6 transition-colors hover:border-brand/60 lg:col-span-2 ${i >= 3 ? 'lg:col-span-3' : ''}`}
              >
                <span className="flex size-10 items-center justify-center rounded-xl border border-border bg-background/60">
                  <Icon className="size-5 text-brand" aria-hidden="true" />
                </span>
                <h3 className="text-lg font-semibold tracking-tight">
                  <Link href={item.href} className="after:absolute after:inset-0 after:rounded-2xl after:content-['']">
                    {item.title}
                  </Link>
                </h3>
                <p className="flex-1 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
                <div className="flex flex-wrap gap-1.5">
                  {item.chips.map((c) => {
                    const href = chipHref(c)
                    const cls = 'rounded-full border border-border bg-background/60 px-2.5 py-0.5 text-xs text-foreground/80'
                    return href ? (
                      <Link
                        key={c}
                        href={href}
                        className={`${cls} relative z-10 transition-colors hover:border-brand/60 hover:text-brand`}
                      >
                        {c}
                      </Link>
                    ) : (
                      <span key={c} className={cls}>
                        {c}
                      </span>
                    )
                  })}
                </div>
                <span className="inline-flex items-center gap-1 text-sm font-medium text-brand">
                  {s.more}
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export function HomeCase() {
  const { t, lang } = useLanguage()
  const en = lang === 'en'
  const c = t.home.caseStudy
  return (
    <section id="case" className="scroll-mt-20 border-t border-border py-20 md:py-28">
      <div className={wrap}>
        <SectionHeading label={c.label} title={c.title} description={c.body} align="center" />
        <Video
          key={lang}
          src={en ? '/videos/plataforma-en.mp4' : '/videos/plataforma.mp4'}
          poster={en ? '/videos/plataforma-en.jpg' : '/videos/plataforma.jpg'}
          title={c.title}
          className="mx-auto mt-12 max-w-4xl"
        />
        <p className="mt-3 text-center text-xs text-muted-foreground">
          {c.caption}{en ? '' : ` ${t.home.videoNote}`}
        </p>
      </div>
    </section>
  )
}

export function HomeMetrics() {
  const { t } = useLanguage()
  const m = t.home.metrics
  return (
    <section id="metricas" className="scroll-mt-20 border-t border-border py-20 md:py-28">
      <div className={wrap}>
        <SectionHeading label={m.eyebrow} title={m.title} description={m.disclaimer} />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {m.items.map((it) => (
            <article key={it.product} className="flex flex-col gap-3 rounded-2xl border border-border bg-card/60 p-6">
              <span className="self-start rounded-full border border-border bg-background/60 px-2.5 py-0.5 text-xs text-foreground/80">
                {it.product}
              </span>
              <span className="text-4xl font-semibold tracking-tight text-brand">{it.value}</span>
              <p className="text-sm leading-relaxed text-foreground/90">{it.fact}</p>
              <div className="mt-auto flex flex-col gap-1 border-t border-border pt-3">
                <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-brand-2">{it.label}</span>
                <p className="text-sm leading-relaxed text-muted-foreground">{it.example}</p>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-4 text-xs text-muted-foreground">
          {m.sourcePrefix} {Array.from(new Set(m.items.map((it) => it.source))).join(' · ')}
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5 text-sm text-muted-foreground">
          <span>{m.footer}</span>
          <Link href="#diagnosis" className="inline-flex items-center gap-1 font-medium text-brand hover:opacity-90">
            {m.cta}
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  )
}

export function HomeGovernance() {
  const { t } = useLanguage()
  const g = t.home.governance
  const icons = [ClipboardCheck, ShieldCheck, ShieldOff, FileSearch]
  return (
    <section
      id="governance"
      className="scroll-mt-20 border-t border-border bg-[radial-gradient(50%_40%_at_50%_0%,color-mix(in_oklab,var(--brand-2)_14%,transparent),transparent_70%)] py-20 md:py-28"
    >
      <div className={wrap}>
        <SectionHeading label={g.label} title={g.title} description={g.sub} align="center" />
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {g.items.map((item, i) => (
            <Card key={item.title} icon={icons[i]} title={item.title} body={item.body} />
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link
            href="/fabrica-de-agentes"
            className="inline-flex items-center gap-1 text-sm font-medium text-brand hover:opacity-90"
          >
            {g.factoryLink}
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  )
}

export function HomeStart() {
  const { t } = useLanguage()
  const s = t.home.start
  return (
    <section id="how" className="scroll-mt-20 border-t border-border py-20 md:py-28">
      <div className={wrap}>
        <SectionHeading label={s.label} title={s.title} description={s.sub} />
        <div className="mt-12 grid gap-10 lg:grid-cols-[1.2fr_1fr]">
          <ol className="flex flex-col gap-3">
            {s.steps.map((step, i) => (
              <li key={step.title} className="flex gap-4 rounded-2xl border border-border bg-card/60 p-5">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-brand text-sm font-semibold text-primary-foreground">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div className="flex flex-col gap-1">
                  <h3 className="text-base font-semibold tracking-tight">{step.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
          <ul className="flex flex-col justify-center gap-3">
            {s.checks.map((c) => (
              <li key={c} className="flex items-start gap-3 rounded-2xl border border-border bg-background/60 p-5">
                <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-brand/15">
                  <Check className="size-3 text-brand" aria-hidden="true" />
                </span>
                <span className="text-sm leading-relaxed text-foreground/90">{c}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

export function HomePartnersStrip() {
  const { t } = useLanguage()
  const p = t.home.partnersStrip
  return (
    <section className="border-t border-border bg-card/40 py-8">
      <div className={`${wrap} flex flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left`}>
        <p className="text-sm text-muted-foreground">{p.text}</p>
        <Link
          href="/partners"
          className="inline-flex shrink-0 items-center gap-1 text-sm font-medium text-brand hover:opacity-90"
        >
          {p.link}
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  )
}
