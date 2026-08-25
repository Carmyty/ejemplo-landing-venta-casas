import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { properties } from '@/data/properties'
import { Container } from '@/components/ui/Container'
import { LazyImage } from '@/components/ui/LazyImage'
import { Reveal, RevealItem } from '@/components/animations/Reveal'
import { formatArea } from '@/lib/cn'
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
          <RevealItem as="p" className="eyebrow text-bronze">
            Colección
          </RevealItem>
          <RevealItem as="h1" className="mt-5 max-w-3xl font-serif text-[clamp(3rem,8vw,6.5rem)] text-charcoal">
            Residencias para habitar con precisión.
          </RevealItem>
          <RevealItem as="p" className="mt-6 max-w-xl text-base text-charcoal/70">
            Cada propiedad se presenta como un objeto arquitectónico. No es un inventario: es una
            selección.
          </RevealItem>
        </Reveal>

        <div className="mt-16 flex flex-col gap-10">
          {properties.map((property) => (
            <article key={property.id} className="grid items-stretch gap-6 lg:grid-cols-12 lg:gap-10">
              <Link
                to={`/propiedades/${property.slug}`}
                className="group relative overflow-hidden lg:col-span-8"
              >
                <LazyImage
                  src={property.heroImage.src}
                  alt={property.heroImage.alt}
                  width={property.heroImage.width}
                  height={property.heroImage.height}
                  className="aspect-[16/10] w-full"
                  imgClassName="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  sizes="(min-width: 1024px) 66vw, 100vw"
                />
              </Link>
              <div className="flex flex-col justify-end lg:col-span-4 lg:py-4">
                <p className="eyebrow text-bronze">Propiedad {property.index}</p>
                <h2 className="mt-4 font-serif text-4xl text-charcoal md:text-5xl">{property.name}</h2>
                <p className="mt-4 text-sm leading-relaxed text-charcoal/70">{property.tagline}</p>
                <p className="mt-6 text-sm text-charcoal">
                  {formatArea(property.constructionArea)} m² · {property.bedrooms} recámaras ·{' '}
                  {property.location.neighborhood}
                </p>
                <Link
                  to={`/propiedades/${property.slug}`}
                  className="mt-8 inline-flex min-h-11 items-center gap-2 text-sm tracking-[0.18em] uppercase transition-colors hover:text-bronze"
                >
                  Explorar
                  <ArrowUpRight className="size-4" strokeWidth={1.5} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </div>
  )
}
