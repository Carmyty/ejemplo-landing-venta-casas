import { useGSAP } from '@gsap/react'
import { useRef } from 'react'
import { gsap, prefersReducedMotion } from '@/lib/gsap'

interface NumberRevealProps {
  value: number
  decimals?: number
  prefix?: string
  suffix?: string
  className?: string
  padStart?: number
}

export function NumberReveal({
  value,
  decimals = 0,
  prefix = '',
  suffix = '',
  className,
  padStart,
}: NumberRevealProps) {
  const ref = useRef<HTMLSpanElement>(null)

  useGSAP(
    () => {
      if (!ref.current) return

      const format = (n: number) => {
        const fixed = decimals > 0 ? n.toFixed(decimals) : Math.round(n).toString()
        if (padStart && decimals === 0) {
          return fixed.padStart(padStart, '0')
        }
        return fixed
      }

      if (prefersReducedMotion()) {
        ref.current.textContent = `${prefix}${format(value)}${suffix}`
        return
      }

      const state = { n: 0 }
      gsap.to(state, {
        n: value,
        duration: 1.4,
        ease: 'power2.out',
        onUpdate: () => {
          if (ref.current) {
            ref.current.textContent = `${prefix}${format(state.n)}${suffix}`
          }
        },
        scrollTrigger: {
          trigger: ref.current,
          start: 'top 85%',
          once: true,
        },
      })
    },
    { dependencies: [value, decimals, prefix, suffix, padStart] },
  )

  return (
    <span ref={ref} className={className}>
      {prefix}
      {padStart && decimals === 0 ? '0'.repeat(padStart) : decimals > 0 ? (0).toFixed(decimals) : '0'}
      {suffix}
    </span>
  )
}
