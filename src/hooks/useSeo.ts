import { useEffect } from 'react'
import { applySeo } from '@/lib/seo'

interface UseSeoOptions {
  title?: string
  description?: string
  image?: string
  path?: string
}

export function useSeo(options: UseSeoOptions) {
  useEffect(() => {
    applySeo(options)
  }, [options.title, options.description, options.image, options.path])
}
