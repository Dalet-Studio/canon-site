'use client'

import Link from 'next/link'
import { ArrowRight, Check, FileText, ShieldCheck } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useLanguage } from '@/components/language-provider'
import { CalendlyPopupButton } from '@/components/calendly-popup-button'

type Lang = 'es' | 'en'

const copy = {
  es: {
    kicker: 'ZeroDrift — Evaluación técnica M&A',
    langToggle: { es: 'ES', en: 'EN' },
    hero: {
      headline: 'Qué sostiene cada parte del sistema, y quién',
      sub: 'ZeroDrift atribuye cada recurso de nube al módulo que lo consume y a la persona que lo sostiene. Antes de firmar, y después del cierre.',
      cta: 'Agendar una llamada',
    },
    accessBand: {
      title: 'El acceso no es el obstáculo',
      body: 'El análisis pre-cierre corre sobre un clon que trae el historial completo —autoría, fechas, qué archivo tocó cada commit— sin descargar el contenido de ningún archivo. No es una política sobre qué elegimos mirar: es una propiedad de lo que git transfiere. Un proyecto de cinco mil commits ocupa menos de cuatro megabytes.',
      command: 'git clone --bare --filter=blob:none <repo>',
    },
    problem: {
      label: 'El problema',
      title: 'La due diligence técnica estándar no mide esto',
      points: [
        'Arquitectura, seguridad y escalabilidad se revisan de forma rutinaria. La concentración de conocimiento crítico en una o dos personas, casi nunca.',
        {
          linkText: 'Un estudio de 133 proyectos open source',
          href: 'https://arxiv.org/abs/1604.06766',
          rest: ' encontró que el 65% perdería la mitad del conocimiento de su código con la salida de dos personas o menos. Eso es data de open source, y una empresa privada está más expuesta, no menos: no hay comunidad que absorba la salida.',
        },
        'El riesgo de persona clave que aparece después del cierre es un problema de valuación que ya pagaste.',
        'Y hay una pregunta que casi nadie hace: ¿cuánto del sistema lo escribió gente que no viene incluida en la compra?',
      ],
    },
    access: {
      label: 'Sobre el acceso al código',
      title: 'Qué leemos, exactamente',
      tiers: [
        {
          name: 'Pre-cierre',
          body: 'Solo metadata del historial de git: autoría de commits, propiedad de archivos, fechas y rutas de archivo. El código fuente nunca se abre. Puede correr a partir de un log exportado o dentro del entorno del target.',
        },
        {
          name: 'Post-cierre',
          body: 'Análisis estructural completo del código, la infraestructura como código y la configuración de nube, correlacionados en un solo grafo: qué módulo depende de qué, qué recursos consume cada uno, y qué se rompe cuando algo cambia. Corre dentro del entorno del cliente.',
        },
      ],
      closing:
        'En ambas modalidades: ningún código fuente ni credencial sale del entorno del cliente, y no se retiene nada después de la entrega.',
    },
    modes: {
      label: 'Modalidades',
      title: 'Según el momento del deal',
      recommended: 'Recomendado',
      cards: [
        {
          name: 'Pre-cierre',
          sub: 'Acceso restringido',
          price: 'USD 18,000',
          time: '5 días hábiles',
          items: [
            'Mapeo completo de concentración de conocimiento a partir de metadata de git',
            'Concentración por origen: qué proporción del código escribió el equipo interno vs. proveedores externos',
            'Radar de fin de soporte: runtimes, frameworks y dependencias fuera de soporte',
          ],
        },
        {
          name: 'Post-cierre',
          sub: 'Acceso completo',
          price: 'USD 30,000',
          time: '10 días hábiles',
          items: [
            'Atribución de infraestructura: qué recursos de nube consume cada módulo, y quién lo sostiene',
            'Mapeo completo de concentración de conocimiento',
            'Análisis completo de impacto de dependencias en código, infraestructura y nube',
            'Plan priorizado de retención y documentación',
            'Todo lo anterior, extendido con el grafo de dependencias completo',
          ],
        },
        {
          name: 'Paquete de deal',
          sub: 'Pre-cierre + post-cierre',
          price: 'USD 40,000',
          time: 'Pre-cierre ahora, re-análisis completo a 90 días',
          items: [
            'Todo lo de post-cierre',
            'Re-análisis completo a los 90 días post-cierre',
            'Comparativa de evolución: cada corrida queda fechada y se compara contra la anterior — qué se cerró, qué sigue abierto, qué apareció',
          ],
        },
      ],
      note: 'Para firmas que evalúan varias operaciones al año hay un esquema de capacidad anual.',
      noteCta: 'Conversemos',
    },
    deliverable: {
      label: 'Qué se recibe',
      title: 'Un reporte para el comité de inversión, no para ingeniería',
      reports: [
        {
          name: 'Reporte pre-cierre',
          body: 'Qué módulos sostiene cada persona, ordenados por concentración, y cómo se ve la exposición en cada caso.',
          subsections: [
            {
              name: 'Origen del código',
              body: 'El historial de commits revela si el sistema lo sostiene el equipo que estás comprando o un proveedor externo que no viene con el deal. Cuando una parte significativa del código tiene autoría externa, el riesgo de continuidad es mayor de lo que sugiere el organigrama — y hay una relación contractual que revisar antes de firmar.',
              note: 'Sin información adicional, el origen se infiere con criterios de calibración documentados en el entregable, con un margen de ambigüedad que el reporte deja explícito. Con el directorio técnico del target — una planilla de nombres y correos — la atribución pasa a ser nominal y precisa.',
            },
            {
              name: 'Fin de soporte',
              body: 'Runtimes, frameworks y dependencias fuera de soporte, leídos desde los archivos de manifiesto. Se traduce en algo concreto para el modelo financiero: capex de remediación con fecha, en los primeros 12 a 18 meses, no una observación técnica.',
            },
          ],
        },
        {
          name: 'Reporte post-cierre',
          body: 'Todo lo anterior, más el radio de impacto completo — qué se rompe en cascada cuando cambia un módulo dado — y la intersección de ambas dimensiones como hallazgo principal: los módulos de mayor impacto en manos de las personas con menor retención. Incluye un plan de acción priorizado: qué documentar primero, dónde concentrar la transferencia de conocimiento.',
          subsections: [
            {
              name: 'Grafo correlacionado',
              body: 'El grafo correlaciona código, infraestructura y nube, de modo que cada módulo crítico queda ligado a los recursos que consume y a la persona que lo sostiene.',
            },
          ],
        },
      ],
      note: 'El reporte post-cierre requiere información que el repositorio no contiene: quién permanece en la empresa después del cierre, quién tiene retención acordada. Eso lo aporta el comprador en una sesión de trabajo breve, no el código.',
      framing:
        'El análisis mapea el riesgo de continuidad operativa — qué documentar, dónde reforzar — no evalúa el desempeño individual.',
    },
    sample: {
      label: 'Reporte de muestra',
      frame:
        'Reporte de muestra — salida real sobre un repositorio público, con el método y el corte declarados. Reproducible por cualquiera.',
      cta: 'Ver reporte de muestra',
    },
    scope: {
      title: 'Deliberadamente fuera de alcance',
      items: [
        'Seguridad y cumplimiento — recomendamos un proveedor especializado.',
        'Desempeño individual — el análisis mapea continuidad operativa, no evalúa personas.',
        'Calidad interna del código — se lee topología, no lógica de negocio.',
      ],
    },
    closing: {
      title: '¿Quieres saber quién sostiene el sistema antes de firmar?',
      cta: 'Agendar una llamada',
      credibility: 'Construido sobre',
      productLink: 'ZeroDrift',
      credibilityRest: ', una plataforma de análisis continuo y de solo lectura para código e infraestructura.',
    },
  },
  en: {
    kicker: 'ZeroDrift — M&A technical assessment',
    langToggle: { es: 'ES', en: 'EN' },
    hero: {
      headline: 'What holds up each part of the system, and who holds it',
      sub: 'ZeroDrift attributes every cloud resource to the module that consumes it and the person who holds it. Before signing, and after close.',
      cta: 'Book a call',
    },
    accessBand: {
      title: 'Access is not the obstacle',
      body: 'The pre-close analysis runs on a clone that fetches the full history — authorship, dates, which file each commit touched — without downloading the contents of any file. This is not a policy about what we choose to look at: it is a property of what git transfers. A five-thousand-commit project comes to under four megabytes.',
      command: 'git clone --bare --filter=blob:none <repo>',
    },
    problem: {
      label: 'The problem',
      title: 'Standard technical diligence doesn\u2019t measure this',
      points: [
        'Architecture, security, and scalability get reviewed routinely. Knowledge concentration in one or two people almost never does.',
        {
          linkText: 'A study of 133 open-source projects',
          href: 'https://arxiv.org/abs/1604.06766',
          rest: ' found that 65% could lose half their codebase knowledge with the departure of two people or fewer. That is open-source data, and a private company is more exposed, not less: there is no community to absorb the departure.',
        },
        'Key-person risk that surfaces after close is a valuation problem you already paid for.',
        'And one question almost nobody asks: how much of the system was written by people who don\u2019t come with the deal?',
      ],
    },
    access: {
      label: 'On code access',
      title: 'What we actually read',
      tiers: [
        {
          name: 'Pre-close',
          body: 'Only git history metadata: commit authorship, file ownership, commit dates and file paths. Source code is never opened. Can run from an exported log or inside the target\u2019s environment.',
        },
        {
          name: 'Post-close',
          body: 'Full structural analysis of the code, infrastructure-as-code, and cloud configuration, correlated into a single graph: which module depends on what, which resources each one consumes, and what breaks when something changes. Runs inside the client\u2019s environment.',
        },
      ],
      closing:
        'In both modes: no source code or credentials ever leave the client\u2019s environment, and nothing is retained after delivery.',
    },
    modes: {
      label: 'Modes',
      title: 'Depending on where the deal is',
      recommended: 'Recommended',
      cards: [
        {
          name: 'Pre-close',
          sub: 'Restricted access',
          price: 'USD 18,000',
          time: '5 business days',
          items: [
            'Full knowledge-concentration mapping from git metadata',
            'Authorship by origin: how much of the code came from the internal team vs. outside contractors',
            'End-of-support radar: runtimes, frameworks, and dependencies past support',
          ],
        },
        {
          name: 'Post-close',
          sub: 'Full access',
          price: 'USD 30,000',
          time: '10 business days',
          items: [
            'Infrastructure attribution: which cloud resources each module consumes, and who holds it',
            'Full knowledge-concentration mapping',
            'Complete dependency-impact analysis across code, infrastructure, and cloud',
            'Prioritized retention and documentation plan',
            'All of the above, extended with the full dependency graph',
          ],
        },
        {
          name: 'Deal package',
          sub: 'Pre-close + post-close',
          price: 'USD 40,000',
          time: 'Pre-close now, full re-run at 90 days post-close',
          items: [
            'Everything in post-close',
            'Full re-run at 90 days post-close',
            'Evolution comparison: every run is timestamped and compared against the previous one — what closed, what\u2019s still open, what\u2019s new',
          ],
        },
      ],
      note: 'For firms evaluating several deals a year, an annual capacity arrangement is available.',
      noteCta: 'Let\u2019s talk',
    },
    deliverable: {
      label: 'What you get',
      title: 'A report for the investment committee, not for engineering',
      reports: [
        {
          name: 'Pre-close report',
          body: 'Which modules are sustained by which individuals, ranked by concentration, and what the exposure looks like for each.',
          subsections: [
            {
              name: 'Code origin',
              body: 'Commit history reveals whether the system is sustained by the team you\u2019re buying or by an outside contractor who doesn\u2019t come with the deal. When a significant share of the code has external authorship, continuity risk is higher than the org chart suggests — and there\u2019s a contractual relationship to review before signing.',
              note: 'Without additional input, origin is inferred using calibration criteria documented in the deliverable, with an ambiguity margin the report states explicitly. With the target\u2019s technical directory — a spreadsheet of names and emails — attribution becomes nominal and precise.',
            },
            {
              name: 'End of support',
              body: 'Runtimes, frameworks, and dependencies past support, read from manifest files. Translates into something concrete for the financial model: remediation capex with a fixed date, in the first 12 to 18 months, not a technical observation.',
            },
          ],
        },
        {
          name: 'Post-close report',
          body: 'Everything above, plus full blast radius — what breaks in cascade when a given module changes — and the intersection of both dimensions as the headline finding: the highest-impact modules held by the people with the shortest retention commitments. Includes a prioritized action plan: what to document first, where to concentrate knowledge transfer.',
          subsections: [
            {
              name: 'Correlated graph',
              body: 'The graph correlates code, infrastructure, and cloud, so that every critical module is tied to the resources it consumes and the person who sustains it.',
            },
          ],
        },
      ],
      note: 'The post-close report requires input the codebase doesn\u2019t contain: who remains at the company post-close, who has retention in place. That comes from the buyer in a short working session, not from the repo.',
      framing:
        'The analysis maps operational continuity risk — what to document, where to reinforce — not individual performance evaluation.',
    },
    sample: {
      label: 'Sample report',
      frame:
        'Sample report — real output on a public repository, with the method and cut-off stated. Reproducible by anyone.',
      cta: 'View sample report',
    },
    scope: {
      title: 'Deliberately out of scope',
      items: [
        'Security and compliance — we recommend a specialist provider.',
        'Individual performance — the analysis maps operational continuity; it does not assess people.',
        'Internal code quality — topology is read, business logic is not.',
      ],
    },
    closing: {
      title: 'Want to know who holds the system before you sign?',
      cta: 'Book a call',
      credibility: 'Built on',
      productLink: 'ZeroDrift',
      credibilityRest: ', a continuous, read-only analysis platform for code and infrastructure.',
    },
  },
} as const

