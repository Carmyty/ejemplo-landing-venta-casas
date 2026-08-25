import { useEffect, Suspense } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { WhatsAppButton } from '@/components/layout/WhatsAppButton'
import { useLenis } from '@/hooks/useLenis'
import { ScrollTrigger } from '@/lib/gsap'
import { LenisContext } from '@/lib/lenis-context'

function PageFallback() {
  return <div className="min-h-[70svh] bg-warm" aria-live="polite" aria-busy="true" />
}

export function Layout() {
  const location = useLocation()
  const lenisRef = useLenis()

  useEffect(() => {
    lenisRef.current?.scrollTo(0, { immediate: true })
    window.scrollTo(0, 0)
    const timeout = window.setTimeout(() => {
      ScrollTrigger.refresh()
    }, 80)
    return () => window.clearTimeout(timeout)
  }, [location.pathname, lenisRef])

  return (
    <LenisContext.Provider value={lenisRef}>
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[80] focus:bg-charcoal focus:px-4 focus:py-2 focus:text-warm"
      >
        Saltar al contenido
      </a>
      <Navbar />
      <main id="contenido">
        <Suspense fallback={<PageFallback />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      <WhatsAppButton />
    </LenisContext.Provider>
  )
}
