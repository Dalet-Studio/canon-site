import type { Lang } from '@/lib/i18n'
import type { Product } from '@/lib/product-catalog'

export function escapeHtml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

type AccessEmailInput = {
  lang: Lang
  nombre: string
  producto: Product
  demoUrl: string
  pdfUrl?: string
  videoUrl?: string
}

export function buildAccessEmail({
  lang,
  nombre,
  producto,
  demoUrl,
  pdfUrl,
  videoUrl,
}: AccessEmailInput): { subject: string; html: string; text: string } {
  const safeNombre = escapeHtml(nombre)
  const safeProducto = escapeHtml(producto)

  const copy =
    lang === 'en'
      ? {
          subject: `Your ${producto} demo access — Canon Platform`,
          greeting: `Hi ${safeNombre},`,
          intro: `Here's everything you need to explore ${safeProducto}:`,
          button: 'Enter the demo',
          expiry: "This access is personal and expires in 7 days. No password needed.",
          pdfLabel: 'Download the product sheet (PDF)',
          videoLabel: 'See how it works, in 4 minutes (video)',
          callToAction:
            "If you'd like a live walkthrough with your questions answered, just reply to this email and we'll set up a call.",
          signature: 'The Canon Platform team',
          unsubscribe: "If you'd rather not hear from us again, reply with the word UNSUBSCRIBE.",
        }
      : {
          subject: `Tu acceso al demo de ${producto} — Canon Platform`,
          greeting: `Hola ${safeNombre}:`,
          intro: `Aquí tienes todo para conocer ${safeProducto}:`,
          button: 'Entrar al demo',
          expiry: 'El acceso es personal y vence en 7 días. No necesitas contraseña.',
          pdfLabel: 'Descargar la hoja del producto (PDF)',
          videoLabel: 'Ver cómo funciona, en 4 minutos (video)',
          callToAction:
            'Si quieres que te lo mostremos en vivo y respondamos tus preguntas, responde este correo y coordinamos una llamada.',
          signature: 'Equipo de Canon Platform',
          unsubscribe: 'Si no quieres recibir más mensajes, responde con la palabra BAJA.',
        }

  const links = [
    pdfUrl ? `<p style="margin:0 0 8px"><a href="${escapeHtml(pdfUrl)}" style="color:#111;text-decoration:underline">→ ${copy.pdfLabel}</a></p>` : '',
    videoUrl
      ? `<p style="margin:0 0 8px"><a href="${escapeHtml(videoUrl)}" style="color:#111;text-decoration:underline">→ ${copy.videoLabel}</a></p>`
      : '',
  ]
    .filter(Boolean)
    .join('')

  const linksText = [
    pdfUrl ? `→ ${copy.pdfLabel}: ${pdfUrl}` : '',
    videoUrl ? `→ ${copy.videoLabel}: ${videoUrl}` : '',
  ]
    .filter(Boolean)
    .join('\n')

  const html = `
    <div style="font-family:system-ui,sans-serif;font-size:15px;line-height:1.6;color:#111;background:#fff;max-width:520px;margin:0 auto;padding:24px 4px">
      <p style="margin:0 0 16px">${copy.greeting}</p>
      <p style="margin:0 0 20px">${copy.intro}</p>
      <p style="margin:0 0 20px">
        <a href="${escapeHtml(demoUrl)}" style="display:inline-block;background:#111;color:#fff;text-decoration:none;padding:12px 24px;border-radius:6px;font-weight:600">${copy.button}</a>
      </p>
      <p style="margin:0 0 20px;color:#555;font-size:13px">${copy.expiry}</p>
      ${links}
      <p style="margin:20px 0 20px">${copy.callToAction}</p>
      <p style="margin:0 0 4px">${copy.signature}</p>
      <hr style="border:none;border-top:1px solid #e5e5e5;margin:24px 0 12px" />
      <p style="margin:0;color:#888;font-size:12px">${copy.unsubscribe}</p>
    </div>`

  const text = [
    copy.greeting,
    '',
    copy.intro,
    '',
    `${copy.button}: ${demoUrl}`,
    '',
    copy.expiry,
    linksText,
    '',
    copy.callToAction,
    '',
    copy.signature,
    '',
    '---',
    copy.unsubscribe,
  ]
    .filter((line, i, arr) => !(line === '' && arr[i - 1] === ''))
    .join('\n')

  return { subject: copy.subject, html, text }
}
