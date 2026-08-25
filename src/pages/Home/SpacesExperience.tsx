import { brandSpaces } from '@/data/site'
import { Container } from '@/components/ui/Container'
import { LazyImage } from '@/components/ui/LazyImage'
import { cn } from '@/lib/cn'

export function SpacesExperience() {
  return (
    <section data-section="architecture" className="bg-warm pb-8 md:pb-12">
      <Container>
        <p className="eyebrow text-muted">Arquitectura</p>
        <h2 className="mt-5 max-w-2xl font-serif text-[clamp(2.4rem,5vw,4.4rem)] text-charcoal">
          Un recorrido por el espacio
        </h2>
      </Container>

      <div className="mt-16 flex flex-col gap-16 md:mt-20 md:gap-24 lg:mx-auto lg:max-w-[1440px] lg:gap-28 lg:px-12 xl:px-16">
        {brandSpaces.map((space, index) => (
          <article
            key={space.id}
            data-reveal
            className="grid items-center gap-8 lg:grid-cols-12 lg:gap-16"
          >
            <div
              className={cn(
                'lg:col-span-7',
                index % 2 === 1 && 'lg:col-start-6',
              )}
            >
              <LazyImage
                src={space.image.src}
                alt={space.image.alt}
                width={space.image.width}
                height={space.image.height}
                className="aspect-[4/5] w-full sm:aspect-[16/10]"
                imgClassName="h-full w-full object-cover"
                sizes="(min-width: 1024px) 58vw, 100vw"
              />
            </div>
            <div
              className={cn(
                'px-5 md:px-8 lg:col-span-4 lg:px-0',
                index % 2 === 1
                  ? 'lg:col-start-1 lg:row-start-1 lg:pr-4'
                  : 'lg:col-start-9',
              )}
            >
              <p className="eyebrow text-muted">{space.index}</p>
              <h3 className="mt-4 font-serif text-[clamp(2.1rem,4vw,3.2rem)] text-charcoal">
                {space.title}
              </h3>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-muted md:text-base">
                {space.description}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
