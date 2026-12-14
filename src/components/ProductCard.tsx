export type Category = 'pastries' | 'breads' | 'sweets'

export type Product = {
  name: string
  meta: string
  description: string
  price: string
  unit: string
  /** Leave out when there's no real rating, so the badge hides. */
  rating?: string
  /** null when there's no photo: the card shows a plain placeholder instead. */
  image: string | null
  alt: string
  category: Category
  /** Optional object-position class, to match the Figma crop. */
  imagePosition?: string
  soldOut?: boolean
}

export default function ProductCard({ product, onAdd }: { product: Product; onAdd: () => void }) {
  const { name, meta, description, price, unit, rating, image, alt, imagePosition, soldOut } = product

  return (
    <article className="flex flex-col gap-space-16 rounded-lg bg-border p-space-16 shadow-md">
      {/* Photo with the rating pill in the top-right corner */}
      <div className="relative aspect-[5/4] overflow-hidden rounded-md">
        {image ? (
          <img src={image} alt={alt} className={`size-full object-cover ${imagePosition ?? ''}`} />
        ) : (
          <div className="flex size-full items-center justify-center bg-surface text-label font-bold text-text-muted uppercase">
            Photo coming soon
          </div>
        )}
        {soldOut && <div aria-hidden="true" className="absolute inset-0 bg-surface/50" />}
        {rating && (
          <p className="absolute top-space-16 right-space-16 rounded-full bg-surface px-space-8 py-space-4 text-label font-bold">
            <span aria-hidden="true">★ </span>
            <span className="sr-only">Rated </span>
            {rating}
          </p>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-space-8">
        <div className="flex flex-col gap-space-4">
          <h3 className="font-serif text-title font-extrabold uppercase">{name}</h3>
          <p className="text-meta font-semibold">{meta}</p>
        </div>
        <p className="text-body">{description}</p>

        {/* mt-auto pushes the price and button to the bottom, so buttons line up across a row */}
        <p className="mt-auto flex items-baseline gap-space-4 pt-space-8">
          <span className="text-price font-bold">{price}</span>
          <span className="text-unit">/ {unit}</span>
        </p>
        <button
          type="button"
          disabled={soldOut}
          onClick={onAdd}
          className="mt-space-8 h-13 rounded-md bg-primary px-space-24 text-price font-bold text-on-primary uppercase hover:bg-primary-hover disabled:text-border disabled:hover:bg-primary"
        >
          {soldOut ? 'Sold out' : 'Add'}
        </button>
      </div>
    </article>
  )
}
