import { useState } from 'react'
import ProductCard, { type Category, type Product } from './ProductCard'
import croissantIcon from '../assets/icon-croissant.svg'
import loafIcon from '../assets/icon-loaf.svg'
import cupcakeIcon from '../assets/icon-cupcake.svg'
import croissant from '../assets/product-croissant.jpg'
import sourdough from '../assets/product-sourdough.jpg'
import rye from '../assets/product-rye.jpg'
import bun from '../assets/product-bun.jpg'
import baguette from '../assets/product-baguette.jpg'
import muffin from '../assets/product-muffin.jpg'

const categories: { id: Category; label: string; icon: string }[] = [
  { id: 'pastries', label: 'Pastries', icon: croissantIcon },
  { id: 'breads', label: 'Breads', icon: loafIcon },
  { id: 'sweets', label: 'Sweets', icon: cupcakeIcon },
]

const products: Product[] = [
  {
    name: 'Butter croissant',
    meta: 'Ready by 7:00 am · Single',
    description: 'Laminated by hand with French butter, baked fresh every morning.',
    price: '$4.25',
    unit: 'each',
    rating: '4.9',
    image: croissant,
    alt: 'Golden croissants on a baking tray',
    imagePosition: 'object-[50%_73%]',
    category: 'pastries',
  },
  {
    name: 'Country sourdough',
    meta: 'Ready by 8:30 am · Serves 6',
    description: 'Two-day cold ferment, crackling crust and an airy, open crumb.',
    price: '$9.00',
    unit: 'loaf',
    rating: '4.9',
    image: sourdough,
    alt: 'A round sourdough loaf on a linen cloth',
    imagePosition: 'object-[50%_65%]',
    category: 'breads',
    soldOut: true,
  },
  {
    name: 'Seeded rye',
    meta: 'Ready by 9:00 am · Serves 8',
    description: 'Dark rye with caraway and flax, proofed overnight for a nutty taste.',
    price: '$10.00',
    unit: 'loaf',
    rating: '4.9',
    image: rye,
    alt: 'Two floured rye loaves',
    category: 'breads',
  },
  {
    name: 'Cinnamon morning bun',
    meta: 'Ready by 7:30 am · Single',
    description: 'Laminated dough rolled with cinnamon sugar and finished with a thin vanilla glaze.',
    price: '$5.50',
    unit: 'each',
    rating: '4.9',
    image: bun,
    alt: 'Glazed morning buns, close up',
    category: 'pastries',
  },
  {
    name: 'Classic baguette',
    meta: 'Ready by 6:30 am · Single',
    description: 'A long overnight rise gives it a thin crackling crust and an open, chewy crumb.',
    price: '$4.00',
    unit: 'each',
    rating: '4.9',
    image: baguette,
    alt: 'Three baguettes on a wooden board',
    category: 'breads',
  },
  {
    name: 'Blueberry muffin',
    meta: 'Ready by 8:00 am · Single',
    description: 'Folded full of wild blueberries and finished with a light demerara sugar crust.',
    price: '$3.75',
    unit: 'each',
    rating: '4.9',
    image: muffin,
    alt: 'Blueberry muffins with fresh blueberries',
    category: 'sweets',
  },
]

export default function Featured() {
  // null = show everything. Clicking the selected tab again clears the filter.
  const [category, setCategory] = useState<Category | null>(null)
  const shown = category ? products.filter((p) => p.category === category) : products

  return (
    <section
      aria-labelledby="featured-heading"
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

      {/* Phone 1 column, tablet 2, desktop 3 */}
      <div className="mt-space-32 md:mt-space-48 grid gap-space-24 md:grid-cols-2 lg:gap-space-32 lg:mt-space-80 lg:grid-cols-3">
        {shown.map((p) => (
          <ProductCard key={p.name} product={p} />
        ))}
      </div>
    </section>
  )
}
