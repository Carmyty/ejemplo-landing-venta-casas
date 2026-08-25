import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { ButtonLink } from '@/components/ui/Button'
import { getWhatsAppUrl } from '@/lib/whatsapp'
import { gsap } from '@/lib/gsap'
import { motion } from '@/lib/animations'

export function ClosingCTA() {
  const ref = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      if (!ref.current) return
      const headline = ref.current.querySelector('[data-cta-headline]')
      const copy = ref.current.querySelector('[data-cta-copy]')
      const actions = ref.current.querySelector('[data-cta-actions]')
      const items = [headline, copy, actions].filter(Boolean)

      const mm = gsap.matchMedia()

      mm.add('(prefers-reduced-motion: reduce)', () => {
        gsap.set(items, { opacity: 1, y: 0, scale: 1 })
      })

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.set(headline, { opacity: 0, y: 28, scale: 1.02 })
        gsap.set([copy, actions], { opacity: 0, y: 24 })

        const tl = gsap.timeline({
          defaults: { ease: motion.ease },
          scrollTrigger: {
            trigger: ref.current,
            start: 'top 78%',
            once: true,
          },
        })

        tl.to(headline, { opacity: 1, y: 0, scale: 1, duration: 0.9 }, 0)
          .to(copy, { opacity: 1, y: 0, duration: 0.7 }, 0.12)
          .to(actions, { opacity: 1, y: 0, duration: 0.7 }, 0.22)
      })

      return () => mm.revert()
    },
    { scope: ref },
  )

  return (
    <section id="cierre" ref={ref} className="bg-dark text-warm">
      <div className="flex min-h-[70vh] flex-col items-start justify-end px-5 py-20 pb-[max(5rem,calc(2.5rem+env(safe-area-inset-bottom)))] md:px-8 md:py-24 lg:px-12 xl:px-16">
        <div data-cta-headline>
          <p className="eyebrow text-stone">Siguiente paso</p>
          <h2 className="mt-5 max-w-3xl font-serif text-[clamp(2.6rem,7.5vw,6.2rem)] text-warm">
            Descubre tu
            <span className="italic"> próximo hogar.</span>
          </h2>
        </div>
        <p
          data-cta-copy
          className="mt-6 max-w-md text-sm leading-relaxed text-warm/75 md:text-base"
        >
          Agenda una visita o conversa con el estudio. Cada residencia se presenta con calma, sin
          prisa y con la atención que merece.
        </p>
        <div data-cta-actions className="mt-10 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <ButtonLink to="/contacto" variant="light" size="lg" arrow className="w-full sm:w-auto">
            Agendar visita
          </ButtonLink>
          <ButtonLink href={getWhatsAppUrl()} external variant="outline" size="lg" className="w-full sm:w-auto">
            WhatsApp
          </ButtonLink>
        </div>
      </div>
    </section>
  )
}
