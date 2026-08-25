import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, useGSAP)

ScrollTrigger.config({
  ignoreMobileResize: true,
})

export { gsap, ScrollTrigger, useGSAP }

export const defaultEase = 'power3.out'

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export const desktopQuery = '(min-width: 1024px)'
export const motionOkQuery = '(prefers-reduced-motion: no-preference)'
