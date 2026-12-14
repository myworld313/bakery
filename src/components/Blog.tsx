import thumbSourdough from '../assets/blog-sourdough.jpg'
import thumbBaker from '../assets/blog-baker.jpg'
import thumbWinter from '../assets/blog-winter.jpg'

const posts = [
  {
    tag: 'recipe',
    title: 'How to keep sourdough fresh for a whole week',
    image: thumbSourdough,
  },
  {
    tag: 'behind the oven',
    title: 'A day at the bakery, from 4 am to sold out',
    image: thumbBaker,
  },
  {
    tag: 'seasonal',
    title: 'Our winter menu: cinnamon, citrus and spice',
    image: thumbWinter,
  },
]

export default function Blog() {
  return (
    <section
      aria-labelledby="blog-heading"
      className="flex flex-col items-center gap-space-32 px-(--page-x)"
    >
      <h2
        id="blog-heading"
        className="max-w-[65rem] text-center text-heading font-extrabold text-balance uppercase"
      >
        Stories, recipes &amp; inspiration from our oven
      </h2>

      {/* Not links yet: there are no blog pages. Wrap each row in a Link once there are. */}
      <ul className="w-full max-w-[54rem]">
        {posts.map((p) => (
          <li
            key={p.title}
            className="flex items-center gap-space-16 border-b border-border py-space-16 md:gap-space-24"
          >
            {/* Decorative thumbnail: the title says what the story is. 64×48 on phone, 96×72 from tablet up */}
            <img
              src={p.image}
              alt=""
              className="h-12 w-16 shrink-0 rounded-md object-cover md:h-[4.5rem] md:w-24"
            />
            <div className="flex min-w-0 flex-1 flex-col items-start gap-space-4">
              {/* At least 155 wide from tablet up so the tags line up like Figma; never wraps */}
              <p className="rounded-full bg-border px-space-16 py-space-4 text-center text-label font-bold whitespace-nowrap md:min-w-[9.6875rem]">
                {p.tag}
              </p>
              <h3 className="font-serif text-title font-extrabold text-pretty uppercase">
                {p.title}
              </h3>
            </div>
            <span aria-hidden="true" className="hidden text-button font-bold md:inline">
              →
            </span>
          </li>
        ))}
      </ul>
    </section>
  )
}
