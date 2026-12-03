import { NextResponse } from 'next/server'
import { Resend } from 'resend'
import { isFreeEmailDomain } from '@/lib/free-email-domains'
import { isProduct, getProductConfig, type Product } from '@/lib/product-catalog'
import { signDemoToken } from '@/lib/demo-token'
import { buildAccessEmail, escapeHtml } from '@/lib/access-email'
import type { Lang } from '@/lib/i18n'

const NOTIFY_EMAIL = process.env.NOTIFY_EMAIL

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

// Only the "mail.canonplatform.com" subdomain is verified in Resend, so any
// sender on the bare "canonplatform.com" domain is rejected with a 403. If the
// configured sender uses the unverified base domain, rewrite it to the verified
// subdomain. Supports both "addr@domain" and "Name <addr@domain>" formats.
function resolveSender(raw: string) {
  return raw.replace(/@canonplatform\.com(>?)\s*$/i, '@mail.canonplatform.com$1')
}

function messages(lang: Lang) {
  return {
    invalidBody: lang === 'en' ? 'Please complete this field.' : 'Completa este campo.',
    nameRequired: lang === 'en' ? 'Please complete this field.' : 'Completa este campo.',
    invalidEmail: lang === 'en' ? 'Please check the email address.' : 'Revisa la dirección de correo.',
    freeEmail: lang === 'en' ? 'Please use your work email.' : 'Usa tu email corporativo, por favor.',
    notConfigured:
      lang === 'en'
        ? "We couldn't send your access. Please try again in a few minutes."
        : 'No pudimos enviarte el acceso. Intenta de nuevo en unos minutos.',
    sendFailed:
      lang === 'en'
        ? "We couldn't send your access. Please try again in a few minutes."
        : 'No pudimos enviarte el acceso. Intenta de nuevo en unos minutos.',
  }
}

export async function POST(request: Request) {
  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: messages('es').invalidBody }, { status: 400 })
  }

  const { nombre, email, producto, origen = '', locale } = (body ?? {}) as Record<string, unknown>

  const lang: Lang = locale === 'en' ? 'en' : 'es'
  const m = messages(lang)

  if (typeof nombre !== 'string' || nombre.trim() === '') {
    return NextResponse.json({ error: m.nameRequired }, { status: 400 })
  }
  if (typeof email !== 'string' || !EMAIL_RE.test(email.trim())) {
    return NextResponse.json({ error: m.invalidEmail }, { status: 400 })
  }
  const safeEmail = email.trim()
  if (isFreeEmailDomain(safeEmail)) {
    return NextResponse.json({ error: m.freeEmail }, { status: 422 })
  }

  const safeProduct: Product = isProduct(producto) ? producto : 'Canon Platform'
  const safeOrigen = typeof origen === 'string' ? origen.trim() : ''
  const safeNombre = nombre.trim()

  const apiKey = process.env.RESEND_API_KEY
  const fromRaw = process.env.CONTACT_FROM_EMAIL
  if (!apiKey || !fromRaw) {
    console.log('[v0] Falta RESEND_API_KEY o CONTACT_FROM_EMAIL')
    return NextResponse.json({ error: m.notConfigured }, { status: 503 })
  }
  const from = resolveSender(fromRaw)
  const resend = new Resend(apiKey)

  let token: string
  try {
    token = await signDemoToken({ email: safeEmail, producto: safeProduct })
  } catch (err) {
    console.log('[v0] No se pudo firmar el token de acceso:', err)
    return NextResponse.json({ error: m.notConfigured }, { status: 503 })
  }

  const origin = new URL(request.url).origin
  const demoUrl = `${origin}/api/demo/${token}?lang=${lang}`
  const { pdfUrl, videoUrl } = getProductConfig(safeProduct)

  const visitorEmail = buildAccessEmail({
    lang,
    nombre: safeNombre,
    producto: safeProduct,
    demoUrl,
    pdfUrl,
    videoUrl,
  })

  try {
    const { error } = await resend.emails.send({
      from,
      to: safeEmail,
      subject: visitorEmail.subject,
      text: visitorEmail.text,
      html: visitorEmail.html,
    })
    if (error) {
      console.log('[v0] Error de Resend (visitante):', error)
      return NextResponse.json({ error: m.sendFailed }, { status: 502 })
    }
  } catch (err) {
    console.log('[v0] Excepción al enviar email al visitante:', err)
    return NextResponse.json({ error: m.sendFailed }, { status: 502 })
  }

  if (NOTIFY_EMAIL) {
    const fecha = new Date().toISOString()
    const rows: Array<[string, string]> = [
      ['Nombre', safeNombre],
      ['Email', safeEmail],
      ['Producto', safeProduct],
      ['Origen', safeOrigen || '—'],
      ['Fecha', fecha],
    ]
    const notifySubject = `Lead — ${safeOrigen || safeProduct}`
    const notifyText = rows.map(([label, val]) => `${label}: ${val}`).join('\n')
    const notifyHtml = `
      <div style="font-family:system-ui,sans-serif;font-size:14px;line-height:1.6;color:#111">
        <h2 style="margin:0 0 12px">${escapeHtml(notifySubject)}</h2>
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
        to: NOTIFY_EMAIL,
        replyTo: safeEmail,
        subject: notifySubject,
        text: notifyText,
        html: notifyHtml,
      })
      if (error) {
        console.log('[v0] Error de Resend (aviso interno):', error)
      }
    } catch (err) {
      console.log('[v0] Excepción al enviar el aviso interno:', err)
    }
  } else {
    console.log('[v0] Falta NOTIFY_EMAIL: no se envió el aviso interno del lead')
  }

  return NextResponse.json({ ok: true })
}
