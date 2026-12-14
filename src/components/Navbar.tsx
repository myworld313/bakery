import { useEffect, useRef, useState } from 'react'
import logo from '../assets/logo.svg'
import closeIcon from '../assets/icon-close.svg'
import { useCart } from '../cart/cart'

const LINKS = [
  { label: 'About', href: '/#about' },
  { label: 'Contact', href: '/#contact' },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const headerRef = useRef<HTMLElement>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const cart = useCart()

  // Shadow only after the page scrolls
  useEffect(() => {
    function onScroll() {
      setIsScrolled(window.scrollY > 0)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Only runs while the menu is open: lock scrolling, listen for keys,
  // and close the menu if the screen grows to tablet size.
  useEffect(() => {
    if (!isOpen) return

    document.body.style.overflow = 'hidden'

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setIsOpen(false)
        toggleRef.current?.focus()
      }
      // Keep Tab inside the header and menu
      if (e.key === 'Tab' && headerRef.current) {
        const items = Array.from(
          headerRef.current.querySelectorAll<HTMLElement>('a, button'),
        ).filter((el) => el.offsetParent !== null)
        const first = items[0]
        const last = items[items.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }

    const tablet = window.matchMedia('(min-width: 48rem)')
    function handleResize(e: MediaQueryListEvent) {
      if (e.matches) setIsOpen(false)
    }

    document.addEventListener('keydown', handleKeyDown)
    tablet.addEventListener('change', handleResize)
    return () => {
      document.body.style.overflow = ''
      document.removeEventListener('keydown', handleKeyDown)
      tablet.removeEventListener('change', handleResize)
    }
  }, [isOpen])

  return (
    <header ref={headerRef} className="sticky top-0 z-20">
      <div
        className={`flex items-center justify-between gap-space-8 min-[420px]:gap-space-16 border-b border-border bg-background px-(--page-x) py-space-16 md:h-16 md:gap-space-32 md:py-0 ${isScrolled ? 'shadow-sm' : ''}`}
      >
        <a href="/" className="flex shrink-0 items-center gap-space-8 max-[390px]:gap-1">
          <img src={logo} alt="" className="size-8 max-[390px]:size-6" />
          <span className="font-serif text-[1.5rem] max-[390px]:text-xl leading-[1.875rem] font-extrabold whitespace-nowrap">Sunday Loaf</span>
        </a>

        {/* Tablet and desktop: links in the bar */}
        <nav aria-label="Main" className="hidden md:ml-auto md:flex md:items-center md:gap-space-32">
          <ul className="flex items-center gap-space-24">
            {LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-button font-bold decoration-2 underline-offset-[6px] hover:underline hover:decoration-accent aria-[current=page]:underline aria-[current=page]:decoration-text"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="/#menu"
            className="inline-flex h-10 items-center rounded-md border border-primary px-space-16 text-button font-bold text-primary hover:bg-primary hover:text-on-primary"
          >
            Order pickup
          </a>
        </nav>

        {/* Cart: every screen size */}
        <button
          type="button"
          onClick={cart.open}
          aria-label={`Cart, ${cart.count} ${cart.count === 1 ? 'item' : 'items'}`}
          className="ml-auto inline-flex h-10 max-[420px]:px-2 max-[390px]:gap-1 items-center gap-space-8 rounded-md bg-primary px-space-16 text-button font-bold text-on-primary hover:bg-primary-hover md:ml-0"
        >
          Cart
          <span aria-hidden="true" className="min-w-6 rounded-full bg-background px-space-4 text-center text-label text-text">
            {cart.count}
          </span>
        </button>

        {/* Mobile: menu button */}
        <button
          ref={toggleRef}
          type="button"
          className="flex size-12 shrink-0 items-center justify-center md:hidden"
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? (
            <img src={closeIcon} alt="" className="size-12" />
          ) : (
            <span aria-hidden="true" className="flex w-[1.375rem] flex-col gap-1">
              <span className="h-0.5 rounded-full bg-text" />
              <span className="h-0.5 rounded-full bg-text" />
              <span className="h-0.5 rounded-full bg-text" />
            </span>
          )}
        </button>
      </div>

      {isOpen && (
        <>
          {/* Dark layer over the page; tapping it closes the menu */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-full h-dvh bg-bakery-chocolate-deep/50 md:hidden"
            onClick={() => setIsOpen(false)}
          />
          {/* Panel starts 80 from the top (right under the bar), 8 padding on top */}
          <nav
            id="mobile-menu"
            aria-label="Main"
            className="absolute inset-x-0 top-full rounded-b-lg bg-background px-space-24 pt-space-8 pb-space-24 md:hidden"
          >
            <ul>
              {LINKS.map((link) => (
                <li key={link.href} className="border-border not-last:border-b">
                  <a
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="block py-space-16 font-serif text-title font-extrabold uppercase"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </>
      )}
    </header>
  )
}
