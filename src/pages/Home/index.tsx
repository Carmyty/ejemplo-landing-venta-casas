import { Hero } from '@/pages/Home/Hero'
import { Manifesto } from '@/pages/Home/Manifesto'
import { FeaturedProperty } from '@/pages/Home/FeaturedProperty'
import { PropertyCollection } from '@/pages/Home/PropertyCollection'
import { SpacesExperience } from '@/pages/Home/SpacesExperience'
import { Location } from '@/pages/Home/Location'
import { ClosingCTA } from '@/pages/Home/ClosingCTA'
import { useSeo } from '@/hooks/useSeo'
import { site } from '@/data/site'
import { getCollectionProperties, getSpotlightProperty } from '@/data/properties'

export function HomePage() {
  useSeo({
    title: 'Espacios para vivir mejor',
    description: site.description,
    path: '/',
  })

  const featured = getSpotlightProperty()
  const collection = getCollectionProperties()

  return (
    <>
      <Hero />
      <Manifesto />
      <FeaturedProperty property={featured} />
      <PropertyCollection properties={collection} />
      <SpacesExperience />
      <Location />
      <ClosingCTA />
    </>
  )
}
