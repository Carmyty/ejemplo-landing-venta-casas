import { ButtonLink } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { useSeo } from '@/hooks/useSeo'

export function NotFoundPage() {
  useSeo({
    title: 'Página no encontrada',
    description: 'La página que buscas no existe en Aurea Residencial.',
    path: '/404',
  })

  return (
    <div className="flex min-h-svh items-center bg-warm pt-24">
      <Container className="py-24">
        <p className="eyebrow text-bronze">404</p>
        <h1 className="mt-5 max-w-2xl font-serif text-5xl text-charcoal md:text-7xl">
          Esta página no forma parte de la colección.
        </h1>
        <p className="mt-6 max-w-md text-charcoal/70">
          El recinto que buscas no existe o fue movido. Vuelve al inicio o explora las residencias
          disponibles.
        </p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <ButtonLink to="/" variant="primary" size="lg">
            Volver al inicio
          </ButtonLink>
          <ButtonLink to="/propiedades" variant="secondary" size="lg">
            Ver propiedades
          </ButtonLink>
        </div>
      </Container>
    </div>
  )
}
