import { Container } from '@/components/ui/Container'
import { LazyImage } from '@/components/ui/LazyImage'
import { PropertyMeta } from '@/components/property/PropertyMeta'
import { PropertyStatusMark } from '@/components/property/PropertyStatus'
import { TextLink } from '@/components/property/TextLink'
import { cn } from '@/lib/cn'
import type { Property } from '@/types/property'

export function PropertyCollection({ properties }: { properties: Property[] }) {
  return (
    <section data-section="collection" className="bg-warm py-24 md:py-32">
      <Container>
        <p className="eyebrow text-muted">Colección</p>
        <h2 className="mt-5 max-w-2xl font-serif text-[clamp(2.4rem,5vw,4.2rem)] text-charcoal">
          Residencias para habitar con precisión.
        </h2>
      </Container>

      <div className="mt-16 flex flex-col gap-20 md:mt-20 md:gap-28 lg:mx-auto lg:max-w-[1440px] lg:px-12 xl:px-16">
        {properties.map((property, index) => (
          <CollectionRow key={property.id} property={property} reverse={index % 2 === 1} />
        ))}
      </div>
    </section>
  )
}

function CollectionRow({
  property,
  reverse,
}: {
  property: Property
  reverse: boolean
}) {
  return (
    <article className="grid items-end gap-8 lg:grid-cols-12 lg:gap-12">
      <div
        data-property-media
        className={cn('lg:col-span-7', reverse && 'lg:col-start-6 lg:col-span-7')}
      >
        <LazyImage
          src={property.heroImage.src}
          alt={property.heroImage.alt}
          width={property.heroImage.width}
          height={property.heroImage.height}
          className={cn(
            'aspect-[4/5] w-full sm:aspect-[16/10]',
            reverse ? 'lg:aspect-[4/5]' : 'lg:aspect-[16/10]',
          )}
          imgClassName="h-full w-full object-cover"
          sizes="(min-width: 1024px) 58vw, 100vw"
        />
      </div>

      <div
        className={cn(
          'px-5 md:px-8 lg:col-span-4 lg:px-0',
            reverse
            ? 'lg:col-start-1 lg:row-start-1 lg:pr-4'
            : 'lg:col-start-9',
        )}
      >
        <PropertyStatusMark status={property.status} />
        <h3 className="mt-5 font-serif text-[clamp(2.2rem,4vw,3.4rem)] text-charcoal">
          {property.name.replace('Residence ', '')}
        </h3>
        <PropertyMeta property={property} className="mt-5" />
        <div className="mt-8">
          <TextLink to={`/propiedades/${property.slug}`}>Ver propiedad</TextLink>
        </div>
      </div>
    </article>
  )
}
