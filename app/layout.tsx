import type { Metadata, Viewport } from 'next'
import './globals.css'
import WhatsAppButton from '@/components/ui/WhatsAppButton'
import CookieNotice from '@/components/ui/CookieNotice'
import RevealObserver from '@/components/ui/RevealObserver'
import { SITE_URL } from '@/lib/siteUrl'

const description =
  'Guided river rafting, rock climbing, cycling and safaris across Kenya. Pick an adventure and book your spot on WhatsApp in under a minute.'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Source of Adventure | Guided Adventures in Kenya',
    template: '%s | Source of Adventure',
  },
  description,
  applicationName: 'Source of Adventure',
  keywords: ['adventures Kenya', 'hiking Nairobi', 'Mt. Kenya trekking', 'Sagana rafting', 'rock climbing Hell’s Gate', 'group trips Kenya', 'outdoor fitness', 'Source of Adventure'],
  icons: { icon: '/logo.png', apple: '/logo.png' },
  openGraph: {
    type: 'website',
    locale: 'en_KE',
    siteName: 'Source of Adventure',
    title: 'Source of Adventure | Guided Adventures in Kenya',
    description,
    images: [{ url: '/all.jpeg', width: 1202, height: 1600, alt: 'The Source of Adventure crew' }],
  },
  twitter: { card: 'summary_large_image' },
}

export const viewport: Viewport = {
  themeColor: '#0c0a09',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="font-sans" suppressHydrationWarning>
      <head>
        {/* Lets CSS hide .reveal content only when JS is running to reveal it. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body className="min-h-screen bg-[var(--paper)] text-stone-900">
        {children}
        <WhatsAppButton />
        <CookieNotice />
        <RevealObserver />
      </body>
    </html>
  )
}
