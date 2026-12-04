'use client'

import Link from 'next/link'
import {
  ArrowRight,
  Bot,
  Building2,
  Cloud,
  FolderKanban,
  MessagesSquare,
  Play,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Users,
  type LucideIcon,
} from 'lucide-react'
import { useLanguage } from '@/components/language-provider'
import { SectionHeading } from '@/components/section-heading'
import { Video } from '@/components/home/video'

const wrap = 'mx-auto w-full max-w-6xl px-4 sm:px-6'

function Card({ icon: Icon, title, body }: { icon: LucideIcon; title: string; body: string }) {
  return (
    <article className="flex flex-col gap-4 rounded-2xl border border-border bg-card/60 p-6 transition-colors hover:border-brand/50">
      <span className="flex size-10 items-center justify-center rounded-xl border border-border bg-background/60">
        <Icon className="size-5 text-brand" aria-hidden="true" />
      </span>
      <h3 className="text-lg font-semibold tracking-tight">{title}</h3>
      <p className="text-sm leading-relaxed text-muted-foreground">{body}</p>
    </article>
  )
}

export function WorkspaceContent() {
  const { t, lang } = useLanguage()
  const en = lang === 'en'
  const w = t.workspacePage
  const includeIcons = [MessagesSquare, Bot, Sparkles, FolderKanban, Smartphone, Users]
  const whereIcons = [Building2, Cloud]

  return (
    <>
      <section className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 -top-40 h-[420px] bg-[radial-gradient(60%_60%_at_50%_50%,color-mix(in_oklab,var(--brand)_28%,transparent),transparent_70%)] blur-2xl"
        />
        <div className={`relative ${wrap} pt-16 pb-16 sm:pt-24`}>
          <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 text-center">
            <span className="w-fit rounded-full border border-border bg-card/60 px-3 py-1 text-xs font-medium uppercase tracking-[0.16em] text-brand">
              {w.eyebrow}
            </span>
            <h1 className="text-balance text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl md:text-6xl">
              {w.title}
            </h1>
            <p className="text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">{w.sub}</p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                href="#video"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-card/50 px-6 py-3 text-sm font-medium text-foreground transition-colors hover:border-brand/60"
              >
                <Play className="size-4 text-brand" aria-hidden="true" />
                {w.watch}
              </Link>
              <Link
                href="#demo"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
              >
                {w.primary}
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
          <div id="video" className="mx-auto mt-14 max-w-4xl scroll-mt-24">
            <Video
              key={lang}
              src={en ? '/videos/workspace-en.mp4' : '/videos/workspace.mp4'}
              poster={en ? '/videos/workspace-en.jpg' : '/videos/workspace.jpg'}
              title={w.videoTitle}
            />
            {!en && <p className="mt-3 text-center text-xs text-muted-foreground">{t.home.videoNote}</p>}
          </div>
        </div>
      </section>

      <section className="border-t border-border py-20 md:py-28">
        <div className={wrap}>
          <SectionHeading label={w.includesLabel} title={w.includesTitle} />
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {w.includes.map((item, i) => (
              <Card key={item.title} icon={includeIcons[i]} title={item.title} body={item.body} />
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border py-20 md:py-28">
        <div className={wrap}>
          <SectionHeading label={w.layersLabel} title={w.layersTitle} />
          <ol className="mt-12 grid gap-6 md:grid-cols-3">
            {w.layers.map((layer, i) => (
              <li key={layer.title} className="flex flex-col gap-3 rounded-2xl border border-border bg-card/60 p-6">
                <span className="flex size-8 items-center justify-center rounded-full bg-brand text-sm font-semibold text-primary-foreground">
                  {i + 1}
                </span>
                <h3 className="text-lg font-semibold tracking-tight">{layer.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{layer.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-t border-border py-20 md:py-28">
        <div className={wrap}>
          <SectionHeading label={w.whereLabel} title={w.whereTitle} />
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {w.where.map((item, i) => (
              <Card key={item.title} icon={whereIcons[i]} title={item.title} body={item.body} />
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-card/40 py-12">
        <div className={`${wrap} flex flex-col items-start gap-5 md:flex-row md:items-center md:justify-between`}>
          <div className="flex items-start gap-4">
            <ShieldCheck className="mt-0.5 size-6 shrink-0 text-brand" aria-hidden="true" />
            <p className="max-w-3xl text-pretty leading-relaxed text-foreground/90">{w.governance}</p>
          </div>
          <Link
            href="/#governance"
            className="inline-flex shrink-0 items-center gap-1 text-sm font-medium text-brand hover:opacity-90"
          >
            {w.governanceLink}
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  )
}

