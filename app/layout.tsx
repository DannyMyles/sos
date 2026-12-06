import type { Metadata, Viewport } from 'next'
import './globals.css'
import WhatsAppButton from '@/components/ui/WhatsAppButton'
import CookieNotice from '@/components/ui/CookieNotice'
import RevealObserver from '@/components/ui/RevealObserver'
import { SITE_URL } from '@/lib/siteUrl'
import { SiteProvider } from '@/components/site/SiteProvider'
import { getSite } from '@/lib/site'

const DEFAULT_DESCRIPTION =
  'Guided group trips to Kenya’s mountains, rivers and parks. Choose a date, save your spot in a minute and we confirm on WhatsApp.'

/** Name, tagline and description come from Admin → Settings, with these defaults. */
export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite()
  const title = `${site.name} | Guided Adventures in Kenya`
  const description = site.settings.seo?.description || DEFAULT_DESCRIPTION
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: title, template: `%s | ${site.name}` },
    description,
    applicationName: site.name,
    keywords: ['adventures Kenya', 'hiking Nairobi', 'Mt. Kenya trekking', 'Sagana rafting', 'rock climbing Hell’s Gate', 'group trips Kenya', 'outdoor fitness', site.name],
    icons: { icon: '/logo.png', apple: '/logo.png' },
    openGraph: {
      type: 'website',
      locale: 'en_KE',
      siteName: site.name,
      title,
      description,
      images: [{ url: '/all.jpeg', width: 1202, height: 1600, alt: `The ${site.name} crew` }],
    },
    twitter: { card: 'summary_large_image' },
  }
}

export const viewport: Viewport = {
  themeColor: '#0c0a09',
}

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const site = await getSite()
  return (
    <html lang="en" className="font-sans" suppressHydrationWarning>
      <head>
        {/* Lets CSS hide .reveal content only when JS is running to reveal it. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body className="min-h-screen bg-[var(--paper)] text-stone-900">
        <SiteProvider site={site}>
          {children}
          <WhatsAppButton />
          <CookieNotice />
        </SiteProvider>
        <RevealObserver />
      </body>
    </html>
  )
}
