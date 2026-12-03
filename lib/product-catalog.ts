// Central per-product configuration, used by the lead-capture flow (LeadForm →
// /api/access → outbound email).
//
// `pdfUrl` and `videoUrl` are public URLs with NO token — they're meant to be
// forwarded internally by the recipient, so they must work for anyone who
// receives them. Only the demo link itself is personal and carries a token.
//
// When a product has no PDF or video loaded yet, leave the field `undefined`
// and the corresponding line is omitted from the email.
export const PRODUCTS = [
  'Canon Platform',
  'Workspace',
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

export type Product = (typeof PRODUCTS)[number]

export type ProductConfig = {
  /** Visible product name, e.g. for email greetings and subjects. */
  nombre: string
  /** Whether this product has a live demo (`true`) or is waitlist-only (`false`). */
  demo: boolean
  pdfUrl?: string
  videoUrl?: string
}

export const PRODUCT_CATALOG: Record<Product, ProductConfig> = {
  'Canon Platform': { nombre: 'Canon Platform', demo: true },
  Workspace: { nombre: 'Workspace', demo: true },
  ZeroTouch: { nombre: 'ZeroTouch', demo: true, pdfUrl: '/materiales/zerotouch-onetouch.pdf' },
  ZeroDrift: { nombre: 'ZeroDrift', demo: true, pdfUrl: '/materiales/zerodrift-onedrift.pdf' },
  ZeroWaste: { nombre: 'ZeroWaste', demo: false, pdfUrl: '/materiales/zerowaste-onewaste.pdf' },
  ZeroSpend: { nombre: 'ZeroSpend', demo: true, pdfUrl: '/materiales/zerospend-onespend.pdf' },
  ZeroLag: { nombre: 'ZeroLag', demo: true, pdfUrl: '/materiales/zerolag-onelag.pdf' },
  OneSpend: { nombre: 'OneSpend', demo: true, pdfUrl: '/materiales/zerospend-onespend.pdf' },
  OneTouch: { nombre: 'OneTouch', demo: true, pdfUrl: '/materiales/zerotouch-onetouch.pdf' },
  OneLag: { nombre: 'OneLag', demo: true, pdfUrl: '/materiales/zerolag-onelag.pdf' },
  OneDrift: { nombre: 'OneDrift', demo: true, pdfUrl: '/materiales/zerodrift-onedrift.pdf' },
  OneWaste: { nombre: 'OneWaste', demo: false, pdfUrl: '/materiales/zerowaste-onewaste.pdf' },
}

export function isProduct(value: unknown): value is Product {
  return typeof value === 'string' && (PRODUCTS as readonly string[]).includes(value)
}

export function getProductConfig(product: Product): ProductConfig {
  return PRODUCT_CATALOG[product] ?? { nombre: product, demo: false }
}
