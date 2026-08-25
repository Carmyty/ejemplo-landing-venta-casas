import { Link } from 'react-router-dom'
import { navLinks, site } from '@/data/site'
import { getWhatsAppUrl } from '@/lib/whatsapp'
import { Container } from '@/components/ui/Container'

export function Footer() {
  return (
    <footer className="bg-dark text-warm">
      <Container className="grid gap-12 py-16 md:grid-cols-12 md:gap-8 md:py-24">
        <div className="md:col-span-5">
          <p className="font-serif text-5xl tracking-[0.12em] md:text-6xl">{site.name.toUpperCase()}</p>
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-warm/70">
            Arquitectura residencial contemporánea. Espacios diseñados para habitar con calma, luz y
            precisión.
          </p>
        </div>

        <div className="md:col-span-3">
          <p className="eyebrow text-stone">Navegar</p>
          <ul className="mt-5 flex flex-col gap-3 text-sm">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link to={link.href} className="inline-flex min-h-11 items-center text-warm/80 transition-colors hover:text-warm">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-4">
          <p className="eyebrow text-stone">Estudio</p>
          <ul className="mt-5 flex flex-col gap-3 text-sm text-warm/80">
            <li className="flex min-h-11 items-center">{site.city}</li>
            <li>
              <a href={`mailto:${site.email}`} className="inline-flex min-h-11 items-center transition-colors hover:text-warm">
                {site.email}
              </a>
            </li>
            <li>
              <a href={`tel:${site.phoneDisplay}`} className="inline-flex min-h-11 items-center transition-colors hover:text-warm">
                {site.phoneDisplay}
              </a>
            </li>
            <li>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex min-h-11 items-center transition-colors hover:text-warm"
              >
                WhatsApp
              </a>
            </li>
          </ul>
        </div>
      </Container>

      <div className="border-t border-warm/10">
        <Container className="flex flex-col gap-3 py-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] text-xs tracking-wide text-warm/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {site.legalName}. Demo de presentación.</p>
          <p>Arquitectura. Espacio. Confort. Experiencia.</p>
        </Container>
      </div>
    </footer>
  )
}
