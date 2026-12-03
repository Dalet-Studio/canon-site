import type { Metadata, MetadataRoute } from 'next'
import { cookies, headers } from 'next/headers'
import { DEFAULT_LANG, LANG_COOKIE, type Dictionary, type Lang, getDictionary } from '@/lib/i18n'

export const SITE_URL = 'https://www.canonplatform.com'
export const LANG_HEADER = 'x-canon-lang'
export const LANG_PARAM = 'lang'

/** Language for the current request: ?lang= (via proxy header) → cookie → browser → default. */
export async function getRequestLang(): Promise<Lang> {
  const h = await headers()
  const fromParam = h.get(LANG_HEADER)
  if (fromParam === 'en' || fromParam === 'es') return fromParam
  const cookieLang = (await cookies()).get(LANG_COOKIE)?.value
  if (cookieLang === 'en' || cookieLang === 'es') return cookieLang
  const browser = h.get('accept-language')?.toLowerCase() ?? ''
  if (browser) return browser.startsWith('es') ? 'es' : 'en'
  return DEFAULT_LANG
}

type Copy = { title: string; description: string; name?: string }

type Hero = { sub: string; title?: string; titlePre?: string; titleHighlight?: string; titlePost?: string }

const heroTitle = (h: Hero) =>
  (h.title ?? `${h.titlePre ?? ''}${h.titleHighlight ?? ''}${h.titlePost ?? ''}`).replace(/\s+/g, ' ').trim()

const product = (name: string, pick: (d: Dictionary) => Hero) => (d: Dictionary): Copy => {
  const h = pick(d)
  return { name, title: `${name} — ${heroTitle(h)}`, description: h.sub }
}

/** Every indexable page, its path and where its title/description come from (in both languages). */
export const PAGES = {
  home: {
    path: '/',
    priority: 1,
    copy: (d: Dictionary): Copy => ({ title: `Canon Platform — ${d.home.hero.title}`, description: d.home.hero.sub }),
  },
  workspace: {
    path: '/workspace',
    priority: 0.9,
    copy: (d: Dictionary): Copy => ({ name: 'Workspace', title: `Workspace — ${d.workspacePage.title}`, description: d.workspacePage.sub }),
  },
  fabrica: {
    path: '/fabrica-de-agentes',
    priority: 0.9,
    copy: (d: Dictionary): Copy => ({ name: d.shared.nav.agentFactory, title: `${d.shared.nav.agentFactory} — ${d.factoryPage.title}`, description: d.factoryPage.sub }),
  },
  zerotouch: { path: '/zerotouch', priority: 0.8, copy: product('ZeroTouch', (d) => d.zerotouch.hero) },
  onetouch: { path: '/onetouch', priority: 0.6, copy: product('OneTouch', (d) => d.onetouch.hero) },
  zerodrift: { path: '/zerodrift', priority: 0.8, copy: product('ZeroDrift', (d) => d.zerodrift.hero) },
  onedrift: { path: '/onedrift', priority: 0.6, copy: product('OneDrift', (d) => d.onedrift.hero) },
  zerospend: { path: '/zerospend', priority: 0.8, copy: product('ZeroSpend', (d) => d.zerospend.hero) },
  onespend: { path: '/onespend', priority: 0.6, copy: product('OneSpend', (d) => d.onespend.hero) },
  zerowaste: { path: '/zerowaste', priority: 0.8, copy: product('ZeroWaste', (d) => d.zerowaste.hero) },
  onewaste: { path: '/onewaste', priority: 0.6, copy: product('OneWaste', (d) => d.onewaste.hero) },
  zerolag: { path: '/zerolag', priority: 0.8, copy: product('ZeroLag', (d) => d.zerolag.hero) },
  onelag: { path: '/onelag', priority: 0.6, copy: product('OneLag', (d) => d.onelag.hero) },
  partners: {
    path: '/partners',
    priority: 0.7,
    copy: (d: Dictionary): Copy => ({ title: `Partners — ${d.partnersPage.title}`, description: d.partnersPage.sub }),
  },
  plataforma: {
    path: '/plataforma',
    priority: 0.7,
    copy: (d: Dictionary): Copy => ({ title: d.platformPage.title, description: d.platformPage.sub }),
  },
} as const

export type PageKey = keyof typeof PAGES

export function urlFor(path: string, lang: Lang) {
  const base = `${SITE_URL}${path}`
  return lang === 'en' ? `${base}?${LANG_PARAM}=en` : base
}

function alternates(path: string) {
  return {
    es: urlFor(path, 'es'),
    en: urlFor(path, 'en'),
    'x-default': urlFor(path, 'es'),
  }
}

/** Use as `export const generateMetadata = seoMetadata('zerotouch')` in a page. */
export function seoMetadata(key: PageKey) {
  return async function generateMetadata(): Promise<Metadata> {
    const lang = await getRequestLang()
    const page = PAGES[key]
    const { title, description } = page.copy(getDictionary(lang))
    const url = urlFor(page.path, lang)
    const image = `${SITE_URL}/og/${key}-${lang}.png`
    return {
      title: { absolute: title },
      description,
      alternates: { canonical: url, languages: alternates(page.path) },
      openGraph: {
        type: 'website',
        siteName: 'Canon Platform',
        title,
        description,
        url,
        locale: lang === 'es' ? 'es_419' : 'en_US',
        alternateLocale: lang === 'es' ? ['en_US'] : ['es_419'],
        images: [{ url: image, width: 1200, height: 630, alt: title }],
      },
      twitter: { card: 'summary_large_image', title, description, images: [image] },
    }
  }
}

export function sitemapEntries(): MetadataRoute.Sitemap {
  const now = new Date()
  return Object.values(PAGES).flatMap((page) =>
    (['es', 'en'] as const).map((lang) => ({
      url: urlFor(page.path, lang),
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: page.priority,
      alternates: { languages: alternates(page.path) },
    })),
  )
}

/** Organization + products, for search engines and AI agents. */
export function structuredData(lang: Lang) {
  const d = getDictionary(lang)
  const products = (Object.keys(PAGES) as PageKey[])
    .map((k) => ({ k, c: PAGES[k].copy(d) }))
    .filter(({ c }) => c.name)
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${SITE_URL}/#organization`,
        name: 'Canon Platform',
        url: SITE_URL,
        logo: `${SITE_URL}/icon.svg`,
        email: 'contact@canonplatform.com',
        description: d.home.hero.sub,
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: SITE_URL,
        name: 'Canon Platform',
        inLanguage: ['es', 'en'],
        publisher: { '@id': `${SITE_URL}/#organization` },
      },
      ...products.map(({ k, c }) => ({
        '@type': 'SoftwareApplication',
        name: c.name,
        url: urlFor(PAGES[k].path, lang),
        description: c.description,
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Web',
        inLanguage: lang,
        publisher: { '@id': `${SITE_URL}/#organization` },
      })),
    ],
  }
}
