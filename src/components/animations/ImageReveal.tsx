import { useGSAP } from '@gsap/react'
import { useRef } from 'react'
import { imageReveal, lightParallax } from '@/lib/animations'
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
  withParallax = false,
}: ImageRevealProps) {
  const ref = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      if (!ref.current) return
      const image = ref.current.querySelector('img')
      if (!image) return

      imageReveal(image, ref.current)

      if (withParallax) {
        const mm = lightParallax(image, ref.current)
        return () => mm?.revert()
      }
    },
    { scope: ref, dependencies: [withParallax, src] },
  )

  return (
    <div ref={ref} data-motion-image className={cn('overflow-hidden', className)}>
      <LazyImage
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes={sizes}
        priority={priority}
        className="h-full w-full"
        imgClassName={cn(
          'h-full w-full object-cover',
          withParallax && 'lg:h-[118%] lg:max-w-none',
        )}
      />
    </div>
  )
}
