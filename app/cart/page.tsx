import type { Metadata } from 'next'
import Navigation from '@/components/ui/Navigation'
import Footer from '@/components/ui/Footer'
import CartView from '@/components/shop/CartView'

export const metadata: Metadata = {
  title: 'Your cart',
  robots: { index: false },
}

export default function CartPage() {
  return (
    <>
      <Navigation />
      <main id="main" className="min-h-[70vh] bg-[var(--paper)] pt-[var(--header-h)]">
        <div className="shell pb-20 pt-10 md:pb-28 md:pt-14">
          <CartView />
        </div>
      </main>
      <Footer />
    </>
  )
}
