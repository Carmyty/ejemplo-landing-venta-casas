import { useRef, type MouseEvent } from 'react'
import { gsap } from '@/lib/gsap'
import { useIsDesktop, useReducedMotion } from '@/hooks/useMediaQuery'

export function useMagnetic<T extends HTMLElement>(strength = 0.28) {
  const ref = useRef<T | null>(null)
  const isDesktop = useIsDesktop()
  const reduced = useReducedMotion()

  const onMouseMove = (event: MouseEvent<T>) => {
    if (!isDesktop || reduced) return
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = event.clientX - rect.left - rect.width / 2
    const y = event.clientY - rect.top - rect.height / 2
    gsap.to(el, {
      x: x * strength,
      y: y * strength,
      duration: 0.45,
      ease: 'power3.out',
    })
  }

  const onMouseLeave = () => {
    if (!isDesktop || reduced) return
    gsap.to(ref.current, {
      x: 0,
      y: 0,
      duration: 0.7,
      ease: 'elastic.out(1, 0.45)',
    })
  }

  return { ref, onMouseMove, onMouseLeave }
}
