import { useEffect, useRef } from 'react'
import Lenis from 'lenis'
import { ScrollTrigger, gsap } from '@/lib/gsap'
import { registerLenis } from '@/lib/lenis-control'

export function useLenis() {
  const lenisRef = useRef<Lenis | null>(null)

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    let tickerCallback: ((time: number) => void) | null = null

    const destroy = () => {
      if (tickerCallback) {
        gsap.ticker.remove(tickerCallback)
        tickerCallback = null
      }
      gsap.ticker.lagSmoothing(500, 33)
      lenisRef.current?.destroy()
      lenisRef.current = null
      registerLenis(null)
    }

    const create = () => {
      destroy()
      if (media.matches) return

      const lenis = new Lenis({
        duration: 1.1,
        smoothWheel: true,
        syncTouch: false,
        touchMultiplier: 1,
        autoRaf: false,
      })

      lenisRef.current = lenis
      registerLenis(lenis)
      lenis.on('scroll', ScrollTrigger.update)

      tickerCallback = (time: number) => {
        lenis.raf(time * 1000)
      }

      gsap.ticker.add(tickerCallback)
      gsap.ticker.lagSmoothing(0)
      requestAnimationFrame(() => ScrollTrigger.refresh())
    }

    create()
    media.addEventListener('change', create)

    return () => {
      media.removeEventListener('change', create)
      destroy()
    }
  }, [])

  return lenisRef
}
