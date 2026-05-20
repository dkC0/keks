import React from 'react'
import { cn } from '../../lib/utils'

interface EyebrowLabelProps {
  children: React.ReactNode
  className?: string
  withBorder?: boolean
}

export function EyebrowLabel({ children, className, withBorder = false }: EyebrowLabelProps) {
  return (
    <span
      className={cn(
        'font-body text-micro uppercase tracking-[0.14em] text-acc',
        withBorder && 'border-l border-acc pl-3',
        className
      )}
    >
      {children}
    </span>
  )
}
