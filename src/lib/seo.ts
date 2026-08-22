import { site } from '@/data/site'

interface SeoInput {
  title?: string
  description?: string
  image?: string
  path?: string
}

function upsertMeta(selector: string, attributes: Record<string, string>) {
  let element = document.head.querySelector(selector)
  if (!element) {
    element = document.createElement('meta')
    document.head.appendChild(element)
  }
  Object.entries(attributes).forEach(([key, value]) => {
    element?.setAttribute(key, value)
  })
}

export function applySeo({ title, description, image, path }: SeoInput) {
  const fullTitle = title
    ? `${title} · ${site.name}`
    : `${site.name} — ${site.tagline}`
  const desc = description ?? site.description
  const url = `${site.url}${path ?? '/'}`

  document.title = fullTitle

  upsertMeta('meta[name="description"]', {
    name: 'description',
    content: desc,
  })
  upsertMeta('meta[property="og:title"]', {
    property: 'og:title',
    content: fullTitle,
  })
  upsertMeta('meta[property="og:description"]', {
    property: 'og:description',
    content: desc,
  })
  upsertMeta('meta[property="og:url"]', {
    property: 'og:url',
    content: url,
  })
  upsertMeta('meta[property="og:type"]', {
    property: 'og:type',
    content: 'website',
  })

  if (image) {
    upsertMeta('meta[property="og:image"]', {
      property: 'og:image',
      content: image,
    })
  }
}
