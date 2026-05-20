import React, { useRef, useState, useEffect } from 'react'
import { cn } from '../../lib/utils'

interface LazyImageProps {
  src: string
  alt: string
  className?: string
  aspectRatio?: string
  priority?: boolean
  objectPosition?: string
}

export function LazyImage({
  src,
  alt,
  className,
  aspectRatio = '16/9',
  priority = false,
  objectPosition = 'center',
}: LazyImageProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [loaded, setLoaded] = useState(false)
  const [visible, setVisible] = useState(priority)

  useEffect(() => {
    if (priority) return

    const el = containerRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.05, rootMargin: '200px' }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [priority])

  return (
    <div
      ref={containerRef}
      className={cn('relative overflow-hidden', className)}
      style={{ aspectRatio }}
    >
      {!loaded && (
        <div
          className="absolute inset-0 shimmer-bg"
          aria-hidden
        />
      )}
      {visible && (
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          fetchPriority={priority ? 'high' : 'low'}
          onLoad={() => setLoaded(true)}
          className={cn(
            'absolute inset-0 w-full h-full object-cover transition-opacity duration-[400ms] ease-out',
            loaded ? 'opacity-100' : 'opacity-0'
          )}
          style={{ objectPosition }}
        />
      )}
    </div>
  )
}
