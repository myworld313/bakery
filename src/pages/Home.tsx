import { useEffect } from 'react'
import { useLocation } from 'react-router'
import Hero from '../components/Hero'
import StarBand from '../components/StarBand'
import Story from '../components/Story'
import Featured from '../components/Featured'
import Promo from '../components/Promo'
import MadeWithCare from '../components/MadeWithCare'
import Marquee from '../components/Marquee'
import StorePhoto from '../components/StorePhoto'
import Testimonials from '../components/Testimonials'
import Blog from '../components/Blog'
import Faq from '../components/Faq'
import Cta from '../components/Cta'

function Home() {
  const { hash } = useLocation()
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView()
  }, [hash])

  return (
    // Sections are spaced by <main>'s gap (--section-gap in index.css).
    // The two wrappers keep related pieces closer than a full section gap.
    <>
      {/* The star band is a divider between hero and story: the same space above and below it,
          a little tighter than a full section gap (phone 32 · tablet 55 · desktop 89) */}
      <div className="flex flex-col gap-space-32 md:gap-section-55 lg:gap-section-89">
        <Hero />
        <StarBand />
        <Story />
      </div>
      <Featured />
      <Promo />
      {/* The marquee is a band between two sections: the same space above and below it,
          a little tighter than a full section gap (phone 32 · tablet 55 · desktop 89) */}
      <div className="flex flex-col gap-space-32 md:gap-section-55 lg:gap-section-89">
        <MadeWithCare />
        <Marquee />
        <StorePhoto />
      </div>
      <Testimonials />
      <Blog />
      <Faq />
      <Cta />
    </>
  )
}

export default Home
