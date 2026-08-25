import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { getCollectionProperties } from '@/data/properties'
import { Container } from '@/components/ui/Container'
import { LazyImage } from '@/components/ui/LazyImage'
import { formatArea, formatBathrooms, propertyStatusLabel } from '@/lib/cn'
import type { Property } from '@/types/property'

export function PropertyCollection() {
  const properties = getCollectionProperties()

  return (
    <section className="bg-warm pb-24 md:pb-32">
      <Container>
        <p className="eyebrow text-bronze">Colección</p>
        <h2 className="mt-4 max-w-2xl font-serif text-4xl text-charcoal md:text-6xl">
          Propiedades destacadas
        </h2>
      </Container>

      <div className="mt-12 flex flex-col gap-16 md:mt-16 md:gap-24 lg:gap-28">
        {properties.map((property, index) => (
          <CollectionItem key={property.id} property={property} inverted={index % 2 === 1} />
        ))}
      </div>
    </section>
  )
}

function CollectionItem({
  property,
  inverted,
}: {
  property: Property
  inverted: boolean
}) {
  return (
    <article>
      <Container className="grid items-end gap-6 lg:grid-cols-12 lg:gap-12">
        <Link
          to={`/propiedades/${property.slug}`}
          className={
            inverted
              ? 'group lg:col-span-7 lg:col-start-6'
              : 'group lg:col-span-8'
          }
        >
          <LazyImage
            src={property.heroImage.src}
            alt={property.heroImage.alt}
            width={property.heroImage.width}
            height={property.heroImage.height}
            className={
              inverted
                ? 'aspect-[4/5] w-full md:aspect-[5/6] lg:aspect-[4/5]'
                : 'aspect-[16/11] w-full'
            }
            imgClassName="h-full w-full object-cover"
            sizes={inverted ? '(min-width: 1024px) 55vw, 100vw' : '(min-width: 1024px) 66vw, 100vw'}
          />
        </Link>

        <div
          className={
            inverted
              ? 'lg:col-span-4 lg:col-start-1 lg:row-start-1 lg:pb-6'
              : 'lg:col-span-4 lg:pb-2'
          }
        >
          <p className="eyebrow text-bronze">Propiedad {property.index}</p>
          <h3 className="mt-3 font-serif text-3xl text-charcoal md:text-5xl">{property.name}</h3>
          <p className="mt-3 text-sm leading-relaxed text-charcoal/70">
            {property.location.neighborhood}, {property.location.city}
          </p>

          <dl className="mt-6 flex flex-wrap gap-x-8 gap-y-3 text-sm text-charcoal">
            <div>
              <dt className="sr-only">Recámaras</dt>
              <dd>{property.bedrooms} recámaras</dd>
            </div>
            <div>
              <dt className="sr-only">Baños</dt>
              <dd>{formatBathrooms(property.bathrooms)} baños</dd>
            </div>
            <div>
              <dt className="sr-only">Construcción</dt>
              <dd>{formatArea(property.constructionArea)} m²</dd>
            </div>
          </dl>

          <p className="mt-4 text-sm text-charcoal">{property.price}</p>
          <p className="mt-2 eyebrow text-stone">{propertyStatusLabel[property.status]}</p>

          <Link
            to={`/propiedades/${property.slug}`}
            className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm tracking-[0.18em] uppercase transition-colors hover:text-bronze"
          >
            Ver propiedad
            <ArrowUpRight className="size-4" strokeWidth={1.5} aria-hidden />
          </Link>
        </div>
      </Container>
    </article>
  )
}
