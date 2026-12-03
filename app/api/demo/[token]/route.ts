import { NextResponse } from 'next/server'
import { verifyDemoToken } from '@/lib/demo-token'
import type { Lang } from '@/lib/i18n'

const SESSION_COOKIE = 'canon_demo_session'
const SESSION_MAX_AGE = 60 * 60 * 24 * 7 // 7 days, matches the token's expiry

function expiredPageHtml(lang: Lang) {
  const copy =
    lang === 'en'
      ? {
          title: 'Access link expired',
          message: "This access link has expired. Request a new one and we'll email it to you.",
          name: 'Name',
          email: 'Work email',
          submit: 'Request new access',
          sending: 'Sending…',
          success: "Done — check your inbox for the new access link.",
          genericError: 'Something went wrong. Please try again.',
        }
      : {
          title: 'El acceso venció',
          message: 'Este acceso venció. Solicita uno nuevo y te lo enviamos al correo.',
          name: 'Nombre',
          email: 'Email corporativo',
          submit: 'Solicitar acceso nuevo',
          sending: 'Enviando…',
          success: 'Listo — revisa tu correo, te llegó el nuevo acceso.',
          genericError: 'Algo salió mal. Intenta de nuevo.',
        }

  return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>${copy.title} — Canon Platform</title>
<style>
  body { font-family: system-ui, sans-serif; background: #fafafa; color: #111; display: flex; min-height: 100vh; align-items: center; justify-content: center; margin: 0; padding: 24px; }
  main { max-width: 420px; width: 100%; background: #fff; border: 1px solid #e5e5e5; border-radius: 12px; padding: 32px; }
  h1 { font-size: 20px; margin: 0 0 12px; }
  p { line-height: 1.6; color: #444; margin: 0 0 20px; font-size: 14px; }
  label { display: block; font-size: 13px; font-weight: 600; margin-bottom: 6px; }
  input { width: 100%; box-sizing: border-box; padding: 10px 12px; border: 1px solid #ccc; border-radius: 6px; font-size: 14px; margin-bottom: 14px; }
  button { width: 100%; padding: 12px; background: #111; color: #fff; border: none; border-radius: 6px; font-size: 14px; font-weight: 600; cursor: pointer; }
  button:disabled { opacity: 0.6; cursor: default; }
  #status { font-size: 13px; margin-top: 12px; }
  #status.error { color: #b91c1c; }
  #status.success { color: #15803d; }
</style>
</head>
<body>
  <main>
    <h1>${copy.title}</h1>
    <p>${copy.message}</p>
    <form id="access-form">
      <label for="nombre">${copy.name}</label>
      <input id="nombre" name="nombre" type="text" required />
      <label for="email">${copy.email}</label>
      <input id="email" name="email" type="email" required />
      <button type="submit">${copy.submit}</button>
      <p id="status" role="status"></p>
    </form>
  </main>
  <script>
    var form = document.getElementById('access-form');
    var statusEl = document.getElementById('status');
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var button = form.querySelector('button');
      var nombre = document.getElementById('nombre').value;
      var email = document.getElementById('email').value;
      button.disabled = true;
      statusEl.className = '';
      statusEl.textContent = ${JSON.stringify(copy.sending)};
      fetch('/api/access', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nombre: nombre, email: email, locale: ${JSON.stringify(lang)} }),
      })
        .then(function (res) {
          return res.json().then(function (data) {
            if (!res.ok) throw new Error(data.error || ${JSON.stringify(copy.genericError)});
            statusEl.className = 'success';
            statusEl.textContent = ${JSON.stringify(copy.success)};
          });
        })
        .catch(function (err) {
          statusEl.className = 'error';
          statusEl.textContent = err.message || ${JSON.stringify(copy.genericError)};
          button.disabled = false;
        });
    });
  </script>
</body>
</html>`
}

export async function GET(request: Request, { params }: { params: Promise<{ token: string }> }) {
  const { token } = await params
  const url = new URL(request.url)
  const lang: Lang = url.searchParams.get('lang') === 'en' ? 'en' : 'es'

  const result = await verifyDemoToken(token)

  if (!result.ok) {
    return new NextResponse(expiredPageHtml(lang), {
      status: 200,
      headers: { 'Content-Type': 'text/html; charset=utf-8' },
    })
  }

  const demoBaseUrl = process.env.DEMO_BASE_URL
  if (!demoBaseUrl) {
    console.log('[v0] Falta DEMO_BASE_URL: no se puede redirigir al demo en vivo')
    return NextResponse.json({ error: 'DEMO_BASE_URL no está configurado.' }, { status: 503 })
  }

  const response = NextResponse.redirect(demoBaseUrl, { status: 307 })
  response.cookies.set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: true,
    sameSite: 'lax',
    path: '/',
    maxAge: SESSION_MAX_AGE,
  })
  return response
}
