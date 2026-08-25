import { site } from '@/data/site'
import { Container } from '@/components/ui/Container'
import { LazyImage } from '@/components/ui/LazyImage'
import { PropertyMeta } from '@/components/property/PropertyMeta'
import { PropertyStatusMark } from '@/components/property/PropertyStatus'
import { TextLink } from '@/components/property/TextLink'
import type { Property } from '@/types/property'

export function FeaturedProperty({ property }: { property: Property }) {
  return (
    <section data-section="featured" className="bg-warm pb-8 md:pb-10">
      <Container>
        <p className="eyebrow text-muted">{site.legalName}</p>
        <h2 className="mt-5 font-serif text-[clamp(2.8rem,7vw,6rem)] text-charcoal">
          {property.name.replace('Residence ', '')}
        </h2>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-muted md:text-lg">
          {property.tagline}
        </p>
      </Container>

      <div className="mt-10 md:mt-14 lg:mx-auto lg:max-w-[1440px] lg:px-12 xl:px-16">
        <div className="grid items-end gap-10 lg:grid-cols-12 lg:gap-14">
          <div data-property-media className="lg:col-span-8">
            <LazyImage
              src={property.heroImage.src}
              alt={property.heroImage.alt}
              width={property.heroImage.width}
              height={property.heroImage.height}
              className="aspect-[4/5] w-full sm:aspect-[16/10] lg:aspect-[4/3]"
              imgClassName="h-full w-full object-cover"
              sizes="(min-width: 1024px) 70vw, 100vw"
            />
          </div>

          <div className="px-5 md:px-8 lg:col-span-4 lg:px-0">
            <PropertyStatusMark status={property.status} />
            <PropertyMeta property={property} className="mt-6" />
            <div className="mt-10">
              <TextLink to={`/propiedades/${property.slug}`}>Ver propiedad</TextLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
