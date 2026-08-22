import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { getFeaturedProperties } from '@/data/properties'
import { Container } from '@/components/ui/Container'
import { LazyImage } from '@/components/ui/LazyImage'
import { Reveal, RevealItem } from '@/components/animations/Reveal'
import { formatArea, formatBathrooms } from '@/lib/cn'
import type { Property } from '@/types/property'

export function FeaturedProperties() {
  const properties = getFeaturedProperties()

  return (
    <section className="bg-navy py-24 text-warm md:py-32">
      <Container>
        <Reveal className="mb-12 flex flex-col gap-4 md:mb-16 md:flex-row md:items-end md:justify-between">
          <RevealItem>
            <p className="eyebrow text-sand">Colección</p>
            <h2 className="mt-4 font-serif text-4xl md:text-6xl">Propiedades destacadas</h2>
          </RevealItem>
          <RevealItem as="p" className="max-w-sm text-sm leading-relaxed text-warm/65">
            Tres residencias de estudio. Cada una con una atmósfera propia, pensada para ser
            habitada —no catalogada.
          </RevealItem>
        </Reveal>
      </Container>

      <div className="flex flex-col">
        {properties.map((property) => (
          <FeaturedBlock key={property.id} property={property} />
        ))}
      </div>
    </section>
  )
}

function FeaturedBlock({ property }: { property: Property }) {
  return (
    <article className="group relative min-h-[78vh] overflow-hidden md:min-h-[88vh]">
      <LazyImage
        src={property.heroImage.src}
        alt={property.heroImage.alt}
        width={property.heroImage.width}
        height={property.heroImage.height}
        className="absolute inset-0 h-full w-full"
        imgClassName="h-full w-full object-cover transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-navy/45 transition-colors duration-700 group-hover:bg-navy/30" />

      <div className="relative z-10 flex min-h-[78vh] flex-col justify-end px-5 py-10 md:min-h-[88vh] md:px-8 md:py-14 lg:px-12 xl:px-16">
        <p className="eyebrow text-sand">
          Propiedad {property.index}
        </p>
        <h3 className="mt-4 font-serif text-4xl md:text-6xl lg:text-7xl">{property.name}</h3>

        <div className="mt-8 flex flex-col gap-8 border-t border-warm/20 pt-6 md:flex-row md:items-end md:justify-between">
          <dl className="grid grid-cols-3 gap-6 text-sm md:gap-12">
            <div>
              <dt className="eyebrow text-warm/55">Construcción</dt>
              <dd className="mt-2 text-lg text-teal-light">{formatArea(property.constructionArea)} m²</dd>
            </div>
            <div>
              <dt className="eyebrow text-warm/55">Recámaras</dt>
              <dd className="mt-2 text-lg text-teal-light">{property.bedrooms}</dd>
            </div>
            <div>
              <dt className="eyebrow text-warm/55">Baños</dt>
              <dd className="mt-2 text-lg text-teal-light">{formatBathrooms(property.bathrooms)}</dd>
            </div>
          </dl>

          <Link
            to={`/propiedades/${property.slug}`}
            className="inline-flex items-center gap-3 text-sm tracking-[0.18em] uppercase transition-transform duration-500 group-hover:translate-x-1"
          >
            Explorar residence
            <ArrowUpRight className="size-4 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={1.5} />
          </Link>
        </div>
      </div>
    </article>
  )
}
