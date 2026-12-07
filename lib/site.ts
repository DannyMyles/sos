/**
 * Business details and editable page content for this site, managed in
 * Admin → Settings and served by the shared API (GET /api/v1/app).
 * Fallbacks keep the site usable if the API is briefly unreachable.
 */
import { BRAND_NAME, EMAIL, HOURS, LOCATION, PHONE_DISPLAY, WHATSAPP_NUMBER } from './contact'

export interface TitledText {
  title: string
  text: string
}

export interface PageHeaderContent {
  eyebrow?: string
  title?: string
  highlight?: string
  subtitle?: string
  imageUrl?: string
}

export interface TeamMember {
  name: string
  role: string
  bio: string
  imageUrl?: string
  expertise?: string[]
}

export interface SiteSettings {
  brand?: { primaryColor?: string; secondaryColor?: string; logoUrl?: string }
  hero?: {
    eyebrow?: string
    title?: string
    highlight?: string
    subtitle?: string
    imageUrl?: string
    primaryCtaLabel?: string
    primaryCtaUrl?: string
    secondaryCtaLabel?: string
    secondaryCtaUrl?: string
    perks?: string[]
  }
  social?: Partial<Record<'instagram' | 'facebook' | 'tiktok' | 'youtube' | 'x' | 'linkedin', string>>
  hours?: string
  secondaryEmail?: string
  mapUrl?: string
  about?: { headline?: string; body?: string; mission?: string; vision?: string; story?: string; imageUrl?: string }
  pages?: Record<string, PageHeaderContent>
  team?: TeamMember[]
  stats?: { value: string; label: string }[]
  steps?: TitledText[]
  highlights?: TitledText[]
  values?: TitledText[]
  corporate?: { headline?: string; subtitle?: string; imageUrl?: string; minGroupForQuote?: number }
  booking?: { whatsappNotice?: string; successMessage?: string }
  email?: { footerNote?: string; signature?: string }
  seo?: { description?: string }
}

export interface SiteInfo {
  key: string
  name: string
  tagline: string | null
  whatsappNumber: string | null
  contactEmail: string | null
  contactPhone: string | null
  location: string | null
  settings: SiteSettings
}

export const FALLBACK_SITE: SiteInfo = {
  key: 'sos',
  name: BRAND_NAME,
  tagline: 'Fun & Fitness',
  whatsappNumber: WHATSAPP_NUMBER,
  contactEmail: EMAIL,
  contactPhone: PHONE_DISPLAY,
  location: LOCATION,
  settings: { hours: HOURS },
}

/**
 * Presentation mode: page wording, photos and the activity/class/package lists
 * come from this codebase instead of Admin → Settings / Activities & classes.
 * Live data still loads: adventure & event dates, bookings, enquiries, the shop
 * and contact details. Set NEXT_PUBLIC_STATIC_CONTENT=off at go-live.
 */
export const STATIC_CONTENT = process.env.NEXT_PUBLIC_STATIC_CONTENT !== 'off'

/** In presentation mode keep only business facts from the settings, not page copy. */
function liveSettings(settings: SiteSettings): SiteSettings {
  if (!STATIC_CONTENT) return settings
  const { hours, social, secondaryEmail, mapUrl } = settings
  return { hours: hours || HOURS, social, secondaryEmail, mapUrl }
}

const BACKEND_URL = (process.env.BACKEND_URL || 'http://localhost:4000').replace(/\/+$/, '')
const APP_KEY = process.env.NEXT_PUBLIC_APP_KEY || 'sos'

/** Server-side: cached for a minute, so edits in the admin show up quickly. */
export async function getSite(): Promise<SiteInfo> {
  try {
    const res = await fetch(`${BACKEND_URL}/api/v1/app`, {
      headers: { 'x-app-key': APP_KEY },
      next: { revalidate: 60, tags: ['site'] },
    })
    if (!res.ok) throw new Error(String(res.status))
    const data = (await res.json()) as SiteInfo
    const site = { ...FALLBACK_SITE, ...data, settings: liveSettings(data.settings ?? {}) }
    return STATIC_CONTENT ? { ...site, tagline: FALLBACK_SITE.tagline } : site
  } catch {
    return FALLBACK_SITE
  }
}

/** Banner copy for an inner page: Admin → Settings → Page headers, else the given defaults. */
export function pageHeader<T extends PageHeaderContent>(site: Pick<SiteInfo, 'settings'>, key: string, defaults: T): T {
  const saved = site.settings.pages?.[key] ?? {}
  const merged = { ...defaults } as T
  for (const [k, v] of Object.entries(saved)) if (v) (merged as Record<string, unknown>)[k] = v
  return merged
}

