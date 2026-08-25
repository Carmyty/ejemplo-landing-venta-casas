import { contactImage, site } from '@/data/site'
import { Container } from '@/components/ui/Container'
import { ImageReveal } from '@/components/animations/ImageReveal'
import { ContactForm } from '@/components/contact/ContactForm'
import { useSeo } from '@/hooks/useSeo'
import { getWhatsAppUrl } from '@/lib/whatsapp'

export function ContactPage() {
  useSeo({
    title: 'Contacto',
    description:
      'Agenda una visita o escribe al estudio Aurea para conocer las residencias de la colección.',
    path: '/contacto',
  })

  return (
    <div className="bg-warm pt-28 pb-24 md:pt-36 md:pb-32">
      <Container className="grid items-start gap-16 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <p className="eyebrow text-bronze">Contacto</p>
          <h1 className="mt-5 font-serif text-[clamp(3rem,7vw,5.5rem)] text-charcoal">
            Agenda una visita.
          </h1>
          <p className="mt-6 max-w-md text-base leading-relaxed text-charcoal/70">
            Completa el formulario o escribe por WhatsApp. Responderemos para coordinar un
            recorrido privado por la residencia de tu interés.
          </p>
          <ul className="mt-10 space-y-3 text-sm text-charcoal">
            <li>{site.city}</li>
            <li>
              <a href={`mailto:${site.email}`} className="hover:text-bronze">
                {site.email}
              </a>
            </li>
            <li>
              <a href={`tel:${site.phoneDisplay}`} className="hover:text-bronze">
                {site.phoneDisplay}
              </a>
            </li>
            <li>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noreferrer noopener"
                className="hover:text-bronze"
              >
                WhatsApp
              </a>
            </li>
          </ul>
          <div className="mt-14">
            <ContactForm />
          </div>
        </div>
        <div className="lg:col-span-5 lg:col-start-8">
          <ImageReveal
            src={contactImage.src}
            alt={contactImage.alt}
            width={contactImage.width}
            height={contactImage.height}
            className="aspect-[3/4] w-full"
            sizes="(min-width: 1024px) 40vw, 100vw"
          />
        </div>
      </Container>
    </div>
  )
}