export function ZeroDriftMaPage() {
  const { lang, setLang } = useLanguage()
  const t = copy[lang]

  return (
    <div
      className="dr-scope min-h-screen bg-[var(--dr-bg)] text-[var(--dr-fg)]"
      style={
        {
          '--dr-bg': '#0a0807',
          '--dr-bg-elev': '#141009',
          '--dr-fg': '#f4ece0',
          '--dr-fg-muted': '#a89a89',
          '--dr-border': 'rgba(244,236,224,0.12)',
          '--dr-amber': '#e0983c',
          '--dr-red': '#c23b2a',
        } as React.CSSProperties
      }
    >
      {/* subtle grain / vignette signature — the single decorative element, tying to the "developing image" idea */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 opacity-[0.05] mix-blend-overlay"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 60% at 50% -10%, color-mix(in oklab, var(--dr-red) 18%, transparent), transparent 70%)',
        }}
      />

      <div className="relative z-10">
        <TopBar lang={lang} setLang={setLang} kicker={t.kicker} />
        <Hero t={t} />
        <AccessBand t={t} />
        <Problem t={t} />
        <AccessObjection t={t} />
        <Modes t={t} />
        <Deliverable t={t} />
        <Sample t={t} />
        <Scope t={t} />
        <Closing t={t} />
      </div>
    </div>
  )
}

