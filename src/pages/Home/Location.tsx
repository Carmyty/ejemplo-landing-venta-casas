import { Link } from 'react-router-dom'
import { site } from '@/data/site'
import { properties } from '@/data/properties'
import { Container } from '@/components/ui/Container'

export function Location() {
  const city = site.city
  const neighborhoods = properties.map((property) => ({
    id: property.id,
    name: property.name,
    slug: property.slug,
    neighborhood: property.location.neighborhood,
    city: property.location.city,
  }))

  return (
    <section data-section="location" className="bg-warm py-24 md:py-32">
      <Container className="grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <p className="eyebrow text-muted">Ubicación</p>
          <h2 className="mt-5 font-serif text-[clamp(2.6rem,6vw,5rem)] text-charcoal">
            {city}
          </h2>
          <p className="mt-6 max-w-md text-base leading-relaxed text-muted">
            {site.tagline}. Las residencias de la colección se presentan en barrios de{' '}
            {city}.
          </p>
        </div>

        <ul className="lg:col-span-6 lg:col-start-7">
          {neighborhoods.map((item) => (
            <li key={item.id} className="border-t border-charcoal/10 py-6 first:border-t first:pt-6 last:border-b last:pb-6">
              <Link
                to={`/propiedades/${item.slug}`}
                className="group flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between"
              >
                <span className="font-serif text-3xl text-charcoal md:text-4xl">
                  {item.neighborhood}
                </span>
                <span className="text-sm tracking-[0.12em] text-muted uppercase transition-colors mouse-hover:text-charcoal">
                  {item.name.replace('Residence ', '')}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
