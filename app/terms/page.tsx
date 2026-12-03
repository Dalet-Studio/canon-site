import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Terms of Service | Canon Platform',
  description: 'Terms of service for Canon Platform.',
  robots: { index: false, follow: false },
}

export default function TermsPage() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-3xl flex-col gap-8 px-6 py-20">
      <Link href="/" className="text-sm text-muted-foreground hover:text-foreground">
        Canon Platform
      </Link>
      <article className="flex flex-col gap-8">
        <header className="flex flex-col gap-3">
          <p className="text-sm font-medium uppercase tracking-[0.16em] text-brand">Legal</p>
          <h1 className="text-balance text-4xl font-semibold tracking-tight">Terms of Service</h1>
          <p className="text-sm text-muted-foreground">Last updated: August 11, 2026</p>
        </header>
        <section className="flex flex-col gap-4 leading-relaxed text-muted-foreground">
          <p>These Terms of Service govern your access to and use of Canon Platform websites, products, and services.</p>
          <h2 className="text-xl font-semibold text-foreground">Acceptable use</h2>
          <p>You agree to use Canon Platform lawfully, respect the rights of others, and avoid attempting to disrupt, reverse engineer, or gain unauthorized access to the service.</p>
          <h2 className="text-xl font-semibold text-foreground">Our services</h2>
          <p>Features may change as we improve our products. We will make reasonable efforts to keep the services available and secure, but do not guarantee uninterrupted operation.</p>
          <h2 className="text-xl font-semibold text-foreground">Contact</h2>
          <p>Questions about these terms can be sent to <a className="text-brand hover:underline" href="mailto:contact@canonplatform.com">contact@canonplatform.com</a>.</p>
        </section>
      </article>
    </main>
  )
}
