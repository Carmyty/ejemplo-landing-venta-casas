import { ButtonLink } from '@/components/ui/Button'
import { getWhatsAppUrl } from '@/lib/whatsapp'

export function ClosingCTA() {
  return (
    <section
      id="cierre"
      className="bg-dark text-warm"
    >
      <div className="flex min-h-[70vh] flex-col items-start justify-end px-5 py-20 pb-[max(5rem,calc(2.5rem+env(safe-area-inset-bottom)))] md:px-8 md:py-24 lg:px-12 xl:px-16">
        <p className="eyebrow text-stone">Siguiente paso</p>
        <h2 className="mt-5 max-w-3xl font-serif text-[clamp(2.6rem,7.5vw,6.2rem)] text-warm">
          Descubre tu
          <span className="italic"> próximo hogar.</span>
        </h2>
        <p className="mt-6 max-w-md text-sm leading-relaxed text-warm/75 md:text-base">
          Agenda una visita o conversa con el estudio. Cada residencia se presenta con calma, sin
          prisa y con la atención que merece.
        </p>
        <div className="mt-10 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <ButtonLink to="/contacto" variant="light" size="lg" arrow className="w-full sm:w-auto">
            Agendar visita
          </ButtonLink>
          <ButtonLink href={getWhatsAppUrl()} external variant="outline" size="lg" className="w-full sm:w-auto">
            WhatsApp
          </ButtonLink>
        </div>
      </div>
    </section>
  )
}