function TopBar({
  lang,
  setLang,
  kicker,
}: {
  lang: Lang
  setLang: (l: Lang) => void
  kicker: string
}) {
  return (
    <header className="border-b border-[var(--dr-border)]">
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-4 py-5 sm:px-6">
        <span className="text-xs font-medium uppercase tracking-[0.18em] text-[var(--dr-fg-muted)]">
          {kicker}
        </span>
        <div
          className="flex items-center gap-1 rounded-full border border-[var(--dr-border)] p-1 print:hidden"
          role="group"
          aria-label="Language"
        >
          {(['es', 'en'] as const).map((l) => (
            <button
              key={l}
              type="button"
              onClick={() => setLang(l)}
              aria-pressed={lang === l}
              className={cn(
                'rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide transition-colors',
                lang === l
                  ? 'bg-[var(--dr-amber)] text-[#141009]'
                  : 'text-[var(--dr-fg-muted)] hover:text-[var(--dr-fg)]',
              )}
            >
              {l.toUpperCase()}
            </button>
          ))}
        </div>
      </div>
    </header>
  )
}

type Copy = (typeof copy)[Lang]

function Hero({ t }: { t: Copy }) {
  return (
    <section className="border-b border-[var(--dr-border)] py-20 sm:py-28">
      <div className="mx-auto flex w-full max-w-3xl flex-col items-start gap-6 px-4 sm:px-6">
        <h1 className="text-balance text-4xl font-semibold leading-[1.1] sm:text-5xl">
          {t.hero.headline}
        </h1>
        <p className="text-pretty text-lg leading-relaxed text-[var(--dr-fg-muted)]">{t.hero.sub}</p>
        <CalendlyPopupButton className="print:hidden inline-flex w-fit items-center gap-2 rounded-full bg-[var(--dr-amber)] px-6 py-3 text-sm font-semibold text-[#141009] transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--dr-amber)]">
          {t.hero.cta}
          <ArrowRight className="size-4" aria-hidden="true" />
        </CalendlyPopupButton>
      </div>
    </section>
  )
}

