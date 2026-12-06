'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Check, Minus, Plus, ShoppingBag } from 'lucide-react'
import { formatKES, type Product } from '@/lib/api'
import { useSite } from '@/components/site/SiteProvider'
import { waLink } from '@/lib/site'
import { imageFor, useCart } from '@/lib/cart'
import WhatsAppIcon from '@/components/ui/WhatsAppIcon'
import ProductImage from './ProductImage'

export default function ProductDetail({ product }: { product: Product }) {
  const site = useSite()
  const add = useCart((s) => s.add)
  const [color, setColor] = useState<string | undefined>(product.colors.length === 1 ? product.colors[0] : undefined)
  const [size, setSize] = useState<string | undefined>(product.sizes.length === 1 ? product.sizes[0] : undefined)
  const [image, setImage] = useState(product.images[0] ?? '')
  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState(false)
  const [error, setError] = useState('')

  const pickColor = (c: string) => {
    setColor(c)
    setImage(imageFor(product, c))
    setError('')
  }

  const addToCart = () => {
    if (product.sizes.length > 0 && !size) return setError('Choose a size')
    if (product.colors.length > 0 && !color) return setError('Choose a colour')
    add(product, qty, size, color)
    setAdded(true)
  }

  const option = (active: boolean) =>
    `min-w-12 border px-4 py-2.5 font-display text-sm font-medium uppercase tracking-[0.08em] transition-colors ${
      active ? 'border-stone-950 bg-stone-950 text-white' : 'border-stone-300 bg-white text-stone-700 hover:border-stone-900'
    }`

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
      {/* Photos */}
      <div className="lg:col-span-7">
        <div className="relative aspect-square overflow-hidden bg-stone-100">
          <ProductImage src={image} alt={product.name} className="h-full w-full object-cover" />
        </div>
        {product.images.length > 1 && (
          <div className="mt-3 grid grid-cols-5 gap-3">
            {product.images.map((src, i) => (
              <button
                key={src + i}
                onClick={() => setImage(src)}
                aria-label={`Show photo ${i + 1}`}
                aria-current={src === image}
                className={`aspect-square overflow-hidden border-2 bg-stone-100 transition-colors ${src === image ? 'border-accent-500' : 'border-transparent hover:border-stone-300'}`}
              >
                <ProductImage src={src} alt="" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Details */}
      <div className="lg:col-span-5">
        <div className="lg:sticky lg:top-[calc(var(--header-h)+2rem)]">
          {product.category && (
            <p className="font-display text-[15px] font-medium tracking-[0.02em] text-accent-600">{product.category.name}</p>
          )}
          <h1 className="display display-md mt-2 text-stone-900">{product.name}</h1>
          <p className="mt-4 font-display text-3xl font-semibold text-stone-900">{formatKES(product.price)}</p>
          <p className="mt-6 whitespace-pre-line leading-relaxed text-stone-600">{product.description}</p>

          {product.colors.length > 0 && (
            <fieldset className="mt-8">
              <legend className="mb-3 block text-sm font-semibold text-stone-700">
                Colour{color && <span className="text-stone-900">: {color}</span>}
              </legend>
              <div className="flex flex-wrap gap-2">
                {product.colors.map((c) => (
                  <button key={c} type="button" onClick={() => pickColor(c)} aria-pressed={color === c} className={option(color === c)}>
                    {c}
                  </button>
                ))}
              </div>
            </fieldset>
          )}

          {product.sizes.length > 0 && (
            <fieldset className="mt-6">
              <legend className="mb-3 block text-sm font-semibold text-stone-700">Size</legend>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((s) => (
                  <button key={s} type="button" onClick={() => { setSize(s); setError('') }} aria-pressed={size === s} className={option(size === s)}>
                    {s}
                  </button>
                ))}
              </div>
            </fieldset>
          )}

          {product.inStock ? (
            <div className="mt-8 flex gap-3">
              <div className="flex items-center border border-stone-300 bg-white">
                <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} className="p-3.5 text-stone-600 hover:bg-stone-100" aria-label="Fewer">
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-8 text-center font-display text-lg font-semibold" aria-live="polite">{qty}</span>
                <button type="button" onClick={() => setQty((q) => Math.min(50, q + 1))} className="p-3.5 text-stone-600 hover:bg-stone-100" aria-label="More">
                  <Plus className="h-4 w-4" />
                </button>
              </div>
              <button type="button" onClick={addToCart} className="btn btn-primary flex-1">
                <ShoppingBag /> Add to cart
              </button>
            </div>
          ) : (
            <p className="mt-8 border border-stone-300 bg-stone-100 px-5 py-4 font-display font-medium uppercase tracking-[0.1em] text-stone-600">
              Sold out
            </p>
          )}

          {error && <p role="alert" className="mt-3 text-sm font-semibold text-red-600">{error}</p>}

          {added && (
            <div role="status" className="enter-up mt-4 flex items-center justify-between gap-4 border border-green-200 bg-green-50 px-5 py-4">
              <span className="flex items-center gap-2 text-sm font-semibold text-green-800">
                <Check className="h-4 w-4" /> Added to your cart
              </span>
              <Link href="/cart" className="link-arrow">View cart</Link>
            </div>
          )}

          <a
            href={waLink(site, `Hi ${site.name}! I have a question about the ${product.name}.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-2 py-2.5 text-sm font-semibold text-stone-600 hover:text-stone-900"
          >
            <WhatsAppIcon className="h-4 w-4 text-[#25D366]" /> Questions? Ask us on WhatsApp
          </a>
        </div>
      </div>
    </div>
  )
}
