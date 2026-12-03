import { NextResponse, type NextRequest } from 'next/server'

/**
 * Subdomain routing.
 *
 * In Next.js 16 `middleware.ts` was renamed to `proxy.ts` (the old filename still
 * works). This runs on every request, reads the Host header, and REWRITES — never
 * redirects — so each product can live on its own subdomain of the same deployment:
 *
 *   zerotouch.example.com -> /zerotouch
 *   zerodrift.example.com -> /zerodrift
 *   example.com / www     -> /
 *
 * Vercel wildcard domain setup:
 * 1. Project → Settings → Domains, add the apex domain (example.com) and `*.example.com`.
 * 2. Add the DNS records Vercel shows: an A/ALIAS record for the apex and a CNAME
 *    `*` → `cname.vercel-dns.com` for the wildcard.
 * 3. Vercel issues a wildcard TLS certificate automatically, so any
 *    `<product>.example.com` hits this deployment and gets rewritten below.
 * 4. Locally you can test with `zerotouch.localhost:3000` (the port is ignored here).
 */

const SUBDOMAIN_ROUTES: Record<string, string> = {
  zerotouch: '/zerotouch',
  zerodrift: '/zerodrift',
}

const RESERVED = new Set(['www', 'localhost'])

function getSubdomain(host: string): string | null {
  // Strip the port: `zerotouch.localhost:3000` -> `zerotouch.localhost`
  const hostname = host.split(':')[0].toLowerCase()
  const parts = hostname.split('.')

  // Local development: `zerotouch.localhost`
  if (parts.at(-1) === 'localhost') {
    return parts.length > 1 ? parts[0] : null
  }

  // Vercel preview URLs (`my-app-git-branch.vercel.app`) have no product subdomain.
  if (hostname.endsWith('.vercel.app')) {
    return null
  }

  // apex domain (example.com) has 2 parts, subdomain (zerodrift.example.com) has 3+
  if (parts.length < 3) {
    return null
  }

  return parts[0]
}

/**
 * `?lang=en` / `?lang=es` gives each language its own crawlable URL. It's passed to the
 * app as a request header (read by getRequestLang) and wins over the cookie.
 */
function withLang(request: NextRequest) {
  const lang = request.nextUrl.searchParams.get('lang')
  if (lang !== 'en' && lang !== 'es') return undefined
  const requestHeaders = new Headers(request.headers)
  requestHeaders.set('x-canon-lang', lang)
  return { request: { headers: requestHeaders } }
}

export function proxy(request: NextRequest) {
  const host = request.headers.get('host') ?? ''
  const subdomain = getSubdomain(host)
  const init = withLang(request)

  if (!subdomain || RESERVED.has(subdomain)) {
    return NextResponse.next(init)
  }

  const route = SUBDOMAIN_ROUTES[subdomain]
  if (!route) {
    return NextResponse.next(init)
  }

  const { pathname } = request.nextUrl

  // Only rewrite the subdomain root; deeper paths pass through untouched.
  if (pathname === '/') {
    const url = request.nextUrl.clone()
    url.pathname = route
    return NextResponse.rewrite(url, init)
  }

  return NextResponse.next(init)
}

export const config = {
  matcher: ['/((?!_next/|api/|.*\\..*).*)'],
}
