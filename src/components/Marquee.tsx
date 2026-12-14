import bread from '../assets/marquee-bread.jpg'

// One copy of the moving line. The bread oval scales with the type:
// 104×124 on phone (89px type), 171×200 from tablet up (144px type), like Figma.
function Row() {
  const breadClass =
    'h-[7.75rem] w-[6.5rem] shrink-0 rounded-2xl object-cover md:h-[12.5rem] md:w-[10.6875rem]'
  return (
    <div className="flex shrink-0 items-center gap-space-16 pr-space-16">
      <span>Freshly</span>
      <img src={bread} alt="" className={breadClass} />
      <span>Baked goods</span>
      <img src={bread} alt="" className={breadClass} />
    </div>
  )
}

export default function Marquee() {
  return (
    <section className="overflow-hidden">
      {/* Screen readers hear the words once; the moving copies are hidden from them */}
      <p className="sr-only">Freshly baked goods</p>
      {/* Two copies side by side; sliding left by half loops seamlessly.
          motion-reduce: stays still for visitors who turned on Reduce motion. */}
      <div
        aria-hidden="true"
        className="flex w-max animate-marquee font-serif text-display-xl font-extrabold whitespace-nowrap text-accent uppercase motion-reduce:animate-none"
      >
        <Row />
        <Row />
      </div>
    </section>
  )
}
