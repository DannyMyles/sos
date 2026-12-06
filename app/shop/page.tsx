import type { Metadata } from 'next'
import Link from 'next/link'
import { ShoppingBag } from 'lucide-react'
import Navigation from '@/components/ui/Navigation'
import PageHeader from '@/components/ui/PageHeader'
import Footer from '@/components/ui/Footer'
import WhatsAppIcon from '@/components/ui/WhatsAppIcon'
import ShopBrowser from '@/components/shop/ShopBrowser'
import { api } from '@/lib/api'
import { whatsappLink } from '@/lib/contact'
import { PHOTOS } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Shop',
  description: 'Source of Adventure merchandise. Add to cart, then confirm your order and delivery on WhatsApp.',
}
export const dynamic = 'force-dynamic'

async function load() {
  try {
    const [products, categories] = await Promise.all([api.products(), api.productCategories()])
    return { products, categories }
  } catch {
    return { products: [], categories: [] }
  }
}

export default async function Shop() {
  const { products, categories } = await load()
  return (
    <>
      <Navigation />
      <main id="main">
        <PageHeader
          eyebrow="Shop"
          title="Gear up for the"
          highlight="trail"
          subtitle="Source of Adventure merchandise. Add what you like to your cart, then confirm your order and delivery with us on WhatsApp."
          image={PHOTOS.camping}
          focus="center 60%"
        >
          <Link href="/cart" className="btn btn-outline-light">
            <ShoppingBag /> View cart
          </Link>
        </PageHeader>

        <section className="section bg-[var(--paper)]">
          <div className="shell">
            {products.length > 0 ? (
              <ShopBrowser products={products} categories={categories} />
            ) : (
              <div className="reveal mx-auto max-w-xl border border-stone-200 bg-white p-10 text-center md:p-14">
                <ShoppingBag className="mx-auto h-10 w-10 text-accent-500" />
                <h2 className="headline headline-sm mt-5 text-stone-900">New merch is on the way</h2>
                <p className="mt-3 text-stone-500">Our shop is being stocked. Ask us on WhatsApp what’s available right now.</p>
                <a
                  href={whatsappLink('Hi Source of Adventure! What merchandise do you have available?')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp mt-8"
                >
                  <WhatsAppIcon /> Ask on WhatsApp
                </a>
              </div>
            )}

            <ul className="mt-20 grid gap-px border border-stone-200 bg-stone-200 sm:grid-cols-3">
              {[
                ['Add to cart', 'Pick your size and colour. No account needed.'],
                ['Send your order', 'Your name, phone and where to deliver.'],
                ['Confirm on WhatsApp', 'We confirm stock, delivery and payment with you.'],
              ].map(([t, d], i) => (
                <li key={t} className="bg-white p-6 md:p-8">
                  <span className="font-display text-sm font-medium text-accent-500">0{i + 1}</span>
                  <p className="mt-2 font-display text-xl font-semibold uppercase text-stone-900">{t}</p>
                  <p className="mt-1 text-sm text-stone-500">{d}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
