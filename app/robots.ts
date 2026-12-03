import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/seo'

// Open to search engines and AI agents alike (GPTBot, ClaudeBot, PerplexityBot…).
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: ['/api/'] }],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  }
}
