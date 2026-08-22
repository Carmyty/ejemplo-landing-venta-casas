import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { homeHeroImage } from '@/data/site'
import { ButtonLink } from '@/components/ui/Button'
import { LazyImage } from '@/components/ui/LazyImage'
import { gsap, prefersReducedMotion } from '@/lib/gsap'

export function Hero() {
  const ref = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      if (!ref.current) return
      const clip = ref.current.querySelector('[data-hero-clip]')
      const image = ref.current.querySelector('[data-hero-image]')
      const navFade = document.querySelector('[data-site-nav]')
      const label = ref.current.querySelector('[data-hero-label]')
      const lines = ref.current.querySelectorAll('[data-hero-line]')
      const text = ref.current.querySelector('[data-hero-text]')
      const ctas = ref.current.querySelectorAll('[data-hero-cta]')
      const indicator = ref.current.querySelector('[data-hero-scroll]')

      if (prefersReducedMotion()) {
        gsap.set([clip, image, label, lines, text, ctas, indicator, navFade], {
          clearProps: 'all',
          opacity: 1,
          y: 0,
          clipPath: 'none',
        })
        return
      }

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

      gsap.set(clip, { clipPath: 'inset(18% 12% 18% 12%)' })
      gsap.set(image, { scale: 1.16 })
      gsap.set(navFade, { opacity: 0, y: -12 })
      gsap.set([label, text, indicator], { opacity: 0, y: 24 })
      gsap.set(lines, { yPercent: 110 })
      gsap.set(ctas, { opacity: 0, y: 20 })

      tl.to(clip, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.35, ease: 'power4.inOut' }, 0)
        .to(image, { scale: 1, duration: 1.6, ease: 'power2.out' }, 0)
        .to(navFade, { opacity: 1, y: 0, duration: 0.7 }, 0.55)
        .to(label, { opacity: 1, y: 0, duration: 0.7 }, 0.7)
        .to(lines, { yPercent: 0, duration: 0.95, stagger: 0.12, ease: 'power4.out' }, 0.82)
        .to(text, { opacity: 1, y: 0, duration: 0.75 }, 1.15)
        .to(ctas, { opacity: 1, y: 0, duration: 0.65, stagger: 0.1 }, 1.28)
        .to(indicator, { opacity: 1, y: 0, duration: 0.6 }, 1.5)
    },
    { scope: ref },
  )

  return (
    <section ref={ref} className="relative h-svh min-h-[640px] overflow-hidden bg-navy">
      <div data-hero-clip className="absolute inset-0">
        <div data-hero-image className="absolute inset-0 will-change-transform">
          <LazyImage
            src={homeHeroImage.src}
            alt={homeHeroImage.alt}
            width={homeHeroImage.width}
            height={homeHeroImage.height}
            priority
            className="h-full w-full"
            imgClassName="h-full w-full object-cover"
            sizes="100vw"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/25 to-navy/20" />
      </div>

      <div className="relative z-10 flex h-full flex-col justify-end px-5 pb-24 pt-32 md:px-8 md:pb-20 lg:px-12 xl:px-16">
        <p data-hero-label className="eyebrow text-sand">
          Colección residencial
        </p>

        <h1 className="mt-5 max-w-5xl font-serif text-[clamp(3.25rem,12vw,8.5rem)] leading-[0.9] text-warm">
          <span className="block overflow-hidden">
            <span data-hero-line className="block">
              Espacios
            </span>
          </span>
          <span className="block overflow-hidden">
            <span data-hero-line className="block italic">
              para vivir mejor
            </span>
          </span>
        </h1>

        <p
          data-hero-text
          className="mt-6 max-w-md text-sm leading-relaxed text-warm/80 md:text-base"
        >
          Descubre una nueva forma de habitar la arquitectura, el confort y la vida contemporánea.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
          <div data-hero-cta>
            <ButtonLink to="/propiedades" variant="light" size="lg" arrow>
              Explorar propiedades
            </ButtonLink>
          </div>
          <div data-hero-cta>
            <ButtonLink to="/contacto" variant="outline" size="lg">
              Agenda una visita
            </ButtonLink>
          </div>
        </div>
      </div>

      <div
        data-hero-scroll
        className="absolute bottom-7 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-3 md:flex"
      >
        <span className="eyebrow text-warm/70">Scroll</span>
        <span className="h-10 w-px overflow-hidden bg-warm/25">
          <span className="block h-full w-full origin-top animate-[scrollline_1.6s_ease-in-out_infinite] bg-teal-light" />
        </span>
      </div>
    </section>
  )
}
