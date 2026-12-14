import honeyCake from '../assets/promo-honey-cake.jpg'
import chocolateCake from '../assets/promo-chocolate-cake.jpg'

const offers = [
  {
    tag: 'this week',
    title: ['Enjoy 30% off', 'our honey cake'],
    image: honeyCake,
    alt: 'A slice of layered honey cake with walnuts',
    // Matches the Figma crop of this tall photo
    imagePosition: 'object-[50%_59%]',
  },
  {
    tag: 'new',
    title: ['Meet our new', 'chocolate collection'],
    image: chocolateCake,
    alt: 'A slice of chocolate cake with whipped cream and a cherry',
    imagePosition: '',
  },
]

export default function Promo() {
  return (
    // Phone and tablet: stacked. Desktop: two side by side.
    <section
      aria-label="This week's offers"
      className="grid gap-space-24 px-(--page-x) lg:grid-cols-2 lg:gap-space-32"
    >
      {offers.map((o) => (
        <article
          key={o.tag}
          className="flex flex-col items-center gap-space-16 rounded-lg bg-surface px-space-16 pt-space-48 pb-space-16 shadow-sm"
        >
          <div className="flex flex-col items-center gap-space-16">
            <p className="rounded-full bg-primary px-space-16 py-space-4 text-label font-bold text-on-primary">
              {o.tag}
            </p>
            <h3 className="text-center font-serif text-title font-extrabold uppercase">
              {o.title[0]}
              <br />
              {o.title[1]}
            </h3>
          </div>
          <img
            src={o.image}
            alt={o.alt}
            className={`aspect-[4/3] w-full rounded-lg object-cover lg:aspect-[2/1] ${o.imagePosition}`}
          />
          <a
            href="/contact"
            className="flex h-13 w-full items-center justify-center gap-space-8 rounded-full bg-primary px-space-24 text-button font-bold text-on-primary hover:bg-primary-hover"
          >
            Shop now <span aria-hidden="true">→</span>
          </a>
        </article>
      ))}
    </section>
  )
}
