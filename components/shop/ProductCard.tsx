import Link from 'next/link'
import { formatKES, type Product } from '@/lib/api'
import ProductImage from './ProductImage'

export default function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  return (
    <Link href={`/shop/${product.slug}`} className={`reveal reveal-delay-${(index % 3) + 1} group block`}>
      <div className="relative aspect-[4/5] overflow-hidden bg-stone-100">
        <ProductImage src={product.images[0]} alt={product.name} className="zoom-img h-full w-full object-cover" />
        {product.images[1] && (
          <ProductImage
            src={product.images[1]}
            alt=""
            className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          />
        )}
        <div className="absolute left-3 top-3 flex flex-col items-start gap-1.5">
          {!product.inStock && <span className="chip bg-stone-950 text-white">Sold out</span>}
          {product.inStock && product.isNew && <span className="chip bg-accent-500 text-white">New</span>}
        </div>
      </div>
      <div className="mt-4 flex items-start justify-between gap-4">
        <div className="min-w-0">
          {product.category && (
            <p className="font-display text-sm font-medium tracking-[0.02em] text-stone-500">{product.category.name}</p>
          )}
          <h3 className="mt-1 font-display text-xl font-semibold uppercase leading-tight text-stone-900 transition-colors group-hover:text-accent-600">
            {product.name}
          </h3>
        </div>
        <p className="shrink-0 font-display text-lg font-semibold text-stone-900">{formatKES(product.price)}</p>
      </div>
      {product.colors.length > 1 && (
        <p className="mt-1 text-sm text-stone-500">{product.colors.length} colours</p>
      )}
    </Link>
  )
}
