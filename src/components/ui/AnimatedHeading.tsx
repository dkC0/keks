import React from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { cn } from '../../lib/utils'

interface AnimatedHeadingProps {
  lines: string[]
  italicLineIndex?: number
  className?: string
  as?: 'h1' | 'h2' | 'h3'
}

export function AnimatedHeading({
  lines,
  italicLineIndex,
  className,
  as: Tag = 'h2',
}: AnimatedHeadingProps) {
  const prefersReduced = useReducedMotion()

  return (
    <Tag className={cn('font-display', className)}>
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden">
          <motion.span
            className={cn(
              'block',
              italicLineIndex === i && 'italic'
            )}
            initial={prefersReduced ? { opacity: 0 } : { clipPath: 'inset(100% 0 0 0)' }}
            whileInView={prefersReduced ? { opacity: 1 } : { clipPath: 'inset(0% 0 0 0)' }}
            viewport={{ once: true, amount: 0.12 }}
            transition={
              prefersReduced
                ? { duration: 0.25 }
                : { duration: 0.75, ease: [0.76, 0, 0.24, 1] as [number, number, number, number], delay: i * 0.15 }
            }
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  )
}
