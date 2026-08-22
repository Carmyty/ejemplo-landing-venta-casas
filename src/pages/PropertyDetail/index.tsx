import { useParams } from 'react-router-dom'
import { getPropertyBySlug } from '@/data/properties'
import { PropertyHero } from '@/components/property/PropertyHero'
import { PropertyIntro } from '@/components/property/PropertyIntro'
import { PropertySpecs } from '@/components/property/PropertySpecs'
import { PropertyGallery } from '@/components/property/PropertyGallery'
import { PropertyFeatures } from '@/components/property/PropertyFeatures'
import { PropertyCTA } from '@/components/property/PropertyCTA'
import { useSeo } from '@/hooks/useSeo'
import { NotFoundPage } from '@/pages/NotFound'

export function PropertyDetailPage() {
  const { slug } = useParams()
  const property = slug ? getPropertyBySlug(slug) : undefined

  if (!property) {
    return <NotFoundPage />
  }

  return <PropertyDetailContent property={property} />
}

function PropertyDetailContent({
  property,
}: {
  property: NonNullable<ReturnType<typeof getPropertyBySlug>>
}) {
  useSeo({
    title: property.seo.title,
    description: property.seo.description,
    image: property.heroImage.src,
    path: `/propiedades/${property.slug}`,
  })

  return (
    <>
      <PropertyHero property={property} />
      <PropertyIntro property={property} />
      <PropertySpecs property={property} />
      <PropertyGallery images={property.gallery} name={property.name} />
      <PropertyFeatures property={property} />
      <PropertyCTA property={property} />
    </>
  )
}
