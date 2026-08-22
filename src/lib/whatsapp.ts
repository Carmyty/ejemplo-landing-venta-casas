import { site } from '@/data/site'

export function getWhatsAppUrl(message?: string): string {
  const text = encodeURIComponent(message ?? site.whatsapp.defaultMessage)
  return `https://wa.me/${site.whatsapp.phone}?text=${text}`
}

export function getPropertyWhatsAppMessage(propertyName: string): string {
  return `Hola, me interesa recibir información sobre ${propertyName}.`
}
