import store from '../assets/store-pastry-case.jpg'

export default function StorePhoto() {
  return (
    <section className="px-(--page-x)">
      {/* Phone 4:3, tablet 16:9, desktop wide 20:9 (Figma 1376×620) */}
      <img
        src={store}
        alt="Our pastry case: croissants, pain au chocolat and pretzels with handwritten price cards"
        className="aspect-[4/3] w-full rounded-lg object-cover md:aspect-[16/9] lg:aspect-[20/9]"
      />
    </section>
  )
}
