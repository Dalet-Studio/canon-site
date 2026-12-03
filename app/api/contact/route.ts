import { NextResponse } from 'next/server'
import { Resend } from 'resend'

const TO_EMAIL = 'contact@canonplatform.com'

// Only the "mail.canonplatform.com" subdomain is verified in Resend, so any
// sender on the bare "canonplatform.com" domain is rejected with a 403. If the
// configured sender uses the unverified base domain, rewrite it to the verified
// subdomain. Supports both "addr@domain" and "Name <addr@domain>" formats.
function resolveSender(raw: string) {
  return raw.replace(/@canonplatform\.com(>?)\s*$/i, '@mail.canonplatform.com$1')
}

const PRODUCTS = [
  'Canon Platform',
  'ZeroTouch',
  'ZeroDrift',
  'ZeroWaste',
  'ZeroSpend',
  'ZeroLag',
  'OneSpend',
  'OneTouch',
  'OneLag',
  'OneDrift',
  'OneWaste',
] as const
type Product = (typeof PRODUCTS)[number]

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function escapeHtml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

export async function POST(request: Request) {
  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'Cuerpo inválido.' }, { status: 400 })
  }

  const {
    name,
    email,
    message = '',
    product,
    lang,
    company = '',
    origen = '',
  } = (body ?? {}) as Record<string, unknown>

  // Honeypot: if the hidden "company" field is filled, treat as spam and no-op.
  if (typeof company === 'string' && company.trim() !== '') {
    return NextResponse.json({ ok: true })
  }

  if (typeof name !== 'string' || name.trim() === '') {
    return NextResponse.json({ error: 'El nombre es obligatorio.' }, { status: 400 })
  }
  if (typeof email !== 'string' || !EMAIL_RE.test(email)) {
    return NextResponse.json({ error: 'Email inválido.' }, { status: 400 })
  }

  const safeProduct: Product = PRODUCTS.includes(product as Product)
    ? (product as Product)
    : 'Canon Platform'
  const idioma = lang === 'en' ? 'English' : 'Español'
  const safeMessage = typeof message === 'string' ? message : ''
  const safeOrigen = typeof origen === 'string' ? origen.trim() : ''

  const apiKey = process.env.RESEND_API_KEY
  const fromRaw = process.env.CONTACT_FROM_EMAIL
  if (!apiKey || !fromRaw) {
    console.log('[v0] Falta RESEND_API_KEY o CONTACT_FROM_EMAIL')
    return NextResponse.json(
      { error: 'El servicio de email no está configurado.' },
      { status: 503 },
    )
  }
  const from = resolveSender(fromRaw)

  const resend = new Resend(apiKey)

  const rows: Array<[string, string]> = [
    ['Origen', safeOrigen || '—'],
    ['Producto', safeProduct],
    ['Idioma', idioma],
    ['Nombre', name.trim()],
    ['Email', email.trim()],
    ['Mensaje', safeMessage.trim() || '—'],
  ]

  const subject = safeOrigen ? `Lead — ${safeOrigen}` : `Nueva consulta — ${safeProduct}`

  const text = rows.map(([label, val]) => `${label}: ${val}`).join('\n')
  const html = `
    <div style="font-family:system-ui,sans-serif;font-size:14px;line-height:1.6;color:#111">
      <h2 style="margin:0 0 12px">${escapeHtml(subject)}</h2>
      <table style="border-collapse:collapse">
        ${rows
          .map(
            ([label, val]) =>
              `<tr><td style="padding:4px 12px 4px 0;font-weight:600;vertical-align:top">${escapeHtml(
                label,
              )}</td><td style="padding:4px 0;white-space:pre-wrap">${escapeHtml(val)}</td></tr>`,
          )
          .join('')}
      </table>
    </div>`

  try {
    const { error } = await resend.emails.send({
      from,
      to: TO_EMAIL,
      replyTo: email.trim(),
      subject,
      text,
      html,
    })
    if (error) {
      console.log('[v0] Error de Resend:', error)
      return NextResponse.json({ error: 'No se pudo enviar el email.' }, { status: 502 })
    }
  } catch (err) {
    console.log('[v0] Excepción al enviar email:', err)
    return NextResponse.json({ error: 'No se pudo enviar el email.' }, { status: 502 })
  }

  return NextResponse.json({ ok: true })
}
