import { useEffect, useState } from 'react'
import ProductCard, { type Category, type Product } from './ProductCard'
import { supabase } from '../lib/supabase'
import { useCart } from '../cart/cart'
import croissantIcon from '../assets/icon-croissant.svg'
import loafIcon from '../assets/icon-loaf.svg'
import cupcakeIcon from '../assets/icon-cupcake.svg'

// Every product photo in src/assets, looked up by file name (the database stores only the name)
const photos = import.meta.glob<string>('../assets/product-*.jpg', { eager: true, import: 'default' })

// Crops that match Figma. A design detail, so it lives in code, not the database.
const crops: Record<string, string> = {
  'product-croissant.jpg': 'object-[50%_73%]',
  'product-sourdough.jpg': 'object-[50%_65%]',
}

const categories: { id: Category; label: string; icon: string }[] = [
  { id: 'pastries', label: 'Pastries', icon: croissantIcon },
  { id: 'breads', label: 'Breads', icon: loafIcon },
  { id: 'sweets', label: 'Sweets', icon: cupcakeIcon },
]

const isCategory = (value: string): value is Category => categories.some((c) => c.id === value)

// 425 → "$4.25"
const formatPrice = (cents: number) => `$${(cents / 100).toFixed(2)}`

// "07:30:00" → "7:30 am"
function formatTime(time: string) {
  const [h, m] = time.split(':').map(Number)
  return `${h % 12 || 12}:${String(m).padStart(2, '0')} ${h < 12 ? 'am' : 'pm'}`
}

export default function Featured() {
  // null = show everything. Clicking the selected tab again clears the filter.
  const [category, setCategory] = useState<Category | null>(null)
  const [products, setProducts] = useState<(Product & { id: number; priceCents: number })[]>([])
  const { add } = useCart()
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading')

  useEffect(() => {
    // If the component goes away before Supabase answers, ignore the late answer
    let ignore = false

    async function load() {
      if (!supabase) {
        setStatus('error')
        return
      }
      const { data, error } = await supabase
        .from('products')
        .select('id, name, description, category, price_cents, unit, ready_by, serves, rating, image_path, image_alt, sold_out')
        .eq('is_published', true)
        .order('sort_order')

      if (ignore) return
      if (error) {
        setStatus('error')
        return
      }

      setProducts(
        // Skip any row whose category has no tab
        data.flatMap((row) =>
          isCategory(row.category)
            ? [
                {
                  id: row.id,
                  name: row.name,
                  meta: [row.ready_by && `Ready by ${formatTime(row.ready_by)}`, row.serves]
                    .filter(Boolean)
                    .join(' · '),
                  description: row.description,
                  price: formatPrice(row.price_cents),
                  priceCents: row.price_cents,
                  unit: row.unit,
                  rating: row.rating?.toFixed(1),
                  // null when there's no photo (or the file is missing), so the card shows a placeholder
                  image: (row.image_path && photos[`../assets/${row.image_path}`]) || null,
                  alt: row.image_alt,
                  imagePosition: row.image_path ? crops[row.image_path] : undefined,
                  category: row.category,
                  soldOut: row.sold_out,
                },
              ]
            : [],
        ),
      )
      setStatus('ready')
    }

    void load()
    return () => {
      ignore = true
    }
  }, [])

  const shown = category ? products.filter((p) => p.category === category) : products

  return (
    <section
      id="menu" aria-labelledby="featured-heading"
      className="px-(--page-x)"
    >
      <h2 id="featured-heading" className="text-center text-heading font-extrabold text-balance uppercase">
        A little taste of everything we bake
      </h2>

      {/* Category tabs: they filter the cards below */}
      <div className="mt-space-32 md:mt-space-48 flex justify-center gap-space-24 lg:mt-space-80">
        {categories.map((c) => (
          <button
            key={c.id}
            type="button"
            aria-pressed={category === c.id}
            onClick={() => setCategory(category === c.id ? null : c.id)}
            className="group flex flex-col items-center gap-space-8"
          >
            <span className="flex size-14 items-center justify-center rounded-full group-hover:bg-surface/60 group-aria-pressed:bg-surface">
              <img src={c.icon} alt="" className="size-8" />
            </span>
            <span className="text-label font-bold uppercase">{c.label}</span>
          </button>
        ))}
      </div>

      {status === 'loading' && (
        <p role="status" className="mt-space-32 text-center text-body">
          Loading today’s bakes…
        </p>
      )}
      {status === 'error' && (
        <p role="alert" className="mt-space-32 text-center text-body">
          We couldn’t load the menu right now. Please refresh the page.
        </p>
      )}

      {/* Phone 1 column, tablet 2, desktop 3 */}
      <div className="mt-space-32 md:mt-space-48 grid gap-space-24 md:grid-cols-2 lg:gap-space-32 lg:mt-space-80 lg:grid-cols-3">
        {shown.map((p) => (
          <ProductCard
            key={p.id}
            product={p}
            onAdd={() => add({ id: p.id, name: p.name, priceCents: p.priceCents, image: p.image ?? '' })}
          />
        ))}
      </div>
    </section>
  )
}
