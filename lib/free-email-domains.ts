// Minimum list of free/consumer email domains. Leads using these are rejected —
// only work email addresses are accepted for demo access.
export const FREE_EMAIL_DOMAINS = new Set([
  'gmail.com',
  'googlemail.com',
  'hotmail.com',
  'outlook.com',
  'live.com',
  'msn.com',
  'yahoo.com',
  'yahoo.com.ar',
  'icloud.com',
  'me.com',
  'aol.com',
  'protonmail.com',
  'proton.me',
  'gmx.com',
  'mail.com',
  'yandex.com',
  'zoho.com',
  'tutanota.com',
])

export function isFreeEmailDomain(email: string): boolean {
  const domain = email.split('@')[1]?.trim().toLowerCase()
  if (!domain) return false
  return FREE_EMAIL_DOMAINS.has(domain)
}
