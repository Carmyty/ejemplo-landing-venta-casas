import { contactImage } from '@/data/site'
import { ButtonLink } from '@/components/ui/Button'
import { LazyImage } from '@/components/ui/LazyImage'
import { getWhatsAppUrl } from '@/lib/whatsapp'

export function ClosingCTA() {
  return (
    <section data-section="cta" className="relative min-h-[70vh] overflow-hidden bg-dark">
      <LazyImage
        src={contactImage.src}
        alt={contactImage.alt}
        width={contactImage.width}
        height={contactImage.height}
        className="absolute inset-0 h-full w-full"
        imgClassName="h-full w-full object-cover"
        sizes="100vw"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-dark/80 via-dark/35 to-dark/10"
        aria-hidden
      />
      <div className="relative z-10 flex min-h-[70vh] flex-col items-start justify-end px-5 pb-28 pt-20 md:px-8 md:pb-20 lg:px-12 xl:px-16">
        <p className="eyebrow text-stone">Siguiente paso</p>
        <h2 className="mt-5 max-w-3xl font-serif text-[clamp(2.6rem,7vw,5.8rem)] text-warm">
          Agenda una visita privada.
        </h2>
        <p className="mt-6 max-w-md text-sm leading-relaxed text-warm/75 md:text-base">
          Cada residencia se presenta con calma. Coordinamos un recorrido para conocer el espacio
          en persona.
        </p>
        <div className="mt-10 flex w-full max-w-md flex-col gap-3 sm:max-w-none sm:flex-row">
          <ButtonLink to="/contacto" variant="light" size="lg" arrow className="w-full sm:w-auto">
            Agendar visita
          </ButtonLink>
          <ButtonLink href={getWhatsAppUrl()} external variant="outline" size="lg" className="w-full sm:w-auto">
            Contactar
          </ButtonLink>
        </div>
      </div>
    </section>
  )
}
