import { Container } from '@/components/ui/Container'
import { NumberReveal } from '@/components/animations/NumberReveal'
import { Reveal, RevealItem } from '@/components/animations/Reveal'
import type { Property } from '@/types/property'

export function PropertySpecs({ property }: { property: Property }) {
  const bathroomsIsDecimal = !Number.isInteger(property.bathrooms)

  return (
    <section className="bg-navy py-24 text-warm md:py-32">
      <Container>
        <Reveal>
          <RevealItem as="p" className="eyebrow text-sand">
            Especificaciones
          </RevealItem>
        </Reveal>
        <div className="mt-12 grid gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          <Spec
            value={
              <NumberReveal value={property.constructionArea} className="tabular-nums" />
            }
            label="m² de construcción"
          />
          <Spec
            value={
              <NumberReveal value={property.bedrooms} padStart={2} className="tabular-nums" />
            }
            label="Recámaras"
          />
          <Spec
            value={
              bathroomsIsDecimal ? (
                <NumberReveal
                  value={property.bathrooms}
                  decimals={1}
                  padStart={2}
                  className="tabular-nums"
                />
              ) : (
                <NumberReveal value={property.bathrooms} padStart={2} className="tabular-nums" />
              )
            }
            label="Baños"
          />
          <Spec
            value={
              <NumberReveal value={property.parkingSpaces} padStart={2} className="tabular-nums" />
            }
            label="Cajones de estacionamiento"
          />
        </div>
      </Container>
    </section>
  )
}

function Spec({ value, label }: { value: React.ReactNode; label: string }) {
  return (
    <div className="border-t border-warm/15 pt-8">
      <p className="font-serif text-[clamp(3.5rem,8vw,6rem)] leading-none text-teal-light">{value}</p>
      <p className="mt-4 eyebrow text-warm/60">{label}</p>
    </div>
  )
}
