import type Lenis from 'lenis'

let lenis: Lenis | null = null

export function registerLenis(instance: Lenis | null) {
  lenis = instance
}

export function pauseLenis() {
  lenis?.stop()
}

export function resumeLenis() {
  lenis?.start()
}
