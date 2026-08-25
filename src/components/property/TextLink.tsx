import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { cn } from '@/lib/cn'

interface TextLinkProps {
  to: string
  children: React.ReactNode
  className?: string
  onDark?: boolean
}

export function TextLink({ to, children, className, onDark = false }: TextLinkProps) {
  return (
    <Link
      to={to}
      className={cn(
        'group inline-flex min-h-11 items-center gap-2 text-sm font-medium tracking-[0.14em] uppercase',
        onDark ? 'text-warm mouse-hover:text-warm/80' : 'text-charcoal mouse-hover:text-bronze',
        className,
      )}
    >
      {children}
      <ArrowUpRight
        className="size-4 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        strokeWidth={1.5}
        aria-hidden
      />
    </Link>
  )
}
