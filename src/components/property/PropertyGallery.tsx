import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
import { Container } from '@/components/ui/Container'
import { LazyImage } from '@/components/ui/LazyImage'
import { Reveal, RevealItem } from '@/components/animations/Reveal'
import { cn } from '@/lib/cn'
import { pauseLenis, resumeLenis } from '@/lib/lenis-control'
import type { MediaImage } from '@/types/property'

export function PropertyGallery({ images, name }: { images: MediaImage[]; name: string }) {
  const [active, setActive] = useState<number | null>(null)

  useEffect(() => {
    if (active === null) return

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActive(null)
      if (event.key === 'ArrowLeft') {
        setActive((index) => (index === null ? index : (index + images.length - 1) % images.length))
      }
      if (event.key === 'ArrowRight') {
        setActive((index) => (index === null ? index : (index + 1) % images.length))
      }
    }

    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    pauseLenis()
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
      resumeLenis()
    }
  }, [active, images.length])

  return (
    <section className="bg-warm py-24 md:py-32">
      <Container>
        <Reveal className="mb-12">
          <RevealItem as="p" className="eyebrow text-bronze">
            Galería
          </RevealItem>
          <RevealItem as="h2" className="mt-4 font-serif text-4xl md:text-6xl">
            Atmósfera {name.replace('Residence ', '')}
          </RevealItem>
        </Reveal>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:gap-5">
          {images.map((image, index) => {
            const large = index === 0 || index === 3
            return (
              <button
                type="button"
                key={`${image.src}-${index}`}
                onClick={() => setActive(index)}
                className={cn(
                  'group relative overflow-hidden text-left',
                  large ? 'md:col-span-8 aspect-[16/10]' : 'md:col-span-4 aspect-[4/5]',
                )}
                aria-label={`Ampliar imagen: ${image.alt}`}
              >
                <LazyImage
                  src={image.src}
                  alt={image.alt}
                  width={image.width}
                  height={image.height}
                  className="h-full w-full"
                  imgClassName="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes={large ? '(min-width: 768px) 66vw, 100vw' : '(min-width: 768px) 33vw, 100vw'}
                />
              </button>
            )
          })}
        </div>
      </Container>

      <Lightbox
        images={images}
        index={active}
        onClose={() => setActive(null)}
        onPrev={() => setActive((i) => (i === null ? i : (i + images.length - 1) % images.length))}
        onNext={() => setActive((i) => (i === null ? i : (i + 1) % images.length))}
      />
    </section>
  )
}

function Lightbox({
  images,
  index,
  onClose,
  onPrev,
  onNext,
}: {
  images: MediaImage[]
  index: number | null
  onClose: () => void
  onPrev: () => void
  onNext: () => void
}) {
  const image = index !== null ? images[index] : null

  return (
    <AnimatePresence>
      {image && index !== null ? (
        <motion.div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-dark/92 p-4 md:p-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-label="Visor de imágenes"
          onClick={onClose}
        >
          <button
            type="button"
            onClick={onClose}
            className="absolute top-5 right-5 flex size-12 items-center justify-center text-warm"
            aria-label="Cerrar visor"
          >
            <X strokeWidth={1.5} />
          </button>
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation()
              onPrev()
            }}
            className="absolute left-3 flex size-12 items-center justify-center text-warm md:left-6"
            aria-label="Imagen anterior"
          >
            <ChevronLeft strokeWidth={1.25} />
          </button>
          <motion.img
            key={image.src}
            src={image.src}
            alt={image.alt}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35 }}
            className="max-h-[82vh] max-w-full object-contain"
            onClick={(event) => event.stopPropagation()}
          />
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation()
              onNext()
            }}
            className="absolute right-3 flex size-12 items-center justify-center text-warm md:right-6"
            aria-label="Imagen siguiente"
          >
            <ChevronRight strokeWidth={1.25} />
          </button>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
