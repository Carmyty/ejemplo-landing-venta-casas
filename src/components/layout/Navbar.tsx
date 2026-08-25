import { useEffect, useId, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { navLinks, site } from '@/data/site'
import { ButtonLink } from '@/components/ui/Button'
import { cn } from '@/lib/cn'
import { useLenisRef } from '@/lib/lenis-context'

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const isHome = location.pathname === '/'
  const overHero = isHome && !scrolled
  const menuId = useId()
  const toggleRef = useRef<HTMLButtonElement>(null)
  const lenisRef = useLenisRef()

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
    const lenis = lenisRef?.current ?? null

    if (open) {
      lenis?.stop()
      document.body.style.overflow = 'hidden'
    } else {
      lenis?.start()
      document.body.style.overflow = ''
    }

    return () => {
      lenis?.start()
      document.body.style.overflow = ''
    }
  }, [open, lenisRef])

  return (
    <header
      data-site-nav
      data-nav-state={scrolled || open ? 'solid' : 'transparent'}
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-[background-color,color,box-shadow,backdrop-filter] duration-500',
        scrolled || open
          ? 'bg-warm/92 text-charcoal shadow-[0_1px_0_0_rgba(23,23,23,0.08)] backdrop-blur-md'
          : overHero
            ? 'bg-transparent text-warm'
            : 'bg-transparent text-charcoal',
      )}
    >
      <div className="mx-auto flex h-16 w-full max-w-[1440px] items-center justify-between px-5 md:h-[4.25rem] md:px-8 lg:px-12 xl:px-16">
        <Link
          to="/"
          className="flex items-center gap-3"
          aria-label={`${site.name} — inicio`}
        >
          <span className="font-serif text-[1.35rem] tracking-[0.2em] md:text-2xl">
            {site.name.toUpperCase()}
          </span>
        </Link>

        <nav className="hidden items-center gap-10 lg:flex" aria-label="Principal">
          {navLinks.map((link) => (
            <NavLink
              key={link.href}
              to={link.href}
              className={({ isActive }) =>
                cn(
                  'relative text-[0.72rem] font-medium tracking-[0.18em] uppercase transition-colors duration-300',
                  overHero && !scrolled ? 'mouse-hover:text-warm/70' : 'mouse-hover:text-bronze',
                  isActive && (overHero && !scrolled ? 'text-warm' : 'text-charcoal'),
                )
              }
            >
              {({ isActive }) => (
                <>
                  {link.label}
                  <span
                    className={cn(
                      'absolute -bottom-2 left-0 h-px w-full origin-left scale-x-0 bg-bronze transition-transform duration-500',
                      isActive && 'scale-x-100',
                    )}
                  />
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden lg:block">
            <ButtonLink
              to="/contacto"
              variant={overHero && !scrolled && !open ? 'outline' : 'primary'}
              size="md"
            >
              Agendar visita
            </ButtonLink>
          </div>

          <button
            ref={toggleRef}
            type="button"
            className="relative flex size-11 items-center justify-center lg:hidden"
            aria-expanded={open}
            aria-controls={menuId}
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            onClick={() => setOpen((value) => !value)}
          >
            <span
              className={cn(
                'absolute h-px w-5 transition-transform duration-500',
                overHero && !scrolled && !open ? 'bg-warm' : 'bg-charcoal',
                open ? 'translate-y-0 rotate-45' : '-translate-y-1.5',
              )}
            />
            <span
              className={cn(
                'absolute h-px w-5 transition-transform duration-500',
                overHero && !scrolled && !open ? 'bg-warm' : 'bg-charcoal',
                open ? 'translate-y-0 -rotate-45' : 'translate-y-1.5',
              )}
            />
          </button>
        </div>
      </div>

      <MobileMenu
        id={menuId}
        open={open}
        onClose={() => {
          setOpen(false)
          toggleRef.current?.focus()
        }}
      />
    </header>
  )
}

function MobileMenu({
  id,
  open,
  onClose,
}: {
  id: string
  open: boolean
  onClose: () => void
}) {
  const panelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const panel = panelRef.current
    if (!panel) return

    const toggle = document.querySelector<HTMLElement>(`[aria-controls="${CSS.escape(id)}"]`)
    const panelFocusables = [...panel.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')]
    const focusables = toggle ? [toggle, ...panelFocusables] : panelFocusables
    panelFocusables[0]?.focus()

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
        return
      }

      if (event.key !== 'Tab' || focusables.length === 0) return

      const first = focusables[0]
      const last = focusables[focusables.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open, onClose, id])

  return (
    <div
      id={id}
      ref={panelRef}
      className={cn(
        'fixed inset-0 top-16 z-40 bg-warm transition-[opacity,visibility] duration-500 lg:hidden',
        open ? 'visible opacity-100' : 'invisible opacity-0 pointer-events-none',
      )}
      aria-hidden={!open}
      inert={open ? undefined : true}
    >
      <nav
        className="flex h-[calc(100svh-4rem)] flex-col justify-between px-5 pb-10 pt-8 md:px-8"
        aria-label="Móvil"
      >
        <ul className="flex flex-col">
          {navLinks.map((link, index) => (
            <li key={link.href}>
              <NavLink
                to={link.href}
                onClick={onClose}
                tabIndex={open ? 0 : -1}
                className={({ isActive }) =>
                  cn(
                    'flex items-baseline justify-between border-b border-charcoal/10 py-4 font-serif text-4xl text-charcoal md:text-5xl',
                    isActive && 'text-charcoal',
                  )
                }
              >
                {link.label}
                <span className="font-sans text-[0.65rem] tracking-[0.2em] text-muted">
                  0{index + 1}
                </span>
              </NavLink>
            </li>
          ))}
        </ul>
        <ButtonLink to="/contacto" variant="primary" size="lg" className="w-full">
          Agendar visita
        </ButtonLink>
      </nav>
    </div>
  )
}
