import { useGSAP } from '@gsap/react'
import { useRef } from 'react'
import { imageReveal } from '@/lib/animations'
import { LazyImage } from '@/components/ui/LazyImage'
import { cn } from '@/lib/cn'

interface ImageRevealProps {
  src: string
  alt: string
  width?: number
  height?: number
  className?: string
  sizes?: string
  priority?: boolean
  withParallax?: boolean
}

export function ImageReveal({
  src,
  alt,
  width,
  height,
  className,
  sizes,
  priority,
}: ImageRevealProps) {
  const ref = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      if (!ref.current) return
      const wrapper = ref.current.querySelector('[data-reveal-clip]')
      const image = ref.current.querySelector('img')
      if (wrapper && image) {
        imageReveal(wrapper, image, ref.current)
      }
    },
    { scope: ref, dependencies: [src] },
  )

  return (
    <div ref={ref} className={cn('overflow-hidden', className)}>
      <div data-reveal-clip className="h-full w-full">
        <LazyImage
          src={src}
          alt={alt}
          width={width}
          height={height}
          sizes={sizes}
          priority={priority}
          className="h-full w-full"
          imgClassName="h-full w-full object-cover"
        />
      </div>
    </div>
  )
}
