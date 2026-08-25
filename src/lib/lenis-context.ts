import { createContext, useContext, type MutableRefObject } from 'react'
import type Lenis from 'lenis'

export const LenisContext = createContext<MutableRefObject<Lenis | null> | null>(null)

export function useLenisRef() {
  return useContext(LenisContext)
}
