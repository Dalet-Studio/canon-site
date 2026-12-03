/**
 * Builds the "origen" tag attached to every lead form submission, so emails
 * (and eventually a CRM) can be filtered by page and conversion type without
 * a real tracking backend.
 *
 * Format: "<route-without-slashes> / <conversion-type>"
 * Examples: "onespend / formulario-demo", "zerotouch / descarga-pdf"
 */
export const DEFAULT_LEAD_TYPE = 'formulario-demo'
export const WAITLIST_LEAD_TYPE = 'lista-espera'

export function getLeadOrigin(pathname: string | null | undefined, type: string = DEFAULT_LEAD_TYPE) {
  const route = (pathname ?? '').replace(/^\/+|\/+$/g, '')
  return `${route || 'home'} / ${type}`
}
