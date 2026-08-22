import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { brandSpaces } from '@/data/site'
import { LazyImage } from '@/components/ui/LazyImage'
import { gsap, prefersReducedMotion } from '@/lib/gsap'
import { useIsDesktop } from '@/hooks/useMediaQuery'

export function SpacesExperience() {
  const sectionRef = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const isDesktop = useIsDesktop()

  useGSAP(
    () => {
      if (!sectionRef.current || !trackRef.current) return
      if (!isDesktop || prefersReducedMotion()) return

      const track = trackRef.current
      const distance = track.scrollWidth - window.innerWidth

      gsap.to(track, {
        x: () => -distance,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: () => `+=${distance}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      })
    },
    { scope: sectionRef, dependencies: [isDesktop] },
  )

  return (
    <section ref={sectionRef} className="overflow-hidden bg-navy-mid text-warm">
      <div className="px-5 pt-20 md:px-8 lg:px-12 xl:px-16">
        <p className="eyebrow text-sand">Recorrido</p>
        <h2 className="mt-4 max-w-2xl font-serif text-4xl md:text-6xl">Un recorrido por el espacio</h2>
      </div>

      <div
        ref={trackRef}
        className="no-scrollbar flex w-full gap-4 overflow-x-auto px-5 py-12 snap-x snap-mandatory md:px-8 lg:overflow-visible lg:px-12 lg:py-16 xl:px-16"
      >
        {brandSpaces.map((space) => (
          <article
            key={space.id}
            className="min-w-[85vw] snap-center md:min-w-[70vw] lg:min-w-[72vw] xl:min-w-[64vw]"
          >
            <div className="relative aspect-[16/11] overflow-hidden md:aspect-[16/9]">
              <LazyImage
                src={space.image.src}
                alt={space.image.alt}
                width={space.image.width}
                height={space.image.height}
                className="h-full w-full"
                imgClassName="h-full w-full object-cover"
                sizes="(min-width: 1024px) 70vw, 85vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/70 via-transparent to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-6 p-6 md:p-10">
                <div>
                  <p className="eyebrow text-teal-light">{space.index}</p>
                  <h3 className="mt-3 font-serif text-3xl md:text-5xl">{space.title}</h3>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-warm/80 md:text-base">
                    {space.description}
                  </p>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
