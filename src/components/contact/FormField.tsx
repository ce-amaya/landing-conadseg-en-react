import type { ReactNode } from 'react'

type FormFieldProps = {
  id: string
  label: string
  error?: string
  children: ReactNode
}

export const fieldClasses = (hasError: boolean) =>
  `w-full rounded-brand border bg-surface px-3.5 py-2.5 text-sm text-text-primary placeholder:text-text-muted/70 transition-colors focus:outline-none focus:ring-2 focus:ring-primary/25 ${
    hasError ? 'border-red-600 focus:border-red-600' : 'border-border focus:border-primary'
  }`

export function FormField({ id, label, error, children }: FormFieldProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium text-text-primary">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="text-xs text-red-700">
          {error}
        </p>
      )}
    </div>
  )
}