function AccessBand({ t }: { t: Copy }) {
  return (
    <section className="border-b border-[var(--dr-border)] bg-[var(--dr-bg-elev)] py-14 sm:py-16">
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-4 px-4 sm:px-6">
        <h2 className="text-balance text-xl font-semibold leading-snug sm:text-2xl">{t.accessBand.title}</h2>
        <p className="text-pretty leading-relaxed text-[var(--dr-fg-muted)]">{t.accessBand.body}</p>
        <pre className="overflow-x-auto rounded-lg border border-[var(--dr-border)] bg-[var(--dr-bg)] px-4 py-3 font-mono text-sm text-[var(--dr-fg)]">
          <code>{t.accessBand.command}</code>
        </pre>
      </div>
    </section>
  )
}

function Label({ children }: { children: React.ReactNode }) {
  return (
    <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--dr-red)]">
      {children}
    </span>
  )
}

function Problem({ t }: { t: Copy }) {
  return (
    <section className="border-b border-[var(--dr-border)] py-16 sm:py-20">
      <div className="mx-auto w-full max-w-3xl px-4 sm:px-6">
        <Label>{t.problem.label}</Label>
        <h2 className="mt-3 text-balance text-2xl font-semibold leading-snug sm:text-3xl">
          {t.problem.title}
        </h2>
        <ul className="mt-8 flex flex-col gap-5">
          {t.problem.points.map((point, index) => (
            <li
              key={index}
              className="border-l-2 border-[var(--dr-border)] pl-5 text-pretty leading-relaxed text-[var(--dr-fg-muted)]"
            >
              {typeof point === 'string' ? (
                point
              ) : (
                <>
                  <a
                    href={point.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[var(--dr-fg-muted)] underline decoration-[var(--dr-fg-muted)]/40 underline-offset-2 hover:text-[var(--dr-fg)] hover:decoration-[var(--dr-fg)]"
                  >
                    {point.linkText}
                  </a>
                  {point.rest}
                </>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function AccessObjection({ t }: { t: Copy }) {
  return (
    <section className="border-b border-[var(--dr-border)] py-16 sm:py-20">
      <div className="mx-auto w-full max-w-3xl px-4 sm:px-6">
        <div className="rounded-2xl border border-[var(--dr-amber)]/40 bg-[var(--dr-amber)]/[0.07] p-6 sm:p-8">
          <div className="flex items-start gap-4">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-[var(--dr-amber)]/50 bg-[var(--dr-bg-elev)]">
              <ShieldCheck className="size-5 text-[var(--dr-amber)]" aria-hidden="true" />
            </span>
            <div className="flex flex-1 flex-col gap-5">
              <div className="flex flex-col gap-3">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--dr-amber)]">
                  {t.access.label}
                </p>
                <h3 className="text-balance text-xl font-semibold leading-snug sm:text-2xl">
                  {t.access.title}
                </h3>
              </div>
              <div className="flex flex-col gap-4 border-t border-[var(--dr-amber)]/20 pt-5">
                {t.access.tiers.map((tier) => (
                  <div key={tier.name} className="flex flex-col gap-1.5 sm:flex-row sm:gap-4">
                    <span className="shrink-0 text-sm font-semibold text-[var(--dr-fg)] sm:w-28">
                      {tier.name}
                    </span>
                    <p className="text-pretty leading-relaxed text-[var(--dr-fg-muted)]">{tier.body}</p>
                  </div>
                ))}
              </div>
              <p className="border-t border-[var(--dr-amber)]/20 pt-5 text-pretty leading-relaxed text-[var(--dr-fg-muted)]">
                {t.access.closing}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Modes({ t }: { t: Copy }) {
  return (
    <section className="border-b border-[var(--dr-border)] py-16 sm:py-20">
      <div className="mx-auto w-full max-w-5xl px-4 sm:px-6">
        <Label>{t.modes.label}</Label>
        <h2 className="mt-3 text-balance text-2xl font-semibold leading-snug sm:text-3xl">
          {t.modes.title}
        </h2>
        <div className="mt-10 grid items-stretch gap-4 sm:grid-cols-3">
          {t.modes.cards.map((card, index) => {
            const isRecommended = index === 2
            return (
              <div
                key={card.name}
                className={cn(
                  'flex h-full flex-col gap-5 rounded-2xl border p-6',
                  isRecommended
                    ? 'border-[var(--dr-amber)] bg-[var(--dr-amber)]/[0.08]'
                    : 'border-[var(--dr-border)] bg-[var(--dr-bg-elev)]',
                )}
              >
                {isRecommended && (
                  <span className="w-fit rounded-full bg-[var(--dr-amber)] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#141009]">
                    {t.modes.recommended}
                  </span>
                )}
                <div className="flex flex-col gap-1">
                  <h3 className="text-lg font-semibold">{card.name}</h3>
                  <p className="text-sm text-[var(--dr-fg-muted)]">{card.sub}</p>
                </div>
                <div className="flex flex-col gap-1 border-t border-[var(--dr-border)] pt-4">
                  <span className="text-2xl font-semibold">{card.price}</span>
                  <span className="text-sm text-[var(--dr-fg-muted)]">{card.time}</span>
                </div>
                <ul className="flex flex-col gap-3">
                  {card.items.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm leading-relaxed">
                      <Check
                        className="mt-0.5 size-4 shrink-0 text-[var(--dr-amber)]"
                        aria-hidden="true"
                      />
                      <span className="text-[var(--dr-fg-muted)]">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>
        <p className="mt-6 text-sm text-[var(--dr-fg-muted)]">
          {t.modes.note}{' '}
          <CalendlyPopupButton className="print:hidden font-medium text-[var(--dr-fg-muted)] underline decoration-[var(--dr-fg-muted)]/40 underline-offset-2 hover:text-[var(--dr-fg)] hover:decoration-[var(--dr-fg)]">
            {t.modes.noteCta}
          </CalendlyPopupButton>
        </p>
      </div>
    </section>
  )
}

function Deliverable({ t }: { t: Copy }) {
  return (
    <section className="border-b border-[var(--dr-border)] py-16 sm:py-20">
      <div className="mx-auto w-full max-w-3xl px-4 sm:px-6">
        <Label>{t.deliverable.label}</Label>
        <h2 className="mt-3 text-balance text-2xl font-semibold leading-snug sm:text-3xl">
          {t.deliverable.title}
        </h2>
        <div className="mt-8 flex flex-col gap-6">
          {t.deliverable.reports.map((report) => (
            <div
              key={report.name}
              className="rounded-2xl border border-[var(--dr-border)] bg-[var(--dr-bg-elev)] p-6"
            >
              <h3 className="text-sm font-semibold uppercase tracking-[0.1em] text-[var(--dr-amber)]">
                {report.name}
              </h3>
              <p className="mt-3 text-pretty leading-relaxed text-[var(--dr-fg-muted)]">{report.body}</p>
              {'subsections' in report && report.subsections && (
                <div className="mt-5 flex flex-col gap-4 border-t border-[var(--dr-border)] pt-5">
                  {report.subsections.map((sub) => (
                    <div key={sub.name} className="flex flex-col gap-1.5">
                      <h4 className="text-sm font-semibold text-[var(--dr-fg)]">{sub.name}</h4>
                      <p className="text-pretty leading-relaxed text-[var(--dr-fg-muted)]">{sub.body}</p>
                      {'note' in sub && sub.note && (
                        <p className="mt-1 text-pretty text-xs leading-relaxed text-[var(--dr-fg-muted)]/70">
                          {sub.note}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
        <p className="mt-6 text-pretty text-sm leading-relaxed text-[var(--dr-fg-muted)]">
          {t.deliverable.note}
        </p>
        <p className="mt-6 border-t border-[var(--dr-border)] pt-6 text-pretty leading-relaxed text-[var(--dr-fg)]">
          {t.deliverable.framing}
        </p>
      </div>
    </section>
  )
}

function Sample({ t }: { t: Copy }) {
  return (
    <section className="border-b border-[var(--dr-border)] py-16 sm:py-20">
      <div className="mx-auto w-full max-w-3xl px-4 sm:px-6">
        <Label>{t.sample.label}</Label>
        <div className="mt-4 rounded-2xl border-2 border-[var(--dr-amber)]/50 bg-[var(--dr-amber)]/[0.06] p-6 sm:p-8">
          <div className="flex items-start gap-4">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-[var(--dr-amber)]/40 bg-[var(--dr-bg)]">
              <FileText className="size-5 text-[var(--dr-amber)]" aria-hidden="true" />
            </span>
            <p className="text-pretty text-lg leading-relaxed">{t.sample.frame}</p>
          </div>
          <Link
            href="/zerodrift/ma/sample"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[var(--dr-amber)] hover:underline"
          >
            {t.sample.cta}
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  )
}

function Scope({ t }: { t: Copy }) {
  return (
    <section className="border-b border-[var(--dr-border)] py-16 sm:py-20">
      <div className="mx-auto w-full max-w-3xl px-4 sm:px-6">
        <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--dr-fg-muted)]">
          {t.scope.title}
        </span>
        <ul className="mt-6 flex flex-col gap-3">
          {t.scope.items.map((item) => (
            <li key={item} className="text-pretty leading-relaxed text-[var(--dr-fg-muted)]">
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Closing({ t }: { t: Copy }) {
  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto flex w-full max-w-3xl flex-col items-start gap-6 px-4 sm:px-6">
        <h2 className="text-balance text-3xl font-semibold leading-tight sm:text-4xl">
          {t.closing.title}
        </h2>
        <CalendlyPopupButton className="print:hidden inline-flex w-fit items-center gap-2 rounded-full bg-[var(--dr-amber)] px-6 py-3 text-sm font-semibold text-[#141009] transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--dr-amber)]">
          {t.closing.cta}
          <ArrowRight className="size-4" aria-hidden="true" />
        </CalendlyPopupButton>
        <p className="text-sm text-[var(--dr-fg-muted)]">
          {t.closing.credibility}{' '}
          <Link href="/zerodrift" className="font-medium text-[var(--dr-amber)] hover:underline">
            {t.closing.productLink}
          </Link>
          {t.closing.credibilityRest}
        </p>
      </div>
    </section>
  )
}
