import {
  Car,
  CookingPot,
  BedDouble,
  Shirt,
  Trees,
  Sparkles,
  Droplets,
  SunMedium,
  PanelsTopLeft,
  Wind,
} from 'lucide-react'
import { Container } from '@/components/ui/Container'
import { Reveal, RevealItem } from '@/components/animations/Reveal'
import type { FeatureIcon, Property } from '@/types/property'

const icons: Record<FeatureIcon, typeof Car> = {
  parking: Car,
  kitchen: CookingPot,
  suite: BedDouble,
  closet: Shirt,
  garden: Trees,
  finishes: Sparkles,
  pool: Droplets,
  light: SunMedium,
  terrace: PanelsTopLeft,
  climate: Wind,
}

export function PropertyFeatures({ property }: { property: Property }) {
  return (
    <section className="bg-warm py-24 md:py-32">
      <Container>
        <Reveal>
          <RevealItem as="p" className="eyebrow text-bronze">
            Cualidades
          </RevealItem>
          <RevealItem as="h2" className="mt-4 max-w-xl font-serif text-4xl text-charcoal md:text-6xl">
            Lo que define la residencia
          </RevealItem>
        </Reveal>

        <ul className="mt-16 grid gap-px bg-charcoal/10 sm:grid-cols-2 lg:grid-cols-3">
          {property.features.map((feature) => {
            const Icon = icons[feature.icon]
            return (
              <li key={feature.id} className="bg-warm p-8 md:p-10">
                <Icon className="size-5 text-bronze" strokeWidth={1.4} aria-hidden />
                <h3 className="mt-6 font-serif text-2xl text-charcoal">{feature.label}</h3>
                <p className="mt-3 text-sm leading-relaxed text-charcoal/70">{feature.description}</p>
              </li>
            )
          })}
        </ul>
      </Container>
    </section>
  )
}
