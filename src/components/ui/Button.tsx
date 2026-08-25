import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { cn } from '@/lib/cn'
import { useMagnetic } from '@/hooks/useMagnetic'

type ButtonVariant = 'primary' | 'secondary' | 'light' | 'ghost' | 'outline'
type ButtonSize = 'md' | 'lg'

const variants: Record<ButtonVariant, string> = {
  primary:
    'bg-charcoal text-warm hover:bg-dark border border-transparent',
  secondary:
    'bg-transparent text-charcoal border border-charcoal/20 hover:border-charcoal',
  light:
    'bg-warm text-charcoal hover:bg-white border border-transparent',
  ghost:
    'bg-transparent text-current border border-transparent hover:text-bronze',
  outline:
    'bg-transparent text-warm border border-warm/40 hover:border-warm',
}

const sizes: Record<ButtonSize, string> = {
  md: 'min-h-11 h-12 px-6 text-sm',
  lg: 'min-h-12 h-14 px-8 text-sm',
}

interface SharedProps {
  children: React.ReactNode
  className?: string
  variant?: ButtonVariant
  size?: ButtonSize
  arrow?: boolean
  magnetic?: boolean
}

interface ButtonProps extends SharedProps {
  type?: 'button' | 'submit'
  disabled?: boolean
  onClick?: () => void
}

interface ButtonLinkProps extends SharedProps {
  to?: string
  href?: string
  external?: boolean
}

const baseClass =
  'group inline-flex items-center justify-center gap-3 rounded-none font-medium tracking-[0.14em] uppercase transition-[color,background-color,border-color] duration-500 touch-manipulation [&>span:first-child]:transition-transform [&>span:first-child]:duration-500 lg:hover:[&>span:first-child]:translate-x-px'

function Content({ children, arrow }: { children: React.ReactNode; arrow?: boolean }) {
  return (
    <>
      <span>{children}</span>
      {arrow ? (
        <ArrowUpRight
          className="size-4 transition-transform duration-500 lg:group-hover:translate-x-0.5 lg:group-hover:-translate-y-0.5"
          strokeWidth={1.5}
          aria-hidden
        />
      ) : null}
    </>
  )
}

export function Button({
  children,
  className,
  variant = 'primary',
  size = 'md',
  arrow,
  magnetic = false,
  type = 'button',
  disabled,
  onClick,
}: ButtonProps) {
  const mag = useMagnetic<HTMLButtonElement>(0.22)

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={cn(baseClass, variants[variant], sizes[size], 'disabled:opacity-50', className)}
      ref={magnetic ? mag.ref : undefined}
      onMouseMove={magnetic ? mag.onMouseMove : undefined}
      onMouseLeave={magnetic ? mag.onMouseLeave : undefined}
    >
      <Content arrow={arrow}>{children}</Content>
    </button>
  )
}

export function ButtonLink({
  children,
  className,
  variant = 'primary',
  size = 'md',
  arrow,
  magnetic = false,
  to,
  href,
  external,
}: ButtonLinkProps) {
  const mag = useMagnetic<HTMLAnchorElement>(0.22)
  const classes = cn(baseClass, variants[variant], sizes[size], className)
  const content = <Content arrow={arrow}>{children}</Content>
  const magneticProps = magnetic
    ? {
        ref: mag.ref,
        onMouseMove: mag.onMouseMove,
        onMouseLeave: mag.onMouseLeave,
      }
    : {}

  if (href) {
    return (
      <a
        href={href}
        className={classes}
        target={external ? '_blank' : undefined}
        rel={external ? 'noreferrer noopener' : undefined}
        {...magneticProps}
      >
        {content}
      </a>
    )
  }

  return (
    <Link to={to ?? '/'} className={classes} {...magneticProps}>
      {content}
    </Link>
  )
}
