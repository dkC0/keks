import React from 'react'
import { cn } from '../../lib/utils'

interface ButtonProps {
  variant?: 'primary' | 'ghost' | 'text'
  size?: 'sm' | 'md' | 'lg'
  children: React.ReactNode
  onClick?: () => void
  href?: string
  disabled?: boolean
  type?: 'button' | 'submit' | 'reset'
  className?: string
}

const base = (variant: string, size: string, className?: string) =>
  cn(
    'group relative inline-flex items-center justify-center font-body font-medium tracking-[0.04em] overflow-hidden select-none cursor-pointer rounded-btn transition-colors duration-[240ms]',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-acc focus-visible:ring-offset-2',
    'active:scale-[0.98] disabled:opacity-40 disabled:cursor-not-allowed',
    size === 'sm' && 'px-4 py-2 text-small',
    size === 'md' && 'px-6 py-3 text-small',
    size === 'lg' && 'px-8 py-4 text-body',
    variant === 'primary' && 'bg-acc text-bg border border-acc',
    variant === 'ghost' && 'bg-transparent text-acc border border-acc',
    variant === 'text' && 'bg-transparent text-acc border-none px-0',
    className
  )

function Inner({ variant }: { variant: string }) {
  if (variant === 'text') return null
  return (
    <span
      className={cn(
        'absolute inset-0 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-[240ms] ease-out pointer-events-none',
        variant === 'primary' ? 'bg-[#C96535]' : 'bg-acc/10'
      )}
      aria-hidden
    />
  )
}

export function Button({
  variant = 'primary',
  size = 'md',
  children,
  onClick,
  href,
  disabled,
  type = 'button',
  className,
}: ButtonProps) {
  if (href) {
    return (
      <a href={href} className={base(variant, size, className)}>
        <Inner variant={variant} />
        <span className="relative z-10 flex items-center gap-2">{children}</span>
      </a>
    )
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={base(variant, size, className)}
    >
      <Inner variant={variant} />
      <span className="relative z-10 flex items-center gap-2">{children}</span>
    </button>
  )
}
