import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/siteUrl'

const routes = ['', '/adventures', '/destinations', '/calendar', '/activities', '/aerobics', '/shop', '/gallery', '/about', '/contact', '/privacy', '/cookies', '/terms']

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((path) => ({
    url: `${SITE_URL}${path}`,
    changeFrequency: path === '/adventures' || path === '/calendar' ? 'daily' : 'monthly',
    priority: path === '' ? 1 : ['/privacy', '/cookies', '/terms'].includes(path) ? 0.3 : 0.8,
  }))
}
