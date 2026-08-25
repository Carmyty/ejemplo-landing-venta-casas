import { useEffect, useRef } from 'react'
import Lenis from 'lenis'
import { ScrollTrigger, gsap, prefersReducedMotion } from '@/lib/gsap'
import { registerLenis } from '@/lib/lenis-control'

export function useLenis() {
  const lenisRef = useRef<Lenis | null>(null)

  useEffect(() => {
    if (prefersReducedMotion()) return

    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
      autoRaf: false,
      touchMultiplier: 1.2,
    })

    lenisRef.current = lenis
    registerLenis(lenis)
    lenis.on('scroll', ScrollTrigger.update)

    const tickerCallback = (time: number) => {
      lenis.raf(time * 1000)
    }

    gsap.ticker.add(tickerCallback)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(tickerCallback)
      gsap.ticker.lagSmoothing(500, 33)
      lenis.destroy()
      lenisRef.current = null
      registerLenis(null)
    }
  }, [])

  return lenisRef
}
