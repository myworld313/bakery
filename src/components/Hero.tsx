import heroImage from '../assets/break1.jpg'
import sunrise from '../assets/sunrise.svg'

export default function Hero() {
  return (
    <section className="px-(--page-x) pt-space-24 md:pt-space-16 lg:pt-space-32">
      {/* Desktop: two equal columns with a 48 gutter; the copy sits centered, the sun lines up with the bottom of the square photo. Mobile and tablet: stacked. */}
      <div className="lg:grid lg:grid-cols-2 lg:gap-x-space-48">
        {/* Text column. On desktop the sun sits at its bottom, under the button. */}
        <div className="flex flex-col gap-space-24 md:gap-space-32">
          {/* Heading + paragraph: as wide as the heading's longest line ("goods every day") */}
          <div className="flex flex-col gap-4.5 md:w-fit md:gap-space-24 lg:mt-auto">
            <div className="flex flex-col gap-3 md:gap-space-16 lg:gap-3">
              <p className="text-price font-bold">Out of the oven at 5 am</p>
              <h1 className="text-[length:min(10.6vw,3.4375rem)] leading-[1.05] font-extrabold uppercase tracking-[0.01em] text-balance md:text-[length:4.125rem] lg:text-[length:min(4.6vw,4.125rem)]">
                Freshly baked <br className="hidden md:inline" />
                goods every day
              </h1>
            </div>

            <p className="max-w-[55ch] text-pretty text-body-lg text-text-muted md:text-body">
              Our bakery is built on the joy of sharing freshly baked bread, cakes and pastry.
              Everything is made by hand each morning and sold the same day.
            </p>
          </div>

          {/* Mobile/tablet: a row with the button and the sun.
              Desktop: lg:contents removes the row's box, so the button and the sun
              become separate items in the column. */}
          <div className="flex items-end justify-between pr-space-16 pb-space-24 md:pb-space-32 lg:contents">
            <a
              href="/#menu"
              className="inline-flex h-11 items-center gap-space-8 rounded-md bg-primary px-space-16 font-bold text-on-primary hover:bg-primary-hover lg:self-start"
            >
              <span className="text-button">Order pickup</span>
              <span aria-hidden="true" className="text-button">→</span>
            </a>
            <img
              src={sunrise}
              alt=""
              className="w-[4rem] md:-mt-4 md:w-[7.5rem] lg:mt-auto lg:w-[11.5rem] lg:self-start"
            />
          </div>
        </div>

        <img
          src={heroImage}
          alt="Seeded and floured loaves of bread with ears of wheat on a dark table"
          className="aspect-[4/3] w-full rounded-lg object-cover md:aspect-[16/9] lg:aspect-square lg:max-h-[calc(100dvh-8rem)]"
        />
      </div>
    </section>
  )
}
