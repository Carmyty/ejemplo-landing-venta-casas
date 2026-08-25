import { aurora } from '@/data/properties/aurora'
import { horizonte } from '@/data/properties/horizonte'
import { nebula } from '@/data/properties/nebula'
import type { Property } from '@/types/property'

export const properties: Property[] = [aurora, nebula, horizonte]

export function getPropertyBySlug(slug: string): Property | undefined {
  return properties.find((property) => property.slug === slug)
}

export function getFeaturedProperties(): Property[] {
  return properties
}

export function getFeaturedProperty(): Property {
  const featured = properties[0]
  if (!featured) {
    throw new Error('No hay propiedades en la colección')
  }
  return featured
}

export function getCollectionProperties(): Property[] {
  return properties.slice(1)
}
