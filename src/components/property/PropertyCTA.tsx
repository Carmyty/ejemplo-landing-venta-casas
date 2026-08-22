import { ButtonLink } from '@/components/ui/Button'
import { LazyImage } from '@/components/ui/LazyImage'
import { getPropertyWhatsAppMessage, getWhatsAppUrl } from '@/lib/whatsapp'
import type { Property } from '@/types/property'

export function PropertyCTA({ property }: { property: Property }) {
  return (
    <section className="relative min-h-[70vh] overflow-hidden">
      <LazyImage
        src={property.heroImage.src}
        alt={property.heroImage.alt}
        width={property.heroImage.width}
        height={property.heroImage.height}
        className="absolute inset-0 h-full w-full"
        imgClassName="h-full w-full object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-navy/75" />
      <div className="relative z-10 flex min-h-[70vh] flex-col justify-end px-5 py-20 md:px-8 lg:px-12 xl:px-16">
        <p className="eyebrow text-sand">{property.name}</p>
        <h2 className="mt-5 max-w-3xl font-serif text-[clamp(2.8rem,7vw,6rem)] text-warm">
          Descubre tu
          <span className="italic"> próximo hogar.</span>
        </h2>
        <p className="mt-5 max-w-md text-sm text-warm/75">
          Solicita una visita o escribe por WhatsApp para recibir información detallada de esta
          residencia.
        </p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <ButtonLink
            to={`/contacto?propiedad=${property.slug}`}
            variant="light"
            size="lg"
            arrow
          >
            Agenda una visita
          </ButtonLink>
          <ButtonLink
            href={getWhatsAppUrl(getPropertyWhatsAppMessage(property.name))}
            external
            variant="outline"
            size="lg"
          >
            Contactar por WhatsApp
          </ButtonLink>
        </div>
      </div>
    </section>
  )
}
