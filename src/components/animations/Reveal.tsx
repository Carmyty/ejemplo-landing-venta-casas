import { useGSAP } from '@gsap/react'
import { useRef } from 'react'
import { fadeUp } from '@/lib/animations'
import { cn } from '@/lib/cn'

interface RevealProps {
  children: React.ReactNode
  className?: string
  delay?: number
}

export function Reveal({ children, className, delay = 0 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      if (!ref.current) return
      const items = ref.current.querySelectorAll('[data-reveal], [data-reveal-item]')
      fadeUp(items.length ? items : ref.current, ref.current, { delay })
    },
    { scope: ref, dependencies: [delay] },
  )

  return (
    <div ref={ref} className={cn(className)}>
      {children}
    </div>
  )
}

export function RevealItem({
  children,
  className,
  as: Tag = 'div',
}: {
  children: React.ReactNode
  className?: string
  as?: 'div' | 'p' | 'h1' | 'h2' | 'h3' | 'span' | 'li'
}) {
  return (
    <Tag data-reveal data-reveal-item className={className}>
      {children}
    </Tag>
  )
}
