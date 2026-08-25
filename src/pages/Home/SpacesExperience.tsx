import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { brandSpaces } from '@/data/site'
import { Container } from '@/components/ui/Container'
import { LazyImage } from '@/components/ui/LazyImage'
import { editorialReveal } from '@/lib/animations'

export function SpacesExperience() {
  const headingRef = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      if (!headingRef.current) return
      const mm = editorialReveal(headingRef.current)
      return () => mm.revert()
    },
    { scope: headingRef },
  )

  return (
    <section className="bg-warm py-24 md:py-32">
      <div ref={headingRef}>
        <Container>
          <p data-reveal className="eyebrow text-bronze">
            Recorrido
          </p>
          <h2 data-reveal className="mt-4 max-w-2xl font-serif text-4xl text-charcoal md:text-6xl">
            Un recorrido por el espacio
          </h2>
        </Container>
      </div>

      <div className="mt-14 flex flex-col gap-16 md:mt-20 md:gap-24">
        {brandSpaces.map((space, index) => (
          <SpaceItem key={space.id} space={space} inverted={index % 2 === 1} />
        ))}
      </div>
    </section>
  )
}

function SpaceItem({
  space,
  inverted,
}: {
  space: (typeof brandSpaces)[number]
  inverted: boolean
}) {
  const ref = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      if (!ref.current) return
      const mm = editorialReveal(ref.current)
      return () => mm.revert()
    },
    { scope: ref },
  )

  return (
    <article ref={ref}>
      <Container className="grid items-center gap-8 lg:grid-cols-12 lg:gap-14">
        <div
          data-motion-image
          className={
            inverted ? 'overflow-hidden lg:col-span-6 lg:col-start-7' : 'overflow-hidden lg:col-span-7'
          }
        >
          <LazyImage
            src={space.image.src}
            alt={space.image.alt}
            width={space.image.width}
            height={space.image.height}
            className="aspect-[16/11] w-full md:aspect-[16/10]"
            sizes="(min-width: 1024px) 58vw, 100vw"
          />
        </div>
        <div
          data-reveal
          className={
            inverted
              ? 'lg:col-span-5 lg:col-start-1 lg:row-start-1'
              : 'lg:col-span-5'
          }
        >
          <p className="eyebrow text-bronze">{space.index}</p>
          <h3 className="mt-3 font-serif text-3xl text-charcoal md:text-5xl">{space.title}</h3>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-charcoal/70 md:text-base">
            {space.description}
          </p>
        </div>
      </Container>
    </article>
  )
}
