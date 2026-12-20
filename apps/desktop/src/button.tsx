import type { ComponentProps, ReactElement } from 'react'

type ButtonProps = ComponentProps<'button'> & {
  loading?: boolean
}

export function Button({
  type = 'button',
  loading = false,
  disabled,
  className = '',
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={`button ${className}`.trim()}
    >
      <span className={`flex min-w-0 items-center gap-2 ${loading ? 'opacity-0' : ''}`.trim()}>
        {children}
      </span>
      {loading && (
        <span
          aria-hidden="true"
          className="absolute size-4 rounded-full border-2 border-current border-r-transparent motion-safe:animate-spin"
        />
      )}
    </button>
  )
}

type IconButtonProps = ButtonProps & {
  'aria-label': string
  children: ReactElement
}

export function IconButton({ children, className = '', ...props }: IconButtonProps) {
  return (
    <Button {...props} className={`icon-button ${className}`}>
      <span aria-hidden="true" className="flex">
        {children}
      </span>
    </Button>
  )
}
