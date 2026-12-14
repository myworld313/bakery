import bakeryCounter from '../assets/care-bakery-counter.jpg'

const points = [
  '48-hour slow fermentation',
  'Local flour, butter and eggs',
  'Baked fresh every morning at 5 am',
]

export default function MadeWithCare() {
  return (
    // Below 1280: text, then photo. 1280 and up: text left (5 parts, at least 30.5rem so the heading stays 2 lines), photo right (8 parts).
    <section className="grid gap-space-32 px-(--page-x) md:gap-space-48 xl:grid-cols-[minmax(30.5rem,5fr)_8fr]">
      {/* xl:self-center: from 1280 up the text sits in the middle of the photo's height */}
      <div className="flex flex-col gap-space-24 xl:self-center">
        <h2 className="text-heading font-extrabold">
          Made with care, <br />
          baked every morning
        </h2>
        <ul className="flex flex-col gap-space-24">
          {points.map((p) => (
            <li key={p} className="flex items-center gap-space-16 border-t border-border pt-space-16 text-body">
              <span aria-hidden="true" className="text-label text-text-muted">
                ●
              </span>
              {p}
            </li>
          ))}
        </ul>
      </div>

      {/* 48px corners on phone and tablet, 160px from 1280 up like Figma */}
      <img
        src={bakeryCounter}
        alt="A baker behind a long glass counter, shelves of fresh bread lit up behind them"
        className="aspect-[4/3] w-full rounded-xl object-cover md:aspect-[16/9] xl:aspect-[7/4] xl:rounded-3xl"
      />
    </section>
  )
}
