import { contactImage } from '@/data/site'
import { ButtonLink } from '@/components/ui/Button'
import { LazyImage } from '@/components/ui/LazyImage'
import { getWhatsAppUrl } from '@/lib/whatsapp'

export function ClosingCTA() {
  return (
    <section className="relative overflow-hidden min-h-[70vh]">
      <LazyImage
        src={contactImage.src}
        alt={contactImage.alt}
        width={contactImage.width}
        height={contactImage.height}
        className="absolute inset-0 h-full w-full"
        imgClassName="h-full w-full object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-navy/70" />
      <div className="relative z-10 flex min-h-[70vh] flex-col items-start justify-end px-5 py-20 md:px-8 lg:px-12 xl:px-16">
        <p className="eyebrow text-sand">Siguiente paso</p>
        <h2 className="mt-5 max-w-3xl font-serif text-[clamp(2.8rem,8vw,6.5rem)] text-warm">
          Descubre tu
          <span className="italic"> próximo hogar.</span>
        </h2>
        <p className="mt-6 max-w-md text-sm leading-relaxed text-warm/75 md:text-base">
          Agenda una visita o conversa con el estudio. Cada residencia se presenta con calma, sin
          prisa y con la atención que merece.
        </p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <ButtonLink to="/contacto" variant="light" size="lg" arrow>
            Agenda una visita
          </ButtonLink>
          <ButtonLink href={getWhatsAppUrl()} external variant="outline" size="lg">
            Contactar por WhatsApp
          </ButtonLink>
        </div>
      </div>
    </section>
  )
}
