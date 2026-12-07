import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import Navigation from '@/components/ui/Navigation'
import Footer from '@/components/ui/Footer'
import ProductDetail from '@/components/shop/ProductDetail'
import { api, ApiError } from '@/lib/api'

export const dynamic = 'force-dynamic'

type Props = { params: Promise<{ slug: string }> }

async function load(slug: string) {
  try {
    return await api.product(slug)
  } catch (e) {
    if (e instanceof ApiError && e.status === 404) return null
    throw e
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = await load((await params).slug).catch(() => null)
  if (!product) return { title: 'Shop' }
  return { title: product.name, description: product.description.slice(0, 160) }
}

export default async function ProductPage({ params }: Props) {
  const product = await load((await params).slug)
  if (!product) notFound()
  return (
    <>
      <Navigation />
      <main id="main" className="bg-[var(--paper)] pt-[var(--header-h)]">
        <div className="shell pb-20 pt-8 md:pb-28 md:pt-12">
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex flex-wrap items-center gap-1.5 font-display text-[15px] font-medium tracking-[0.02em] text-stone-500">
              <li><Link href="/" className="hover:text-stone-900">Home</Link></li>
              <li aria-hidden><ChevronRight className="h-3.5 w-3.5" /></li>
              <li><Link href="/shop" className="hover:text-stone-900">Shop</Link></li>
              <li aria-hidden><ChevronRight className="h-3.5 w-3.5" /></li>
              <li className="text-stone-900" aria-current="page">{product.name}</li>
            </ol>
          </nav>
          <ProductDetail product={product} />
        </div>
      </main>
      <Footer />
    </>
  )
}
