import { homeHeroImage, site } from '@/data/site'
import { ButtonLink } from '@/components/ui/Button'
import { LazyImage } from '@/components/ui/LazyImage'
import { Link } from 'react-router-dom'

export function Hero() {
  return (
    <section
      data-section="hero"
      className="relative h-svh min-h-[34rem] overflow-hidden bg-dark sm:min-h-[38rem]"
    >
      <div data-hero-media className="absolute inset-0">
        <LazyImage
          src={homeHeroImage.src}
          alt={homeHeroImage.alt}
          width={homeHeroImage.width}
          height={homeHeroImage.height}
          priority
          className="h-full w-full"
          imgClassName="h-full w-full object-cover"
          sizes="100vw"
        />
      </div>
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[58%] bg-gradient-to-t from-dark/75 via-dark/25 to-transparent"
        aria-hidden
      />

      <div
        data-hero-copy
        className="relative z-10 flex h-full flex-col justify-end px-5 pb-10 pt-24 sm:pb-14 md:px-8 md:pb-16 lg:px-12 xl:px-16"
      >
        <p className="eyebrow text-stone">{site.legalName}</p>
        <p className="mt-4 font-serif text-[clamp(3rem,11vw,6.5rem)] leading-[0.86] tracking-[0.08em] text-warm">
          {site.name.toUpperCase()}
        </p>
        <h1 className="mt-5 max-w-3xl font-serif text-[clamp(1.85rem,5.4vw,3.35rem)] leading-[1.02] text-warm">
          Espacios para vivir mejor
        </h1>
        <p className="mt-4 hidden max-w-md text-sm leading-relaxed text-warm/80 sm:block md:text-base">
          Descubre una nueva forma de habitar la arquitectura, el confort y la vida contemporánea.
        </p>

        <div data-hero-cta className="mt-8 flex w-full max-w-md flex-col gap-4 sm:max-w-none sm:flex-row sm:items-center">
          <ButtonLink to="/propiedades" variant="light" size="lg" arrow className="w-full sm:w-auto">
            Ver propiedades
          </ButtonLink>
          <Link
            to="/contacto"
            className="inline-flex min-h-11 items-center text-sm font-medium tracking-[0.14em] text-warm/80 uppercase mouse-hover:text-warm"
          >
            Agendar visita
          </Link>
        </div>
      </div>
    </section>
  )
}
