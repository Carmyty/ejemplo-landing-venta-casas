import { aurora } from '@/data/properties/aurora'
import { horizonte } from '@/data/properties/horizonte'
import { nebula } from '@/data/properties/nebula'
import type { Property } from '@/types/property'

export const properties: Property[] = [aurora, nebula, horizonte]

export const spotlightPropertyId = 'aurora' as const

export function getPropertyBySlug(slug: string): Property | undefined {
  return properties.find((property) => property.slug === slug)
}

export function getSpotlightProperty(): Property {
  const property = properties.find((item) => item.id === spotlightPropertyId)
  if (!property) {
    return properties[0]
  }
  return property
}

export function getCollectionProperties(): Property[] {
  return properties.filter((item) => item.id !== spotlightPropertyId)
}
