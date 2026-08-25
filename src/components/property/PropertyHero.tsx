import { ButtonLink } from '@/components/ui/Button'
import { LazyImage } from '@/components/ui/LazyImage'
import { formatArea, formatBathrooms } from '@/lib/cn'
import { PropertyStatusMark } from '@/components/property/PropertyStatus'
import type { Property } from '@/types/property'

export function PropertyHero({ property }: { property: Property }) {
  return (
    <section className="relative min-h-[88svh] overflow-hidden bg-dark">
      <LazyImage
        src={property.heroImage.src}
        alt={property.heroImage.alt}
        width={property.heroImage.width}
        height={property.heroImage.height}
        priority
        className="absolute inset-0 h-full w-full"
        imgClassName="h-full w-full object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-x-0 bottom-0 h-[62%] bg-gradient-to-t from-dark/80 via-dark/25 to-transparent" />

      <div className="relative z-10 flex min-h-[88svh] flex-col justify-end px-5 pb-16 pt-32 md:px-8 lg:px-12 xl:px-16">
        <PropertyStatusMark status={property.status} onDark />
        <p className="mt-4 eyebrow text-stone">Propiedad {property.index}</p>
        <h1 className="mt-4 font-serif text-[clamp(3rem,8vw,7rem)] text-warm">{property.name}</h1>
        <p className="mt-4 max-w-xl text-base text-warm/80 md:text-lg">{property.tagline}</p>

        <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-warm/20 pt-8 sm:grid-cols-4">
          <Spec label="Construcción" value={`${formatArea(property.constructionArea)} m²`} />
          <Spec label="Recámaras" value={String(property.bedrooms)} />
          <Spec label="Baños" value={formatBathrooms(property.bathrooms)} />
          <Spec label="Estacionamiento" value={String(property.parkingSpaces)} />
        </dl>

        <div className="mt-10">
          <ButtonLink to={`/contacto?propiedad=${property.slug}`} variant="light" size="lg" arrow>
            Agendar visita
          </ButtonLink>
        </div>
      </div>
    </section>
  )
}

function Spec({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="eyebrow text-warm/55">{label}</dt>
      <dd className="mt-2 text-xl text-warm md:text-2xl">{value}</dd>
    </div>
  )
}
