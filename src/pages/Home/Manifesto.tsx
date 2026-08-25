import { manifestoImage } from '@/data/site'
import { Container } from '@/components/ui/Container'
import { ImageReveal } from '@/components/animations/ImageReveal'

const lines = [
  'No solo construimos casas.',
  'Creamos espacios para vivir.',
]

export function Manifesto() {
  return (
    <section data-section="intro" className="relative overflow-hidden bg-warm py-28 md:py-36 lg:py-44">
      <Container className="grid items-center gap-16 lg:grid-cols-12 lg:gap-20">
        <div className="lg:col-span-7">
          <p className="eyebrow text-muted">Manifiesto</p>
          <h2 className="mt-8 max-w-3xl font-serif text-[clamp(2.35rem,6vw,4.6rem)] leading-[0.96] text-charcoal">
            {lines.map((line) => (
              <span key={line} className="block pb-2" data-reveal>
                {line}
              </span>
            ))}
          </h2>
          <p className="mt-10 max-w-lg text-base leading-relaxed text-muted md:text-lg">
            Cada residencia se diseña como un objeto arquitectónico: proporción, materia y luz al
            servicio de una vida cotidiana más precisa. No acumulamos metros. Componemos espacios.
          </p>
        </div>

        <div className="lg:col-span-5">
          <ImageReveal
            src={manifestoImage.src}
            alt={manifestoImage.alt}
            width={manifestoImage.width}
            height={manifestoImage.height}
            className="aspect-[4/5] w-full"
            sizes="(min-width: 1024px) 40vw, 100vw"
          />
        </div>
      </Container>
    </section>
  )
}
