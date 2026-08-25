import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { headerNavLinks, site } from '@/data/site'
import { ButtonLink } from '@/components/ui/Button'
import { cn } from '@/lib/cn'
import { gsap, prefersReducedMotion } from '@/lib/gsap'
import { pauseLenis, resumeLenis } from '@/lib/lenis-control'

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const isHome = location.pathname === '/'
  const overHero = isHome && !scrolled && !open

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    document.documentElement.style.overflow = open ? 'hidden' : ''
    document.body.classList.toggle('is-nav-open', open)
    if (open) {
      pauseLenis()
    } else {
      resumeLenis()
    }
    return () => {
      document.body.style.overflow = ''
      document.documentElement.style.overflow = ''
      document.body.classList.remove('is-nav-open')
      resumeLenis()
    }
  }, [open])

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header
      data-site-nav
      className={cn(
        'fixed inset-x-0 top-0 z-50 text-charcoal transition-[background-color,color,border-color] duration-300',
        scrolled || open
          ? 'border-b border-charcoal/10 bg-warm/95 text-charcoal'
          : overHero
            ? 'border-b border-transparent bg-transparent text-warm'
            : 'border-b border-transparent bg-transparent text-charcoal',
      )}
    >
      <div className="mx-auto flex h-16 w-full max-w-[1440px] items-center justify-between px-5 md:h-[4.5rem] md:px-8 lg:px-12 xl:px-16">
        <Link
          to="/"
          className="flex min-h-11 items-center"
          aria-label={`${site.name} — inicio`}
        >
          <span className="font-serif text-[1.35rem] tracking-[0.22em] md:text-[1.5rem]">
            {site.name.toUpperCase()}
          </span>
        </Link>

        <nav className="hidden items-center gap-9 lg:flex" aria-label="Principal">
          {headerNavLinks.map((link) => (
            <NavLink
              key={link.href}
              to={link.href}
              className={({ isActive }) =>
                cn(
                  'relative min-h-11 inline-flex items-center text-[0.72rem] font-medium tracking-[0.22em] uppercase transition-colors duration-300',
                  overHero ? 'hover:text-warm/70' : 'hover:text-bronze',
                  isActive && (overHero ? 'text-warm' : 'text-charcoal'),
                )
              }
            >
              {({ isActive }) => (
                <>
                  {link.label}
                  <span
                    className={cn(
                      'absolute bottom-2 left-0 h-px w-full origin-left scale-x-0 transition-transform duration-500',
                      overHero ? 'bg-warm' : 'bg-charcoal',
                      isActive && 'scale-x-100',
                    )}
                  />
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <div className="hidden lg:block">
            <ButtonLink
              to="/contacto"
              variant={overHero ? 'outline' : 'secondary'}
              size="md"
            >
              Agendar visita
            </ButtonLink>
          </div>

          <button
            type="button"
            className="inline-flex min-h-11 min-w-11 items-center justify-center tracking-[0.18em] uppercase lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            onClick={() => setOpen((value) => !value)}
          >
            <span className="text-[0.72rem] font-medium">{open ? 'Cerrar' : 'Menu'}</span>
          </button>
        </div>
      </div>

      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </header>
  )
}

function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  useEffect(() => {
    if (!open) return
    const ctx = gsap.context(() => {
      if (prefersReducedMotion()) return
      const items = document.querySelectorAll('#mobile-menu [data-menu-item]')
      gsap.fromTo(
        items,
        { y: 16, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, stagger: 0.06, ease: 'power3.out' },
      )
    })
    return () => ctx.revert()
  }, [open])

  return (
    <div
      id="mobile-menu"
      className={cn(
        'fixed inset-0 top-16 z-40 bg-warm text-charcoal transition-[opacity,visibility] duration-500 lg:hidden',
        open ? 'visible opacity-100' : 'invisible opacity-0 pointer-events-none',
      )}
      aria-hidden={!open}
      aria-modal={open}
    >
      <nav
        className="flex h-[calc(100svh-4rem)] flex-col justify-between px-5 pb-[max(2.5rem,env(safe-area-inset-bottom))] pt-8 md:px-8"
        aria-label="Móvil"
      >
        <ul className="flex flex-col">
          {headerNavLinks.map((link, index) => (
            <li key={link.href} data-menu-item>
              <NavLink
                to={link.href}
                onClick={onClose}
                className={({ isActive }) =>
                  cn(
                    'flex min-h-14 items-baseline justify-between border-b border-charcoal/10 py-4 font-serif text-4xl text-charcoal md:text-5xl',
                    isActive && 'text-bronze',
                  )
                }
              >
                {link.label}
                <span className="font-sans text-[0.65rem] tracking-[0.2em] text-stone">
                  0{index + 1}
                </span>
              </NavLink>
            </li>
          ))}
        </ul>
        <div data-menu-item>
          <ButtonLink to="/contacto" variant="primary" size="lg" className="w-full">
            Agendar visita
          </ButtonLink>
        </div>
      </nav>
    </div>
  )
}
