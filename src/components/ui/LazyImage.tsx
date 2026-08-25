import { cn, imageSrc, imageSrcSet } from '@/lib/cn'

interface LazyImageProps {
  src: string
  alt: string
  width?: number
  height?: number
  className?: string
  imgClassName?: string
  sizes?: string
  priority?: boolean
}

export function LazyImage({
  src,
  alt,
  width,
  height,
  className,
  imgClassName,
  sizes = '(min-width: 1280px) 1200px, 100vw',
  priority = false,
}: LazyImageProps) {
  return (
    <div className={cn('overflow-hidden bg-charcoal/5', className)}>
      <img
        src={imageSrc(src, priority ? 1920 : 1400)}
        srcSet={imageSrcSet(src)}
        sizes={sizes}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={priority ? 'high' : 'auto'}
        className={cn('h-full w-full object-cover', imgClassName)}
      />
    </div>
  )
}
