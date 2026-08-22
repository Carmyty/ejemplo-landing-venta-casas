import { Container } from '@/components/ui/Container'
import { ImageReveal } from '@/components/animations/ImageReveal'
import { Reveal, RevealItem } from '@/components/animations/Reveal'
import type { Property } from '@/types/property'

export function PropertyIntro({ property }: { property: Property }) {
  return (
    <section className="bg-warm py-24 md:py-32">
      <Container className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-6">
          <RevealItem as="p" className="eyebrow text-teal">
            {property.location.neighborhood}
          </RevealItem>
          <RevealItem
            as="h2"
            className="mt-5 font-serif text-[clamp(2.2rem,4.5vw,3.8rem)] leading-[1.05] text-navy"
          >
            {property.description}
          </RevealItem>
          <RevealItem as="p" className="mt-8 max-w-xl text-base leading-relaxed text-slate">
            {property.longDescription}
          </RevealItem>
          <RevealItem as="p" className="mt-8 text-sm tracking-[0.16em] uppercase text-navy">
            {property.price}
          </RevealItem>
        </Reveal>
        <div className="lg:col-span-6">
          <ImageReveal
            src={property.introImage.src}
            alt={property.introImage.alt}
            width={property.introImage.width}
            height={property.introImage.height}
            withParallax
            className="aspect-[4/5] w-full"
            sizes="(min-width: 1024px) 45vw, 100vw"
          />
        </div>
      </Container>
    </section>
  )
}
