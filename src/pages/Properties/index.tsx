import { properties } from '@/data/properties'
import { Container } from '@/components/ui/Container'
import { LazyImage } from '@/components/ui/LazyImage'
import { Reveal, RevealItem } from '@/components/animations/Reveal'
import { PropertyMeta } from '@/components/property/PropertyMeta'
import { PropertyStatusMark } from '@/components/property/PropertyStatus'
import { TextLink } from '@/components/property/TextLink'
import { useSeo } from '@/hooks/useSeo'

export function PropertiesPage() {
  useSeo({
    title: 'Propiedades',
    description:
      'Colección de residencias contemporáneas Aurea. Tres atmósferas, un mismo rigor arquitectónico.',
    path: '/propiedades',
  })

  return (
    <div className="bg-warm pt-28 pb-24 md:pt-36 md:pb-32">
      <Container>
        <Reveal>
          <RevealItem as="p" className="eyebrow text-muted">
            Colección
          </RevealItem>
          <RevealItem as="h1" className="mt-5 max-w-3xl font-serif text-[clamp(3rem,8vw,6.5rem)]">
            Residencias para habitar con precisión.
          </RevealItem>
          <RevealItem as="p" className="mt-6 max-w-xl text-base text-muted">
            Cada propiedad se presenta como un objeto arquitectónico. No es un inventario: es una
            selección.
          </RevealItem>
        </Reveal>

        <div className="mt-16 flex flex-col gap-16 md:gap-20">
          {properties.map((property) => (
            <article key={property.id} className="grid items-end gap-6 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-8">
                <LazyImage
                  src={property.heroImage.src}
                  alt={property.heroImage.alt}
                  width={property.heroImage.width}
                  height={property.heroImage.height}
                  className="aspect-[4/5] w-full sm:aspect-[16/10]"
                  imgClassName="h-full w-full object-cover"
                  sizes="(min-width: 1024px) 66vw, 100vw"
                />
              </div>
              <div className="flex flex-col justify-end lg:col-span-4 lg:py-4">
                <PropertyStatusMark status={property.status} />
                <h2 className="mt-4 font-serif text-4xl md:text-5xl">{property.name}</h2>
                <p className="mt-4 text-sm leading-relaxed text-muted">{property.tagline}</p>
                <PropertyMeta property={property} className="mt-6" />
                <div className="mt-8">
                  <TextLink to={`/propiedades/${property.slug}`}>Ver propiedad</TextLink>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </div>
  )
}
