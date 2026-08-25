import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { manifestoImage } from '@/data/site'
import { Container } from '@/components/ui/Container'
import { ImageReveal } from '@/components/animations/ImageReveal'
import { gsap } from '@/lib/gsap'
import { motion } from '@/lib/animations'

const lines = [
  'No solo construimos casas.',
  'Creamos espacios para vivir.',
]

export function Manifesto() {
  const ref = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      if (!ref.current) return
      const items = ref.current.querySelectorAll('[data-line]')
      const copy = ref.current.querySelector('[data-reveal]')
      const mm = gsap.matchMedia()

      mm.add('(prefers-reduced-motion: reduce)', () => {
        gsap.set([items, copy], { y: 0, opacity: 1 })
      })

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline({
          defaults: { ease: motion.ease },
          scrollTrigger: {
            trigger: ref.current,
            start: 'top 80%',
            once: true,
          },
        })

        tl.from(items, {
          y: motion.y,
          opacity: 0,
          stagger: motion.stagger,
          duration: motion.duration,
        })

        if (copy) {
          tl.from(copy, { y: motion.y, opacity: 0, duration: 0.75 }, 0.16)
        }
      })

      return () => mm.revert()
    },
    { scope: ref },
  )

  return (
    <section ref={ref} className="relative overflow-hidden bg-warm py-24 md:py-32 lg:py-40">
      <Container className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <p className="eyebrow text-bronze">Manifiesto</p>
          <h2 className="mt-6 max-w-3xl font-serif text-[clamp(2.2rem,5.6vw,4.6rem)] leading-[0.96] text-charcoal">
            {lines.map((line) => (
              <span key={line} className="block overflow-hidden pb-2">
                <span data-line className="block">
                  {line}
                </span>
              </span>
            ))}
          </h2>
          <p data-reveal className="mt-8 max-w-lg text-base leading-relaxed text-stone md:text-lg">
            Cada residencia se diseña como un objeto arquitectónico: proporción, materia y luz al
            servicio de una vida cotidiana más precisa. No acumulamos metros. Componemos espacios.
          </p>
        </div>

        <div className="lg:col-span-5">
          <ImageReveal
            src={manifestoImage.src}
            alt={manifestoImage.alt}
            width={manifestoImage.width}
            height={manifestoImage.height}
            className="aspect-[4/5] w-full"
            sizes="(min-width: 1024px) 40vw, 100vw"
          />
        </div>
      </Container>
    </section>
  )
}
