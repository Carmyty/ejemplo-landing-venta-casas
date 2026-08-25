import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { getFeaturedProperty } from '@/data/properties'
import { Container } from '@/components/ui/Container'
import { ButtonLink } from '@/components/ui/Button'
import { LazyImage } from '@/components/ui/LazyImage'
import { formatArea, formatBathrooms, propertyStatusLabel } from '@/lib/cn'
import { editorialReveal } from '@/lib/animations'

export function FeaturedProperty() {
  const property = getFeaturedProperty()
  const ref = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      if (!ref.current) return
      const mm = editorialReveal(ref.current, { parallax: true })
      return () => mm.revert()
    },
    { scope: ref },
  )

  return (
    <section ref={ref} className="bg-warm pb-20 md:pb-28">
      <Container className="grid items-start gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="overflow-hidden lg:col-span-7" data-motion-image>
          <LazyImage
            src={property.heroImage.src}
            alt={property.heroImage.alt}
            width={property.heroImage.width}
            height={property.heroImage.height}
            className="aspect-[4/5] w-full md:aspect-[5/6] lg:aspect-[4/5]"
            imgClassName="h-full w-full object-cover lg:h-[118%] lg:max-w-none"
            sizes="(min-width: 1024px) 58vw, 100vw"
          />
        </div>

        <div className="flex flex-col justify-center lg:col-span-5 lg:min-h-full lg:py-8">
          <div data-reveal>
            <p className="eyebrow text-bronze">Propiedad {property.index}</p>
            <h2 className="mt-4 font-serif text-[clamp(2.6rem,5vw,4.4rem)] text-charcoal">
              {property.name}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-charcoal/70 md:text-base">
              {property.tagline}
            </p>
            <p className="mt-3 text-sm text-charcoal/70">
              {property.location.neighborhood}, {property.location.city}
            </p>
          </div>

          <div data-reveal>
            <dl className="mt-10 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-charcoal/10 pt-8">
              <Spec label="Recámaras" value={String(property.bedrooms)} />
              <Spec label="Baños" value={formatBathrooms(property.bathrooms)} />
              <Spec label="Construcción" value={`${formatArea(property.constructionArea)} m²`} />
              <Spec label="Precio" value={property.price} />
            </dl>
            <p className="mt-8 eyebrow text-charcoal">{propertyStatusLabel[property.status]}</p>
          </div>

          <div data-reveal className="mt-8">
            <ButtonLink
              to={`/propiedades/${property.slug}`}
              variant="primary"
              size="lg"
              arrow
              className="w-full sm:w-auto"
            >
              Ver propiedad
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  )
}

function Spec({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="eyebrow text-stone">{label}</dt>
      <dd className="mt-2 font-serif text-2xl text-charcoal md:text-3xl">{value}</dd>
    </div>
  )
}
