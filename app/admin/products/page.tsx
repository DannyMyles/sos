'use client'

import { useCallback, useEffect, useState } from 'react'
import { ImagePlus, Link2, Loader2, Pencil, Plus, Star, Trash2, X } from 'lucide-react'
import { adminApi } from '@/lib/adminApi'
import { formatKES, type Product, type ProductCategory } from '@/lib/api'

/** One photo in the form: a new upload, a pasted link, or one already saved. */
type Photo = { key: string; type: 'upload' | 'url' | 'existing'; url: string; file?: File; color: string }

interface Draft {
  name: string
  description: string
  price: string
  categoryId: string
  sizes: string
  colors: string
  inStock: boolean
  featured: boolean
  isNew: boolean
}

const EMPTY: Draft = { name: '', description: '', price: '', categoryId: '', sizes: '', colors: '', inStock: true, featured: false, isNew: true }
const list = (v: string) => v.split(',').map((x) => x.trim()).filter(Boolean)
let photoKey = 0

export default function ProductsAdmin() {
  const [items, setItems] = useState<Product[]>([])
  const [categories, setCategories] = useState<ProductCategory[]>([])
  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState<Product | 'new' | null>(null)

  // Reloads keep the current list on screen; only the first load shows the spinner.
  const load = useCallback(() => {
    Promise.all([adminApi.products(), adminApi.categories()])
      .then(([p, c]) => {
        setItems(p)
        setCategories(c)
      })
      .catch((e) => alert(e.message))
      .finally(() => setLoading(false))
  }, [])
  useEffect(load, [load])

  const remove = async (p: Product) => {
    if (!confirm(`Delete “${p.name}”?`)) return
    await adminApi.deleteProduct(p.id).catch((e) => alert(e.message))
    load()
  }

  return (
    <div>
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold md:text-3xl">Products</h1>
          <p className="text-stone-500">Merchandise in the shop. Customers add to cart and confirm the order on WhatsApp.</p>
        </div>
        <button onClick={() => setEditing('new')} className="btn-adventure inline-flex shrink-0 items-center gap-2 px-4">
          <Plus className="h-4 w-4" /> <span className="hidden sm:inline">New product</span><span className="sm:hidden">New</span>
        </button>
      </div>

      {loading && items.length === 0 ? (
        <div className="flex justify-center py-20"><Loader2 className="h-8 w-8 animate-spin text-accent-500" /></div>
      ) : items.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-stone-300 bg-white p-10 text-center text-stone-500">
          No products yet. Add your first one and it appears in the shop straight away.
        </div>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((p) => (
            <li key={p.id} className={`overflow-hidden rounded-2xl border border-stone-100 bg-white shadow-sm ${p.inStock ? '' : 'opacity-70'}`}>
              <div className="relative aspect-square bg-stone-100">
                {p.images[0] && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={p.images[0]} alt="" className="h-full w-full object-cover" />
                )}
                <div className="absolute left-2 top-2 flex flex-wrap gap-1.5">
                  {!p.inStock && <span className="rounded-full bg-stone-900/80 px-2.5 py-1 text-xs font-semibold text-white">Sold out</span>}
                  {p.featured && <span className="inline-flex items-center gap-1 rounded-full bg-accent-500 px-2.5 py-1 text-xs font-semibold text-white"><Star className="h-3 w-3" /> Featured</span>}
                </div>
              </div>
              <div className="space-y-1 p-4">
                <p className="font-bold leading-snug">{p.name}</p>
                <p className="text-sm text-stone-500">{p.category?.name} · {formatKES(p.price)}</p>
                <div className="flex gap-2 pt-2">
                  <button onClick={() => setEditing(p)} className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-stone-200 py-2 text-sm font-semibold hover:bg-stone-50">
                    <Pencil className="h-4 w-4" /> Edit
                  </button>
                  <button onClick={() => remove(p)} className="rounded-xl border border-stone-200 px-3 text-stone-500 hover:border-red-200 hover:bg-red-50 hover:text-red-600" aria-label={`Delete ${p.name}`}>
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}

      {editing && (
        <ProductForm
          product={editing === 'new' ? null : editing}
          categories={categories}
          onCategory={(c) => setCategories((cs) => [...cs, c])}
          onClose={() => setEditing(null)}
          onSaved={() => {
            setEditing(null)
            load()
          }}
        />
      )}
    </div>
  )
}

function ProductForm({
  product,
  categories,
  onCategory,
  onClose,
  onSaved,
}: {
  product: Product | null
  categories: ProductCategory[]
  onCategory: (c: ProductCategory) => void
  onClose: () => void
  onSaved: () => void
}) {
  const [d, setD] = useState<Draft>(
    product
      ? {
          name: product.name,
          description: product.description,
          price: String(product.price),
          categoryId: String(product.category?.id ?? ''),
          sizes: product.sizes.join(', '),
          colors: product.colors.join(', '),
          inStock: product.inStock,
          featured: product.featured,
          isNew: product.isNew,
        }
      : { ...EMPTY, categoryId: categories[0] ? String(categories[0].id) : '' }
  )
  const [photos, setPhotos] = useState<Photo[]>(
    product ? product.imageDetails.map((i) => ({ key: `p${photoKey++}`, type: 'existing', url: i.url, color: i.color ?? '' })) : []
  )
  const [link, setLink] = useState('')
  const [newCategory, setNewCategory] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  const set = (k: keyof Draft) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setD((x) => ({ ...x, [k]: e.target.value }))
  const flag = (k: 'inStock' | 'featured' | 'isNew') => (e: React.ChangeEvent<HTMLInputElement>) => setD((x) => ({ ...x, [k]: e.target.checked }))

  const addFiles = (files: FileList | null) => {
    if (!files) return
    setPhotos((ps) => [...ps, ...[...files].map((f) => ({ key: `p${photoKey++}`, type: 'upload' as const, url: URL.createObjectURL(f), file: f, color: '' }))])
  }
  const addLink = () => {
    if (!/^https?:\/\//.test(link.trim())) return setError('Paste a full image link starting with https://')
    setPhotos((ps) => [...ps, { key: `p${photoKey++}`, type: 'url', url: link.trim(), color: '' }])
    setLink('')
    setError('')
  }
  const move = (i: number) => setPhotos((ps) => [ps[i], ...ps.filter((_, j) => j !== i)])

  const addCategory = async () => {
    if (!newCategory.trim()) return
    try {
      const c = await adminApi.createCategory(newCategory.trim())
      onCategory(c)
      setD((x) => ({ ...x, categoryId: String(c.id) }))
      setNewCategory('')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not add category')
    }
  }

  const save = async (e: React.FormEvent) => {
    e.preventDefault()
    if (photos.length === 0) return setError('Add at least one photo.')
    if (!d.categoryId) return setError('Choose or add a category.')
    setBusy(true)
    setError('')
    const form = new FormData()
    form.append('name', d.name.trim())
    form.append('description', d.description.trim())
    form.append('price', String(Math.round(Number(d.price))))
    form.append('categoryId', d.categoryId)
    form.append('sizes', JSON.stringify(list(d.sizes)))
    form.append('colors', JSON.stringify(list(d.colors)))
    form.append('inStock', String(d.inStock))
    form.append('featured', String(d.featured))
    form.append('isNew', String(d.isNew))
    form.append(
      'imageMeta',
      JSON.stringify(photos.map((p) => ({ type: p.type, color: p.color || null, ...(p.type === 'upload' ? {} : { url: p.url }) })))
    )
    for (const p of photos) if (p.type === 'upload' && p.file) form.append('images', p.file)
    try {
      await adminApi.saveProduct(product?.id ?? null, form)
      onSaved()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not save')
      setBusy(false)
    }
  }

  const label = 'mb-1.5 block text-sm font-medium text-stone-700'
  const colors = list(d.colors)

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-sm" onClick={onClose}>
      <form onSubmit={save} onClick={(e) => e.stopPropagation()} className="flex h-full w-full max-w-lg flex-col bg-white shadow-2xl animate-[sheet-in_200ms_ease-out]">
        <div className="flex items-center justify-between border-b px-5 py-4">
          <h2 className="text-lg font-bold">{product ? 'Edit product' : 'New product'}</h2>
          <button type="button" onClick={onClose} className="rounded-lg p-2 hover:bg-stone-100" aria-label="Close"><X className="h-5 w-5" /></button>
        </div>

        <div className="flex-1 space-y-4 overflow-y-auto px-5 py-5">
          {/* Photos */}
          <div>
            <p className={label}>Photos <span className="font-normal text-stone-400">(the first is the main photo)</span></p>
            {photos.length > 0 && (
              <ul className="mb-3 grid grid-cols-3 gap-2">
                {photos.map((p, i) => (
                  <li key={p.key} className="space-y-1">
                    <div className={`relative aspect-square overflow-hidden rounded-xl border-2 bg-stone-100 ${i === 0 ? 'border-accent-500' : 'border-transparent'}`}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={p.url} alt="" className="h-full w-full object-cover" />
                      <button type="button" onClick={() => setPhotos((ps) => ps.filter((x) => x.key !== p.key))} className="absolute right-1 top-1 rounded-full bg-white/90 p-1 text-stone-700 hover:text-red-600" aria-label="Remove photo">
                        <X className="h-3.5 w-3.5" />
                      </button>
                      {i > 0 && (
                        <button type="button" onClick={() => move(i)} className="absolute bottom-1 left-1 rounded-full bg-white/90 px-2 py-0.5 text-[11px] font-semibold">
                          Make main
                        </button>
                      )}
                    </div>
                    {colors.length > 0 && (
                      <select
                        value={p.color}
                        onChange={(e) => setPhotos((ps) => ps.map((x) => (x.key === p.key ? { ...x, color: e.target.value } : x)))}
                        className="w-full rounded-lg border border-stone-200 px-2 py-1 text-xs"
                        aria-label="Colour shown in this photo"
                      >
                        <option value="">Any colour</option>
                        {colors.map((c) => <option key={c}>{c}</option>)}
                      </select>
                    )}
                  </li>
                ))}
              </ul>
            )}
            <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border-2 border-dashed border-stone-200 bg-stone-50 py-4 text-sm text-stone-500 hover:border-accent-300">
              <ImagePlus className="h-5 w-5" /> Upload photos
              <input type="file" accept="image/*" multiple className="sr-only" onChange={(e) => { addFiles(e.target.files); e.target.value = '' }} />
            </label>
            <div className="mt-2 flex gap-2">
              <input value={link} onChange={(e) => setLink(e.target.value)} placeholder="…or paste an image link (https://…)" className="field text-sm" aria-label="Image link" />
              <button type="button" onClick={addLink} className="shrink-0 rounded-xl border border-stone-200 px-3 hover:bg-stone-50" aria-label="Add image link"><Link2 className="h-4 w-4" /></button>
            </div>
          </div>

          <div><label className={label} htmlFor="pr-name">Name</label><input id="pr-name" required maxLength={200} value={d.name} onChange={set('name')} className="field" placeholder="e.g. SOA Adventure T-shirt" /></div>
          <div><label className={label} htmlFor="pr-desc">Description</label><textarea id="pr-desc" required rows={4} maxLength={5000} value={d.description} onChange={set('description')} className="field" /></div>
          <div className="grid grid-cols-2 gap-3">
            <div><label className={label} htmlFor="pr-price">Price (KES)</label><input id="pr-price" type="number" min={1} required value={d.price} onChange={set('price')} className="field" /></div>
            <div>
              <label className={label} htmlFor="pr-cat">Category</label>
              <select id="pr-cat" value={d.categoryId} onChange={set('categoryId')} className="field">
                <option value="">Choose…</option>
                {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </div>
          </div>
          <div className="flex gap-2">
            <input value={newCategory} onChange={(e) => setNewCategory(e.target.value)} placeholder="New category, e.g. T-shirts" className="field text-sm" aria-label="New category name" />
            <button type="button" onClick={addCategory} className="shrink-0 rounded-xl border border-stone-200 px-3 text-sm font-semibold hover:bg-stone-50">Add</button>
          </div>
          <div><label className={label} htmlFor="pr-sizes">Sizes <span className="font-normal text-stone-400">(comma-separated, optional)</span></label><input id="pr-sizes" value={d.sizes} onChange={set('sizes')} className="field" placeholder="S, M, L, XL" /></div>
          <div><label className={label} htmlFor="pr-colors">Colours <span className="font-normal text-stone-400">(comma-separated, optional)</span></label><input id="pr-colors" value={d.colors} onChange={set('colors')} className="field" placeholder="Black, Orange" /></div>

          {([['inStock', 'In stock'], ['isNew', 'Show “New” badge'], ['featured', 'Featured']] as const).map(([k, text]) => (
            <label key={k} className="flex items-center justify-between rounded-xl bg-stone-50 px-4 py-3">
              <span className="text-sm font-medium">{text}</span>
              <input type="checkbox" checked={d[k]} onChange={flag(k)} className="h-5 w-5 accent-[#f15a24]" />
            </label>
          ))}
          {error && <p role="alert" className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">{error}</p>}
        </div>

        <div className="flex gap-3 border-t px-5 py-4">
          <button type="button" onClick={onClose} className="flex-1 rounded-xl border border-stone-200 py-3 font-semibold hover:bg-stone-50">Cancel</button>
          <button type="submit" disabled={busy} className="btn-adventure inline-flex flex-1 items-center justify-center gap-2 disabled:opacity-60">
            {busy && <Loader2 className="h-4 w-4 animate-spin" />} Save
          </button>
        </div>
      </form>
    </div>
  )
}
