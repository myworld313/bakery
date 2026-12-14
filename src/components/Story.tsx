import storyImage from '../assets/story-counter.jpg'

export default function Story() {
  return (
    <section id="about" className="px-(--page-x)">
      {/* Phone/tablet: heading, photo, text stacked.
          Desktop (1280+): photo left (4 parts), heading + text right (3 parts). */}
      <div className="grid gap-space-24 rounded-lg bg-surface p-space-16 md:p-space-24 xl:grid-cols-[4fr_3fr] xl:gap-x-space-48 xl:gap-y-space-32 xl:p-space-32">
        <div className="flex flex-col gap-space-4 xl:col-start-2 xl:row-start-1">
          <h2 className="text-heading font-extrabold">
            From one starter <br />
            to your table
          </h2>
          <p className="font-serif text-subheading font-extrabold text-balance text-accent">
            We believe baking is about bringing people together with every loaf we make.
          </p>
        </div>

        <img
          src={storyImage}
          alt="A baker behind a counter of croissants, meringues and pastries"
          className="h-60 w-full rounded-md object-cover md:h-[25rem] xl:col-start-1 xl:row-span-2 xl:row-start-1 xl:h-full xl:rounded-lg"
        />

        <div className="flex max-w-[55ch] flex-col gap-space-16 text-pretty text-body-lg xl:col-start-2">
          <p>
            Sunday Loaf started with one sourdough starter and a habit of baking for friends.
            Every loaf is still shaped by hand, fermented slowly and sold the same day it comes
            out of the oven. If it doesn’t sell, it goes to the shelter down the road, never back
            on the counter.
          </p>
          <p>
            The oven is lit at 4 am, the first loaves are out by 5 and the doors open at 7. Come
            early, because the croissants go fast.
          </p>
        </div>
      </div>
    </section>
  )
}
