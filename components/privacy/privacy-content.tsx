'use client'

import Link from 'next/link'
import { useLanguage } from '@/components/language-provider'

export function PrivacyContent() {
  const { lang } = useLanguage()
  const isEnglish = lang === 'en'

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-3xl flex-col gap-8 px-6 py-20">
      <Link href="/" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
        Canon Platform
      </Link>
      <article className="flex flex-col gap-8">
        <header className="flex flex-col gap-3">
          <p className="text-sm font-medium uppercase tracking-[0.16em] text-brand">{isEnglish ? 'Legal' : 'Legal'}</p>
          <h1 className="text-balance text-4xl font-semibold tracking-tight">
            {isEnglish ? 'Privacy Policy' : 'Política de Privacidad'}
          </h1>
          <p className="text-sm text-muted-foreground">
            {isEnglish ? 'Last updated: August 11, 2026' : 'Última actualización: 11 de agosto de 2026'}
          </p>
        </header>
        {isEnglish ? (
          <section className="flex flex-col gap-4 leading-relaxed text-muted-foreground">
            <p>Canon Platform collects the minimum necessary to answer your request and run this site.</p>
            <h2 className="text-xl font-semibold text-foreground">Information we collect</h2>
            <p>When you contact us, we may collect your name, email address, company, product interest, and the message you submit. We also collect aggregated browsing data (pages visited, time on site) through analytics tools.</p>
            <h2 className="text-xl font-semibold text-foreground">How we use information</h2>
            <p>We use this information to communicate with you, respond to support or sales requests, and operate and secure Canon Platform. We do not sell your personal information.</p>
            <h2 className="text-xl font-semibold text-foreground">Who we share it with</h2>
            <p>We share information only with the providers that let us run this site (hosting and analytics). We do not share it with third parties for commercial purposes.</p>
            <h2 className="text-xl font-semibold text-foreground">How long we keep it</h2>
            <p>We keep your information for as long as there&apos;s an active or potential business conversation, and delete it on request.</p>
            <h2 className="text-xl font-semibold text-foreground">Cookies</h2>
            <p>We use analytics cookies to understand general site usage. We do not use advertising or cross-site tracking cookies.</p>
            <h2 className="text-xl font-semibold text-foreground">Your rights</h2>
            <p>You can request access to, correction of, or deletion of your data by writing to <a className="text-brand hover:underline" href="mailto:contact@canonplatform.com">contact@canonplatform.com</a>.</p>
            <h2 className="text-xl font-semibold text-foreground">Contact</h2>
            <p>For privacy questions, email <a className="text-brand hover:underline" href="mailto:contact@canonplatform.com">contact@canonplatform.com</a>.</p>
          </section>
        ) : (
          <section className="flex flex-col gap-4 leading-relaxed text-muted-foreground">
            <p>Canon Platform recolecta lo mínimo necesario para responder tu consulta y operar este sitio.</p>
            <h2 className="text-xl font-semibold text-foreground">Información que recolectamos</h2>
            <p>Cuando nos contactas, podemos recolectar tu nombre, dirección de email, empresa, producto de interés y el mensaje que nos envías. También recolectamos datos de navegación agregados (páginas visitadas, tiempo en el sitio) mediante herramientas de analítica.</p>
            <h2 className="text-xl font-semibold text-foreground">Cómo usamos la información</h2>
            <p>Usamos esta información para comunicarnos contigo, responder consultas comerciales o de soporte, y operar y proteger Canon Platform. No vendemos tu información personal.</p>
            <h2 className="text-xl font-semibold text-foreground">Con quién la compartimos</h2>
            <p>Compartimos información únicamente con los proveedores que nos permiten operar este sitio (hosting y analítica). No la compartimos con terceros con fines comerciales.</p>
            <h2 className="text-xl font-semibold text-foreground">Cuánto tiempo la conservamos</h2>
            <p>Conservamos tu información mientras exista una conversación comercial activa o potencial, y la eliminamos a pedido.</p>
            <h2 className="text-xl font-semibold text-foreground">Cookies</h2>
            <p>Usamos cookies de analítica para entender el uso general del sitio. No usamos cookies publicitarias ni de seguimiento entre sitios.</p>
            <h2 className="text-xl font-semibold text-foreground">Tus derechos</h2>
            <p>Puedes solicitar acceso, corrección o eliminación de tus datos escribiendo a <a className="text-brand hover:underline" href="mailto:contact@canonplatform.com">contact@canonplatform.com</a>.</p>
            <h2 className="text-xl font-semibold text-foreground">Contacto</h2>
            <p>Para consultas sobre privacidad, escríbenos a <a className="text-brand hover:underline" href="mailto:contact@canonplatform.com">contact@canonplatform.com</a>.</p>
          </section>
        )}
      </article>
    </main>
  )
}
