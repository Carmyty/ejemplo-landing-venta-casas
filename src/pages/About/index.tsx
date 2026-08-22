import { aboutHeroImage } from '@/data/site'
import { Container } from '@/components/ui/Container'
import { ImageReveal } from '@/components/animations/ImageReveal'
import { Reveal, RevealItem } from '@/components/animations/Reveal'
import { ButtonLink } from '@/components/ui/Button'
import { useSeo } from '@/hooks/useSeo'

const principles = [
  {
    index: '01',
    title: 'Proporción',
    text: 'Cada recinto se mide contra el cuerpo y contra la luz. No hay metros de más, ni de menos.',
  },
  {
    index: '02',
    title: 'Materia',
    text: 'Piedra, madera y metal que envejecen con dignidad. Los acabados no disimulan: se revelan.',
  },
  {
    index: '03',
    title: 'Calma',
    text: 'La casa como un instrumento de quietud. Acústica, sombra y ritmo cotidiano en el centro del proyecto.',
  },
]

export function AboutPage() {
  useSeo({
    title: 'Nosotros',
    description:
      'Aurea Residencial es un estudio de arquitectura contemporánea dedicado a crear espacios para vivir mejor.',
    path: '/nosotros',
  })

  return (
    <div className="bg-warm">
      <section className="pt-28 pb-16 md:pt-36 md:pb-24">
        <Container>
          <Reveal>
            <RevealItem as="p" className="eyebrow text-teal">
              Estudio
            </RevealItem>
            <RevealItem as="h1" className="mt-5 max-w-4xl font-serif text-[clamp(3rem,8vw,7rem)]">
              Arquitectura para una vida más precisa.
            </RevealItem>
            <RevealItem as="p" className="mt-8 max-w-2xl text-lg leading-relaxed text-slate">
              Aurea no construye para el catálogo. Diseña residencias contemporáneas donde la
              espacialidad, la materia y el confort se sostienen mutuamente. Un estudio pequeño, un
              estándar alto.
            </RevealItem>
          </Reveal>
        </Container>
      </section>

      <Container className="pb-24">
        <ImageReveal
          src={aboutHeroImage.src}
          alt={aboutHeroImage.alt}
          width={aboutHeroImage.width}
          height={aboutHeroImage.height}
          className="aspect-[16/9] w-full"
          sizes="100vw"
          withParallax
        />
      </Container>

      <section className="bg-navy py-24 text-warm md:py-32">
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow text-sand">Oficio</p>
            <h2 className="mt-4 font-serif text-4xl md:text-5xl">Tres ideas que sostienen cada proyecto.</h2>
          </div>
          <ol className="lg:col-span-7">
            {principles.map((item) => (
              <li key={item.index} className="border-t border-warm/15 py-8 first:border-t-0 first:pt-0">
                <p className="eyebrow text-teal-light">{item.index}</p>
                <h3 className="mt-3 font-serif text-3xl">{item.title}</h3>
                <p className="mt-3 max-w-lg text-sm leading-relaxed text-warm/70">{item.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="py-24 md:py-32">
        <Container className="flex flex-col items-start gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow text-teal">Conversación</p>
            <h2 className="mt-4 max-w-xl font-serif text-4xl md:text-5xl">
              Si buscas una residencia, empecemos por una visita.
            </h2>
          </div>
          <ButtonLink to="/contacto" variant="primary" size="lg" arrow>
            Agenda una visita
          </ButtonLink>
        </Container>
      </section>
    </div>
  )
}
