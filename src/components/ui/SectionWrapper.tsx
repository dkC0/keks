import React from 'react'
import { cn } from '../../lib/utils'

type TagName = 'section' | 'div' | 'article' | 'aside' | 'main'

interface SectionWrapperProps {
  children: React.ReactNode
  id?: string
  className?: string
  fullBleed?: boolean
  as?: TagName
}

export function SectionWrapper({
  children,
  id,
  className,
  fullBleed = false,
  as: Tag = 'section',
}: SectionWrapperProps) {
  return (
    <Tag
      id={id}
      className={cn(
        'py-section',
        !fullBleed && 'px-prose',
        className
      )}
    >
      <div className={cn(!fullBleed && 'max-w-[1400px] mx-auto')}>
        {children}
      </div>
    </Tag>
  )
}
