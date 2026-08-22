import { gsap, ScrollTrigger, defaultEase, prefersReducedMotion } from '@/lib/gsap'

type RevealVars = {
  y?: number
  duration?: number
  stagger?: number
  delay?: number
  start?: string
}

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
    y: vars.y ?? 40,
    opacity: 0,
    duration: vars.duration ?? 1,
    ease: defaultEase,
    stagger: vars.stagger ?? 0.1,
    delay: vars.delay ?? 0,
    scrollTrigger: {
      trigger,
      start: vars.start ?? 'top 82%',
      once: true,
    },
  })
}

export function imageReveal(
  wrapper: Element,
  image: Element,
  trigger: Element,
) {
  if (prefersReducedMotion()) {
    gsap.set(wrapper, { clipPath: 'inset(0% 0% 0% 0%)' })
    gsap.set(image, { scale: 1 })
    return
  }

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger,
      start: 'top 80%',
      once: true,
    },
  })

  gsap.set(wrapper, { clipPath: 'inset(100% 0% 0% 0%)' })
  gsap.set(image, { scale: 1.12 })

  tl.to(wrapper, {
    clipPath: 'inset(0% 0% 0% 0%)',
    duration: 1.25,
    ease: 'power4.inOut',
  }).to(
    image,
    {
      scale: 1,
      duration: 1.4,
      ease: 'power2.out',
    },
    0,
  )

  return tl
}

export function parallax(
  target: gsap.TweenTarget,
  trigger: Element,
  amount = 80,
) {
  if (prefersReducedMotion()) return

  return gsap.fromTo(
    target,
    { y: -amount * 0.35 },
    {
      y: amount,
      ease: 'none',
      scrollTrigger: {
        trigger,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
      },
    },
  )
}

export function refreshScroll() {
  requestAnimationFrame(() => {
    ScrollTrigger.refresh()
  })
}
