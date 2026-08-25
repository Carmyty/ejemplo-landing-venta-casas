import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { site } from '@/data/site'
import { getPropertyBySlug } from '@/data/properties'
import { getPropertyWhatsAppMessage, getWhatsAppUrl } from '@/lib/whatsapp'
import { cn } from '@/lib/cn'

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className} fill="currentColor">
      <path d="M19.05 4.91A9.82 9.82 0 0 0 12.04 2C6.55 2 2.08 6.45 2.08 11.94c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a10 10 0 0 0 4.79 1.22h.01c5.49 0 9.96-4.45 9.96-9.94a9.86 9.86 0 0 0-3-7zM12.04 20.16h-.01a8.3 8.3 0 0 1-4.23-1.16l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.26-8.24 2.21 0 4.28.86 5.84 2.42a8.18 8.18 0 0 1 2.42 5.83c0 4.55-3.7 8.24-8.23 8.24zm4.52-6.16c-.25-.12-1.47-.72-1.7-.81-.23-.08-.39-.12-.56.12-.16.25-.64.8-.78.97-.14.16-.29.18-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.14.16-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.4-.42-.56-.42h-.48c-.16 0-.43.06-.66.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74 1.48.64 1.86.7 2.53.59.41-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.23-.16-.48-.29z" />
    </svg>
  )
}

export function WhatsAppButton() {
  const location = useLocation()
  const [cover, setCover] = useState(false)
  const slug = location.pathname.startsWith('/propiedades/')
    ? location.pathname.split('/')[2]
    : undefined
  const property = slug ? getPropertyBySlug(slug) : undefined
  const message = property
    ? getPropertyWhatsAppMessage(property.name)
    : site.whatsapp.defaultMessage
  const href = getWhatsAppUrl(message)

  useEffect(() => {
    const targets = [document.getElementById('cierre'), document.querySelector('footer')].filter(
      (node): node is HTMLElement => node instanceof HTMLElement,
    )
    if (targets.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        setCover(entries.some((entry) => entry.isIntersecting && entry.intersectionRatio > 0.12))
      },
      { threshold: [0, 0.12, 0.25] },
    )

    targets.forEach((target) => observer.observe(target))
    return () => observer.disconnect()
  }, [location.pathname])

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer noopener"
      aria-label="Conversar por WhatsApp"
      data-whatsapp-fab
      className={cn(
        'group fixed z-40 flex items-center overflow-hidden bg-charcoal text-warm transition-[width,padding,opacity,transform] duration-500',
        'right-[max(1.25rem,env(safe-area-inset-right))] bottom-[max(1.25rem,env(safe-area-inset-bottom))]',
        'h-12 w-12 md:right-8 md:bottom-8 md:h-14 md:w-14',
        'md:hover:w-[min(20rem,calc(100vw-4rem))] md:hover:pr-5',
        'md:focus-visible:w-[min(20rem,calc(100vw-4rem))] md:focus-visible:pr-5',
        cover && 'pointer-events-none translate-y-3 opacity-0',
      )}
    >
      <span className="relative flex size-12 shrink-0 items-center justify-center md:size-14">
        <WhatsAppIcon className="relative size-6" />
      </span>
      <span className="hidden min-w-0 whitespace-nowrap opacity-0 transition-opacity duration-300 md:block md:group-hover:opacity-100 md:group-focus-visible:opacity-100">
        <span className="block text-[0.65rem] tracking-[0.18em] text-stone uppercase">
          ¿Tienes dudas?
        </span>
        <span className="block text-sm">Hablemos por WhatsApp</span>
      </span>
    </a>
  )
}