export function waLink(site: Pick<SiteInfo, 'whatsappNumber'>, message?: string) {
  const number = (site.whatsappNumber || WHATSAPP_NUMBER).replace(/\D/g, '')
  return `https://wa.me/${number}${message ? `?text=${encodeURIComponent(message)}` : ''}`
}

export function telHref(phone: string | null | undefined) {
  return phone ? `tel:${phone.replace(/[^\d+]/g, '')}` : undefined
}

/**
 * Site-wide navigation and service content, shared by the header, footer and
 * pages so every link points to the same place.
 */
export const NAV_LINKS = [
  { name: 'Home', path: '/' },
  { name: 'Adventures', path: '/adventures' },
  { name: 'Destinations', path: '/destinations' },
  { name: 'Events', path: '/events' },
  { name: 'Calendar', path: '/calendar' },
  { name: 'Activities', path: '/activities' },
  { name: 'Fitness', path: '/aerobics' },
  { name: 'Corporate', path: '/corporate' },
  { name: 'Shop', path: '/shop' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'About', path: '/about' },
  { name: 'Contact', path: '/contact' },
] as const

export const SERVICES = [
  {
    key: 'adventures',
    name: 'Group Adventures',
    href: '/adventures',
    blurb: 'Rafting, climbing, cycling and safaris on fixed dates. Pick a trip, bring your crew and confirm on WhatsApp.',
    cta: 'See adventures',
  },
  {
    key: 'private',
    name: 'Private & Corporate Trips',
    href: '/corporate',
    blurb: 'Your team, club or friends on an adventure built around your date and group size.',
    cta: 'Plan a trip',
  },
  {
    key: 'activities',
    name: 'Outdoor Activities',
    href: '/activities',
    blurb: 'Nature walks, rock climbing, wildlife photography and survival skills.',
    cta: 'Explore activities',
  },
  {
    key: 'aerobics',
    name: 'Adventure Fitness',
    href: '/aerobics',
    blurb: 'Train for the trail with outdoor HIIT, trail running, bootcamp and yoga, led by certified coaches.',
    cta: 'View classes',
  },
] as const

/**
 * Adventure types, matching the categories used for events in the admin, so
 * each tile opens the Adventures page filtered to that type.
 */
export const ADVENTURE_TYPES = [
  { category: 'Trekking', name: 'Trekking', place: 'Mt. Kenya', image: 'mountain' },
  { category: 'Water Sports', name: 'River Rafting', place: 'Sagana', image: 'rafting' },
  { category: 'Climbing', name: 'Rock Climbing', place: 'Hell’s Gate', image: 'climbing' },
  { category: 'Cycling', name: 'Cycling', place: 'Diani', image: 'cycling' },
  { category: 'Safari', name: 'Safari', place: 'Lake Magadi', image: 'desert' },
  { category: 'Exploration', name: 'Forest Exploration', place: 'Karura Forest', image: 'forest' },
] as const

/**
 * Photos used across the site (Unsplash License). `mountain` is Point Lenana on
 * Mt. Kenya (Bj Pearce), `desert` is now an elephant in Nairobi National Park
 * (Cody McLain) and `diani` is Kongo River Beach, Diani (Ezekiel Kilimo); the
 * rest are generic activity photos. Replace them with your own trip photos.
 */
export const PHOTOS = {
  mountain: 'https://images.unsplash.com/photo-1571636689955-99b9376505cc?auto=format&fit=crop&w=2000&q=80',
  rafting: 'https://images.unsplash.com/photo-1530866495561-507c9faab2ed?auto=format&fit=crop&w=2000&q=80',
  forest: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=2000&q=80',
  cycling: 'https://images.unsplash.com/photo-1541625602330-2277a4c46182?auto=format&fit=crop&w=2000&q=80',
  climbing: 'https://images.unsplash.com/photo-1522163182402-834f871fd851?auto=format&fit=crop&w=2000&q=80',
  desert: 'https://images.unsplash.com/photo-1594491837233-a5afa79dfa76?auto=format&fit=crop&w=2000&q=80',
  diani: 'https://images.unsplash.com/photo-1667935837291-1dc178866251?auto=format&fit=crop&w=2000&q=80',
  camping: 'https://images.unsplash.com/photo-1520095972714-909e91b038e5?auto=format&fit=crop&w=2000&q=80',
  hiit: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=2000&q=80',
} as const
