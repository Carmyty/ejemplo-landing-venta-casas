import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { navLinks, site } from '@/data/site'
import { ButtonLink } from '@/components/ui/Button'
import { cn } from '@/lib/cn'
import { gsap, prefersReducedMotion } from '@/lib/gsap'

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const isHome = location.pathname === '/'
  const overHero = isHome && !scrolled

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
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header
      data-site-nav
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-[background-color,height,box-shadow,backdrop-filter,color] duration-500',
        scrolled || open
          ? 'h-16 bg-warm/90 text-navy shadow-[0_1px_0_0_rgba(11,34,53,0.08)] backdrop-blur-md md:h-[4.5rem]'
          : overHero
            ? 'h-20 bg-transparent text-warm md:h-24'
            : 'h-20 bg-transparent text-navy md:h-24',
      )}
    >
      <div className="mx-auto flex h-full w-full max-w-[1440px] items-center justify-between px-5 md:px-8 lg:px-12 xl:px-16">
        <Link
          to="/"
          className="group flex items-center gap-3"
          aria-label={`${site.name} — inicio`}
        >
          <span className="font-serif text-2xl tracking-[0.18em] md:text-[1.65rem]">
            {site.name.toUpperCase()}
          </span>
          <span
            className={cn(
              'hidden h-px w-8 origin-left transition-colors duration-500 sm:block',
              overHero && !open ? 'bg-teal-light' : 'bg-teal',
            )}
            aria-hidden
          />
        </Link>

        <nav className="hidden items-center gap-9 lg:flex" aria-label="Principal">
          {navLinks.map((link) => (
            <NavLink
              key={link.href}
              to={link.href}
              className={({ isActive }) =>
                cn(
                  'relative text-[0.72rem] font-medium tracking-[0.22em] uppercase transition-colors duration-300',
                  overHero && !scrolled ? 'hover:text-teal-light' : 'hover:text-teal',
                  isActive && 'text-teal',
                )
              }
            >
              {({ isActive }) => (
                <>
                  {link.label}
                  <span
                    className={cn(
                      'absolute -bottom-2 left-0 h-px w-full origin-left scale-x-0 bg-teal transition-transform duration-500',
                      isActive && 'scale-x-100',
                    )}
                  />
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <div className="hidden md:block">
            <ButtonLink
              to="/contacto"
              variant={overHero && !scrolled && !open ? 'outline' : 'primary'}
              size="md"
              magnetic={false}
            >
              Agenda una visita
            </ButtonLink>
          </div>

          <button
            type="button"
            className="relative flex h-11 w-11 items-center justify-center lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            onClick={() => setOpen((value) => !value)}
          >
            <span className="sr-only">{open ? 'Cerrar' : 'Menú'}</span>
            <span
              className={cn(
                'absolute h-px w-6 transition-transform duration-500',
                overHero && !scrolled && !open ? 'bg-warm' : 'bg-navy',
                open ? 'translate-y-0 rotate-45' : '-translate-y-1.5',
              )}
            />
            <span
              className={cn(
                'absolute h-px w-6 transition-transform duration-500',
                overHero && !scrolled && !open ? 'bg-warm' : 'bg-navy',
                open ? 'translate-y-0 -rotate-45' : 'translate-y-1.5',
              )}
            />
          </button>
        </div>
      </div>

      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </header>
  )
}

function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  useEffect(() => {
    if (!open || prefersReducedMotion()) return
    const items = document.querySelectorAll('#mobile-menu [data-menu-item]')
    gsap.fromTo(
      items,
      { y: 28, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.7, stagger: 0.08, ease: 'power3.out', delay: 0.1 },
    )
  }, [open])

  return (
    <div
      id="mobile-menu"
      className={cn(
        'fixed inset-0 top-16 z-40 bg-warm transition-[opacity,visibility] duration-500 lg:hidden',
        open ? 'visible opacity-100' : 'invisible opacity-0',
      )}
    >
      <nav className="flex h-[calc(100svh-4rem)] flex-col justify-between px-5 pb-10 pt-10 md:px-8">
        <ul className="flex flex-col gap-2">
          {navLinks.map((link, index) => (
            <li key={link.href} data-menu-item>
              <NavLink
                to={link.href}
                onClick={onClose}
                className={({ isActive }) =>
                  cn(
                    'flex items-baseline justify-between border-b border-navy/10 py-4 font-serif text-4xl text-navy md:text-5xl',
                    isActive && 'text-teal',
                  )
                }
              >
                {link.label}
                <span className="font-sans text-[0.65rem] tracking-[0.2em] text-slate">
                  0{index + 1}
                </span>
              </NavLink>
            </li>
          ))}
        </ul>
        <div data-menu-item>
          <ButtonLink to="/contacto" variant="primary" size="lg" className="w-full" magnetic={false}>
            Agenda una visita
          </ButtonLink>
        </div>
      </nav>
    </div>
  )
}
