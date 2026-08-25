import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { properties } from '@/data/properties'
import { site } from '@/data/site'
import { Container } from '@/components/ui/Container'
import { editorialReveal } from '@/lib/animations'

export function Location() {
  const city = properties[0]?.location.city ?? site.city
  const ref = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      if (!ref.current) return
      const mm = editorialReveal(ref.current)
      return () => mm.revert()
    },
    { scope: ref },
  )

  return (
    <section ref={ref} className="bg-warm py-24 md:py-32">
      <Container className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div data-reveal className="lg:col-span-5">
          <p className="eyebrow text-bronze">Ubicación</p>
          <h2 className="mt-4 font-serif text-4xl text-charcoal md:text-6xl">{city}</h2>
          <p className="mt-6 max-w-md text-sm leading-relaxed text-charcoal/70 md:text-base">
            {site.tagline}
          </p>
        </div>

        <ul className="lg:col-span-7">
          {properties.map((property) => (
            <li
              key={property.id}
              data-reveal
              className="flex flex-col gap-2 border-t border-charcoal/10 py-6 first:border-t-0 first:pt-0 sm:flex-row sm:items-baseline sm:justify-between"
            >
              <p className="font-serif text-2xl text-charcoal md:text-3xl">{property.name}</p>
              <p className="text-sm text-charcoal/70">
                {property.location.neighborhood}, {property.location.city}
              </p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
