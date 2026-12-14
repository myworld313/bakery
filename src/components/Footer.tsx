import { useState } from 'react'
import logo from '../assets/logo-on-dark.svg'
import instagram from '../assets/icon-instagram.svg'
import facebook from '../assets/icon-facebook.svg'
import pinterest from '../assets/icon-pinterest.svg'

// Not links yet: no social accounts set. Add each href once there is one.
const socials = [
  { name: 'Instagram', icon: instagram },
  { name: 'Facebook', icon: facebook },
  { name: 'Pinterest', icon: pinterest },
]

export default function Footer() {
  // No newsletter service yet: show a note instead of sending the email anywhere.
  const [submitted, setSubmitted] = useState(false)

  return (
    <footer className="flex flex-col gap-space-48 bg-primary px-(--page-x) py-section-55 text-on-primary lg:py-section-89">
      {/* Phone and tablet: stacked, centered. Desktop: social | newsletter | contact (Figma 3 : 6 : 3). */}
      <div className="grid grid-cols-1 gap-space-48 lg:grid-cols-[3fr_6fr_3fr] lg:gap-space-16">
        {/* Desktop: pinned to the top, then 59 down so the 34px icons center on the email field (its center is 76 down), like Figma */}
        <ul aria-label="Sunday Loaf on social media" className="flex items-center justify-center gap-space-24 lg:self-start lg:pt-[3.6875rem]">
          {socials.map((s) => (
            <li key={s.name} className="grid size-[2.125rem] place-items-center">
              <img src={s.icon} alt={s.name} />
            </li>
          ))}
        </ul>

        <form
          onSubmit={(e) => {
            e.preventDefault()
            setSubmitted(true)
          }}
          className="flex flex-col items-center gap-space-16"
        >
          <label htmlFor="newsletter-email" className="text-body">
            Subscribe to our newsletter
          </label>
          <div className="flex w-full max-w-[36rem] items-center rounded-full bg-background py-space-8 pr-space-8 pl-space-24 max-[390px]:pl-3 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-surface">
            <input
              id="newsletter-email"
              type="email"
              required
              placeholder="Email address"
              className="min-w-0 flex-1 bg-transparent text-body text-text placeholder:text-text-muted focus:outline-none"
            />
            <button type="submit" className="h-13 shrink-0 rounded-full bg-accent px-space-24 max-[390px]:px-3 text-button font-bold text-on-primary hover:bg-accent-hover">
              Subscribe
            </button>
          </div>
          <p role="status" className="text-body">
            {submitted && 'Thanks! Newsletter sign-ups open soon.'}
          </p>
        </form>

        {/* Sample details from Figma: replace with the real ones before launch */}
        <address id="contact" className="flex flex-col items-center gap-space-24 not-italic lg:items-end">
          <p className="text-label font-bold">Contact</p>
          <div className="flex flex-col items-center text-price font-bold lg:items-end">
            <a href="tel:+18135550142" className="hover:underline">(813) 555-0142</a>
            <a href="mailto:hello@sundayloaf.com" className="hover:underline">hello@sundayloaf.com</a>
            <span>Tampa, FL</span>
          </div>
        </address>
      </div>

      <div className="flex items-center justify-center gap-space-16 md:gap-space-24">
        <img src={logo} alt="" className="size-12 md:size-18" />
        <p className="font-serif text-heading font-extrabold">Sunday Loaf</p>
      </div>
    </footer>
  )
}
