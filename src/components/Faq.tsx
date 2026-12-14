const faqs = [
  {
    q: 'Do you offer custom cakes?',
    a: 'Yes. We make custom cakes for birthdays, weddings and other celebrations. Please order at least five days ahead so we can plan the design and bake it fresh.',
  },
  {
    // DRAFT answer, not in Figma: Marlon to confirm
    q: 'Do you have gluten-free options?',
    a: 'We bake a small gluten-free selection each week. Our kitchen also handles wheat flour, so we can’t promise it’s safe for celiac disease. Ask at the counter for today’s options.',
  },
  {
    // DRAFT answer, not in Figma: Marlon to confirm
    q: 'Can I order for pickup?',
    a: 'Yes. Call or message us by 3 pm and your order will be ready the next morning.',
  },
  {
    // DRAFT answer, not in Figma: Marlon to confirm
    q: 'Do you offer catering?',
    a: 'We cater breakfasts, office meetings and small events. Get in touch with your date and headcount and we’ll put together a menu.',
  },
  {
    // DRAFT answer, not in Figma: Marlon to confirm
    q: 'Where do you source ingredients?',
    a: 'Our flour, butter and eggs come from local farms and mills whenever we can get them.',
  },
]

export default function Faq() {
  return (
    // Phone and tablet: stacked. Desktop: intro left, questions right (Figma 560 : 757).
    <section
      aria-labelledby="faq-heading"
      className="grid gap-space-32 px-(--page-x) lg:grid-cols-[560fr_757fr] lg:items-start lg:gap-space-48"
    >
      {/* lg:self-center: from 1024 up the intro sits in the middle of the questions column */}
      <div className="flex flex-col gap-space-24 lg:self-center">
        <h2 id="faq-heading" className="text-heading font-extrabold text-balance uppercase">
          Frequently asked questions
        </h2>
        <p className="text-body text-text-muted">
          Can’t find your answer? Call or message us and we’ll get back to you within a day.
        </p>
      </div>

      {/* <details> gives keyboard and screen-reader support for free.
          Sharing name="faq" means opening one closes the others. */}
      <div className="flex flex-col gap-space-16">
        {faqs.map((f, i) => (
          <details key={f.q} name="faq" open={i === 0} className="group rounded-md bg-surface">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-space-16 rounded-md px-space-24 py-space-16 text-label font-bold [&::-webkit-details-marker]:hidden">
              {f.q}
              <span aria-hidden="true" className="text-button">
                <span className="group-open:hidden">+</span>
                <span className="hidden group-open:inline">−</span>
              </span>
            </summary>
            <p className="px-space-24 pb-space-16 text-body text-text-muted">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
