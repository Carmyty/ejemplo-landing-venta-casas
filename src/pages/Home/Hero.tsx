import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { homeHeroImage, site } from '@/data/site'
import { ButtonLink } from '@/components/ui/Button'
import { LazyImage } from '@/components/ui/LazyImage'
import { gsap } from '@/lib/gsap'
import { motion } from '@/lib/animations'

export function Hero() {
  const ref = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      if (!ref.current) return
      const image = ref.current.querySelector('[data-hero-image] img')
      const label = ref.current.querySelector('[data-hero-label]')
      const heading = ref.current.querySelector('[data-hero-heading]')
      const text = ref.current.querySelector('[data-hero-text]')
      const cta = ref.current.querySelector('[data-hero-cta]')
      const indicator = ref.current.querySelector('[data-hero-scroll]')

      const mm = gsap.matchMedia()

      mm.add('(prefers-reduced-motion: reduce)', () => {
        gsap.set([image, label, heading, text, cta, indicator].filter(Boolean), {
          opacity: 1,
          y: 0,
          scale: 1,
          yPercent: 0,
        })
      })

      mm.add('(max-width: 1023px) and (prefers-reduced-motion: no-preference)', () => {
        playEntrance({ image, label, heading, text, cta, indicator: null })
      })

      mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
        playEntrance({ image, label, heading, text, cta, indicator })

        if (image && ref.current) {
          gsap.fromTo(
            image,
            { yPercent: 0 },
            {
              yPercent: motion.parallaxYPercent,
              ease: 'none',
              scrollTrigger: {
                trigger: ref.current,
                start: 'top top',
                end: 'bottom top',
                scrub: 0.45,
              },
            },
          )
        }
      })

      return () => mm.revert()
    },
    { scope: ref },
  )

  return (
    <section ref={ref} className="relative h-svh min-h-[640px] overflow-hidden bg-dark">
      <div className="absolute inset-0 overflow-hidden" data-hero-image>
        <LazyImage
          src={homeHeroImage.src}
          alt={homeHeroImage.alt}
          width={homeHeroImage.width}
          height={homeHeroImage.height}
          priority
          className="h-full w-full"
          imgClassName="h-full w-full object-cover lg:h-[118%] lg:max-w-none"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark/45 via-dark/10 to-dark/5" aria-hidden />
      </div>

      <div className="relative z-10 flex h-full flex-col justify-end px-5 pb-[max(6.5rem,calc(4.5rem+env(safe-area-inset-bottom)))] pt-28 md:px-8 md:pb-20 lg:px-12 xl:px-16">
        <p data-hero-label className="eyebrow text-warm/80">
          {site.name.toUpperCase()}
        </p>

        <h1
          data-hero-heading
          className="mt-4 max-w-5xl font-serif text-[clamp(2.75rem,11vw,8.25rem)] leading-[0.92] text-warm md:mt-5"
        >
          <span className="block md:hidden">Espacios para vivir mejor</span>
          <span className="hidden md:block">
            Espacios
            <span className="block italic">para vivir mejor</span>
          </span>
        </h1>

        <p
          data-hero-text
          className="mt-5 max-w-md text-sm leading-relaxed text-warm/80 md:mt-6 md:text-base"
        >
          Descubre una nueva forma de habitar la arquitectura, el confort y la vida contemporánea.
        </p>

        <div data-hero-cta className="mt-7 md:mt-8">
          <ButtonLink to="/propiedades" variant="light" size="lg" arrow className="w-[calc(100%-4.75rem)] sm:w-auto">
            Ver propiedades
          </ButtonLink>
        </div>
      </div>

      <div
        data-hero-scroll
        className="absolute bottom-7 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-3 md:flex"
      >
        <span className="eyebrow text-warm/70">Scroll</span>
        <span className="h-10 w-px overflow-hidden bg-warm/25">
          <span className="block h-full w-full origin-top animate-[scrollline_1.6s_ease-in-out_infinite] bg-warm" />
        </span>
      </div>
    </section>
  )
}

function playEntrance({
  image,
  label,
  heading,
  text,
  cta,
  indicator,
}: {
  image: Element | null
  label: Element | null
  heading: Element | null
  text: Element | null
  cta: Element | null
  indicator: Element | null
}) {
  if (image) gsap.set(image, { scale: motion.imageScale })
  gsap.set([label, heading, text, cta, indicator].filter(Boolean), { opacity: 0, y: 24 })

  const tl = gsap.timeline({ defaults: { ease: motion.ease } })

  if (image) {
    tl.to(image, { scale: 1, duration: 1.1, ease: 'power2.out' }, 0)
  }
  if (label) tl.to(label, { opacity: 1, y: 0, duration: 0.7 }, 0.16)
  if (heading) tl.to(heading, { opacity: 1, y: 0, duration: 0.85 }, 0.22)
  if (text) tl.to(text, { opacity: 1, y: 0, duration: 0.7 }, 0.4)
  if (cta) tl.to(cta, { opacity: 1, y: 0, duration: 0.65 }, 0.55)
  if (indicator) tl.to(indicator, { opacity: 1, y: 0, duration: 0.5 }, 0.78)
}
