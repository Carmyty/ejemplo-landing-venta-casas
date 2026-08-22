import { Hero } from '@/pages/Home/Hero'
import { Manifesto } from '@/pages/Home/Manifesto'
import { FeaturedProperties } from '@/pages/Home/FeaturedProperties'
import { SpacesExperience } from '@/pages/Home/SpacesExperience'
import { ClosingCTA } from '@/pages/Home/ClosingCTA'
import { useSeo } from '@/hooks/useSeo'
import { site } from '@/data/site'

export function HomePage() {
  useSeo({
    title: 'Espacios para vivir mejor',
    description: site.description,
    path: '/',
  })

  return (
    <>
      <Hero />
      <Manifesto />
      <FeaturedProperties />
      <SpacesExperience />
      <ClosingCTA />
    </>
  )
}
