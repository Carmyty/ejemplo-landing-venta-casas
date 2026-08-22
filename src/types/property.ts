export type PropertyStatus = 'available' | 'reserved' | 'sold'

export type FeatureIcon =
  | 'parking'
  | 'kitchen'
  | 'suite'
  | 'closet'
  | 'garden'
  | 'finishes'
  | 'pool'
  | 'light'
  | 'terrace'
  | 'climate'

export interface MediaImage {
  src: string
  alt: string
  width: number
  height: number
}

export interface PropertyFeature {
  id: string
  label: string
  description: string
  icon: FeatureIcon
}

export interface PropertySpace {
  id: string
  index: string
  title: string
  description: string
  image: MediaImage
}

export interface PropertyLocation {
  city: string
  neighborhood: string
  region: string
}

export interface Property {
  id: string
  slug: string
  name: string
  tagline: string
  description: string
  longDescription: string
  price: string
  constructionArea: number
  bedrooms: number
  bathrooms: number
  parkingSpaces: number
  features: PropertyFeature[]
  heroImage: MediaImage
  introImage: MediaImage
  gallery: MediaImage[]
  location: PropertyLocation
  status: PropertyStatus
  index: string
  seo: {
    title: string
    description: string
  }
}
