import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { manifestoImage } from '@/data/site'
import { Container } from '@/components/ui/Container'
import { ImageReveal } from '@/components/animations/ImageReveal'
import { gsap, prefersReducedMotion } from '@/lib/gsap'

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
      if (prefersReducedMotion()) {
        gsap.set(items, { y: 0, opacity: 1 })
        return
      }

      gsap.from(items, {
        y: 72,
        opacity: 0,
        stagger: 0.12,
        ease: 'none',
        scrollTrigger: {
          trigger: ref.current,
          start: 'top 75%',
          end: 'top 28%',
          scrub: 0.8,
        },
      })
    },
    { scope: ref },
  )

  return (
    <section ref={ref} className="relative overflow-hidden bg-warm py-24 md:py-32 lg:py-40">
      <Container className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <p className="eyebrow text-teal">Manifiesto</p>
          <h2 className="mt-6 max-w-3xl font-serif text-[clamp(2.4rem,6vw,4.8rem)] leading-[0.96] text-navy">
            {lines.map((line) => (
              <span key={line} className="block overflow-hidden pb-2">
                <span data-line className="block">
                  {line}
                </span>
              </span>
            ))}
          </h2>
          <p className="mt-8 max-w-lg text-base leading-relaxed text-slate md:text-lg">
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
            withParallax
            className="aspect-[4/5] w-full"
            sizes="(min-width: 1024px) 40vw, 100vw"
          />
        </div>
      </Container>
    </section>
  )
}
