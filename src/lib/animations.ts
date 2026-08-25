import { gsap, ScrollTrigger, defaultEase, prefersReducedMotion, desktopQuery, motionOkQuery } from '@/lib/gsap'

type RevealVars = {
  y?: number
  duration?: number
  stagger?: number
  delay?: number
  start?: string
}

export const motion = {
  ease: defaultEase,
  duration: 0.8,
  y: 30,
  stagger: 0.1,
  imageScale: 1.05,
  parallaxYPercent: -8,
} as const

export function fadeUp(
  targets: gsap.TweenTarget,
  trigger: Element | string,
  vars: RevealVars = {},
) {
  if (prefersReducedMotion()) {
    gsap.set(targets, { opacity: 1, y: 0 })
    return
  }

  return gsap.from(targets, {
    y: vars.y ?? motion.y,
    opacity: 0,
    duration: vars.duration ?? motion.duration,
    ease: defaultEase,
    stagger: vars.stagger ?? motion.stagger,
    delay: vars.delay ?? 0,
    scrollTrigger: {
      trigger,
      start: vars.start ?? 'top 80%',
      once: true,
    },
  })
}

export function imageReveal(image: Element, trigger: Element) {
  if (prefersReducedMotion()) {
    gsap.set(image, { scale: 1, opacity: 1 })
    return
  }

  gsap.set(image, { scale: motion.imageScale })

  return gsap.to(image, {
    scale: 1,
    duration: 0.9,
    ease: 'power2.out',
    scrollTrigger: {
      trigger,
      start: 'top 80%',
      once: true,
    },
  })
}

export function lightParallax(target: Element, trigger: Element, yPercent = motion.parallaxYPercent) {
  if (prefersReducedMotion()) return

  const mm = gsap.matchMedia()

  mm.add(`${desktopQuery} and ${motionOkQuery}`, () => {
    gsap.fromTo(
      target,
      { yPercent: 0 },
      {
        yPercent,
        ease: 'none',
        scrollTrigger: {
          trigger,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.45,
        },
      },
    )
  })

  return mm
}

export function editorialReveal(
  root: Element,
  {
    parallax = false,
  }: {
    parallax?: boolean
  } = {},
) {
  const image =
    root.querySelector<HTMLElement>('[data-motion-image] img') ??
    root.querySelector<HTMLElement>('[data-motion-image]')
  const items = Array.from(root.querySelectorAll<HTMLElement>('[data-reveal]'))

  const mm = gsap.matchMedia()

  mm.add('(prefers-reduced-motion: reduce)', () => {
    const targets = [image, ...items].filter(Boolean)
    gsap.set(targets, {
      opacity: 1,
      y: 0,
      scale: 1,
      yPercent: 0,
    })
  })

  mm.add(`(max-width: 1023px) and ${motionOkQuery}`, () => {
    playEditorial(root, image, items, false)
  })

  mm.add(`${desktopQuery} and ${motionOkQuery}`, () => {
    playEditorial(root, image, items, parallax)
  })

  return mm
}

function playEditorial(
  root: Element,
  image: HTMLElement | null,
  items: HTMLElement[],
  parallax: boolean,
) {
  if (image) gsap.set(image, { scale: 1.04 })
  if (items.length) gsap.set(items, { opacity: 0, y: motion.y })

  const tl = gsap.timeline({
    defaults: { ease: defaultEase },
    scrollTrigger: {
      trigger: root,
      start: 'top 80%',
      once: true,
    },
  })

  if (image) {
    tl.to(image, { scale: 1, duration: 0.9, ease: 'power2.out' }, 0)
  }

  if (items.length) {
    tl.to(
      items,
      {
        opacity: 1,
        y: 0,
        duration: 0.75,
        stagger: motion.stagger,
      },
      image ? 0.12 : 0,
    )
  }

  if (parallax && image) {
    gsap.fromTo(
      image,
      { yPercent: 0 },
      {
        yPercent: motion.parallaxYPercent,
        ease: 'none',
        scrollTrigger: {
          trigger: root,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.45,
        },
      },
    )
  }

  return tl
}

export function refreshScroll() {
  requestAnimationFrame(() => {
    ScrollTrigger.refresh()
  })
}
