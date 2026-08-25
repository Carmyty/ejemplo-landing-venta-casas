import { ButtonLink } from '@/components/ui/Button'
import { getPropertyWhatsAppMessage, getWhatsAppUrl } from '@/lib/whatsapp'
import type { Property } from '@/types/property'

export function PropertyCTA({ property }: { property: Property }) {
  return (
    <section id="cierre" className="bg-dark text-warm">
      <div className="flex min-h-[70vh] flex-col justify-end px-5 py-20 pb-[max(5rem,calc(2.5rem+env(safe-area-inset-bottom)))] md:px-8 md:py-24 lg:px-12 xl:px-16">
        <p className="eyebrow text-stone">{property.name}</p>
        <h2 className="mt-5 max-w-3xl font-serif text-[clamp(2.6rem,7vw,6rem)] text-warm">
          Descubre tu
          <span className="italic"> próximo hogar.</span>
        </h2>
        <p className="mt-5 max-w-md text-sm text-warm/75">
          Solicita una visita o escribe por WhatsApp para recibir información detallada de esta
          residencia.
        </p>
        <div className="mt-10 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <ButtonLink
            to={`/contacto?propiedad=${property.slug}`}
            variant="light"
            size="lg"
            arrow
            className="w-full sm:w-auto"
          >
            Agendar visita
          </ButtonLink>
          <ButtonLink
            href={getWhatsAppUrl(getPropertyWhatsAppMessage(property.name))}
            external
            variant="outline"
            size="lg"
            className="w-full sm:w-auto"
          >
            WhatsApp
          </ButtonLink>
        </div>
      </div>
    </section>
  )
}
