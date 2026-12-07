'use client'

import { useState } from 'react'
import type { Product, ProductCategory } from '@/lib/api'
import ProductCard from './ProductCard'

/** Category chips + product grid for the Shop page. */
export default function ShopBrowser({ products, categories }: { products: Product[]; categories: ProductCategory[] }) {
  const [active, setActive] = useState<string>('all')
  const used = categories.filter((c) => products.some((p) => p.category?.id === c.id))
  const shown = active === 'all' ? products : products.filter((p) => p.category?.slug === active)

  const chip = (value: string, label: string, count: number) => (
    <button
      key={value}
      onClick={() => setActive(value)}
      aria-pressed={active === value}
      className={`whitespace-nowrap border px-4 py-2.5 font-display text-sm font-medium uppercase tracking-[0.08em] transition-colors ${
        active === value ? 'border-stone-950 bg-stone-950 text-white' : 'border-stone-200 bg-white text-stone-600 hover:border-stone-900 hover:text-stone-900'
      }`}
    >
      {label} <span className={active === value ? 'text-accent-400' : 'text-stone-500'}>{count}</span>
    </button>
  )

  return (
    <>
      {used.length > 1 && (
        <div className="-mx-5 mb-10 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0">
          {chip('all', 'All', products.length)}
          {used.map((c) => chip(c.slug, c.name, products.filter((p) => p.category?.id === c.id).length))}
        </div>
      )}
      <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:gap-x-6 lg:grid-cols-3 xl:grid-cols-4">
        {shown.map((p, i) => (
          <ProductCard key={p.id} product={p} index={i} />
        ))}
      </div>
    </>
  )
}
