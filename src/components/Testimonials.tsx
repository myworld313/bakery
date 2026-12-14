const reviews = [
  {
    quote: '“The sourdough is the best I’ve had outside of Paris. I plan my Saturday around it.”',
    initials: 'MR',
    name: 'Maya R. · Seminole Heights',
    // Toffee card, cream text (Figma's wheat name is too low-contrast on toffee)
    card: 'bg-accent text-on-primary',
  },
  {
    quote: '“Warm croissants at 7 am and the friendliest people in town. It’s our new weekend ritual.”',
    initials: 'JT',
    name: 'Jordan T. · Ybor City',
    // Wheat card, chocolate text
    card: 'bg-surface text-text',
  },
]

export default function Testimonials() {
  return (
    // Phone and tablet: stacked. Desktop: two side by side.
    <section
      aria-label="Customer reviews"
      className="grid gap-space-24 px-(--page-x) lg:grid-cols-2 lg:gap-space-32"
    >
      {reviews.map((r) => (
        <figure
          key={r.initials}
          className={`flex flex-col justify-center gap-space-24 rounded-lg p-space-24 md:gap-space-32 md:p-space-48 ${r.card}`}
        >
          <p className="w-fit rounded-full bg-primary px-space-16 py-space-4 text-label font-bold text-on-primary">
            reviews
          </p>
          <p role="img" aria-label="5 out of 5 stars" className="text-body">
            ★★★★★
          </p>
          <blockquote className="font-serif text-subheading font-extrabold text-pretty">
            {r.quote}
          </blockquote>
          <figcaption className="flex items-center gap-space-16 text-button font-bold">
            <span
              aria-hidden="true"
              className="grid size-10 shrink-0 place-items-center rounded-lg bg-border text-label font-bold text-text"
            >
              {r.initials}
            </span>
            {r.name}
          </figcaption>
        </figure>
      ))}
    </section>
  )
}
