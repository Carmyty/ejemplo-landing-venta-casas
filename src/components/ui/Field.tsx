import type { ComponentPropsWithoutRef } from 'react'
import { cn } from '@/lib/cn'

interface FieldProps {
  label: string
  htmlFor: string
  error?: string
  children: React.ReactNode
}

export function Field({ label, htmlFor, error, children }: FieldProps) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={htmlFor} className="eyebrow text-slate">
        {label}
      </label>
      {children}
      {error ? (
        <p role="alert" className="text-xs text-teal">
          {error}
        </p>
      ) : null}
    </div>
  )
}

const controlClass =
  'h-12 w-full border-0 border-b border-navy/20 bg-transparent px-0 py-3 text-navy outline-none transition-colors duration-300 placeholder:text-slate/50 focus:border-teal'

type InputProps = ComponentPropsWithoutRef<'input'> & { error?: string }

export function TextInput({ error, className, ...props }: InputProps) {
  return <input className={cn(controlClass, error && 'border-teal', className)} {...props} />
}

type AreaProps = ComponentPropsWithoutRef<'textarea'> & { error?: string }

export function TextArea({ error, className, ...props }: AreaProps) {
  return (
    <textarea
      className={cn(controlClass, 'h-auto min-h-28 resize-none', error && 'border-teal', className)}
      {...props}
    />
  )
}

type SelectProps = ComponentPropsWithoutRef<'select'> & { error?: string }

export function SelectInput({ error, className, ...props }: SelectProps) {
  return <select className={cn(controlClass, error && 'border-teal', className)} {...props} />
}
