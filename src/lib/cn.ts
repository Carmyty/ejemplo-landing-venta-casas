import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function imageSrc(url: string, width: number): string {
  try {
    const parsed = new URL(url)
    parsed.searchParams.set('w', String(width))
    parsed.searchParams.set('auto', 'format')
    parsed.searchParams.set('fit', 'crop')
    parsed.searchParams.set('q', '80')
    return parsed.toString()
  } catch {
    return url
  }
}

export function imageSrcSet(url: string, widths: number[] = [640, 960, 1280, 1600, 1920, 2400]) {
  return widths.map((width) => `${imageSrc(url, width)} ${width}w`).join(', ')
}

export function formatBathrooms(value: number): string {
  return Number.isInteger(value) ? String(value) : value.toFixed(1)
}

export function formatArea(value: number): string {
  return new Intl.NumberFormat('es-MX').format(value)
}

export function formatRooms(value: number): string {
  return `${value} ${value === 1 ? 'recámara' : 'recámaras'}`
}

export function formatBathLabel(value: number): string {
  const label = value === 1 ? 'baño' : 'baños'
  return `${formatBathrooms(value)} ${label}`
}

export function formatAreaLabel(value: number): string {
  return `${formatArea(value)} m²`
}
