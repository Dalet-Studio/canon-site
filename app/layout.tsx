import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import Script from 'next/script'
import { LanguageProvider } from '@/components/language-provider'
import { SITE_URL, getRequestLang, structuredData } from '@/lib/seo'
import './globals.css'

const _geistSans = Geist({ subsets: ['latin'] })
const _geistMono = Geist_Mono({ subsets: ['latin'] })

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Canon Platform — Agentes de IA y personas atendiendo tu operación, con control',
    template: '%s — Canon Platform',
  },
  description:
    'Canon Platform: atiende a tus clientes, resuelve incidentes y vigila tu nube con agentes de IA que trabajan bajo tus reglas. Lo importante lo aprueba una persona y todo queda registrado.',
  generator: 'v0.app',
  icons: {
    icon: '/icon.svg',
    apple: '/icon.svg',
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#0b0e1a',
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const lang = await getRequestLang()
  const plausibleDomain = process.env.PLAUSIBLE_DOMAIN || 'canonplatform.com'

  return (
    <html lang={lang} className="bg-background">
      <body className="font-sans antialiased" suppressHydrationWarning>
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData(lang)) }}
        />
        {/* Plausible: lightweight, cookie-free analytics — no consent banner needed. */}
        <Script
          defer
          data-domain={plausibleDomain}
          src="https://plausible.io/js/script.js"
          strategy="afterInteractive"
        />
        <LanguageProvider initialLang={lang}>{children}</LanguageProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
