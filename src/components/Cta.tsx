import { Link } from 'react-router'
import coffeeCake from '../assets/cta-coffee-cake.jpg'
import rays from '../assets/cta-rays.svg'
import sun from '../assets/cta-sun.svg'

export default function Cta() {
  return (
    <section className="px-(--page-x)">
      {/* Phone to 1024: photo on top, text below. 1280 and up: text left, photo right (Figma 548 : 588). */}
      <div className="relative grid gap-space-16 overflow-hidden rounded-lg bg-accent p-space-16 xl:grid-cols-[548fr_588fr] xl:gap-x-space-80">
        <img
          src={coffeeCake}
          alt="A slice of crumb coffee cake on brown paper next to a latte"
          className="relative z-10 aspect-[4/3] w-full rounded-md object-cover md:aspect-[16/9] xl:order-2 xl:aspect-auto xl:h-full"
        />

        <div className="relative flex flex-col items-start justify-center gap-space-32 px-space-16 pt-space-16 pb-space-80 md:pb-space-32 xl:order-1 xl:py-space-32 xl:pr-0 xl:pl-space-32">
          {/* Sunburst: rays fan out from a half-sun at the bottom of the banner.
              Sits at 75% across the text column; smaller on phone. Decorative.
              The photo has z-10 so the rays stay behind it. On phone the extra
              bottom padding (80) puts the sun below the button. */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-space-16 left-3/4 w-max origin-bottom -translate-x-1/2 scale-60 md:scale-100"
          >
            <img src={rays} alt="" className="absolute bottom-0 left-1/2 max-w-none -translate-x-1/2" />
            <img src={sun} alt="" className="relative block max-w-none" />
          </div>

          <h2 className="relative font-serif text-display-caps font-extrabold text-on-primary uppercase">
            Come by while it’s warm
          </h2>
          {/* TODO: point at a map link once the bakery address is set */}
          <Link
            to="/contact"
            className="relative flex h-13 items-center gap-space-8 rounded-md bg-surface px-space-24 text-price font-bold text-primary"
          >
            Get directions
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  )
}
