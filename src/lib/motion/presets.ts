export const motionBreakpoint = '(min-width: 1024px)' as const

export const motionPresets = {
  duration: {
    reveal: 0.9,
    hero: 1.2,
    nav: 0.5,
  },
  ease: 'power3.out',
  revealStart: 'top 82%',
  desktopQuery: motionBreakpoint,
} as const

export const motionSelectors = {
  section: '[data-section]',
  reveal: '[data-reveal]',
  heroMedia: '[data-hero-media]',
  heroCopy: '[data-hero-copy]',
  heroCta: '[data-hero-cta]',
  propertyMedia: '[data-property-media]',
} as const
