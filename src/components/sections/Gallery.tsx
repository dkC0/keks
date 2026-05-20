import React, { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
import { GALLERY_IMAGES } from '../../data/content'
import { EyebrowLabel } from '../ui/EyebrowLabel'
import { useInView } from '../../hooks/useInView'
import { fadeIn } from '../../lib/motion'

export function Gallery() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)
  const prefersReduced = useReducedMotion()

  const openLightbox = (i: number) => {
    setLightboxIndex(i)
    document.body.style.overflow = 'hidden'
  }

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null)
    document.body.style.overflow = ''
  }, [])

  const prev = useCallback(() => {
    setLightboxIndex((i) => (i === null ? null : (i - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length))
  }, [])

  const next = useCallback(() => {
    setLightboxIndex((i) => (i === null ? null : (i + 1) % GALLERY_IMAGES.length))
  }, [])

  useEffect(() => {
    if (lightboxIndex === null) return
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') prev()
      if (e.key === 'ArrowRight') next()
      if (e.key === 'Escape') closeLightbox()
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [lightboxIndex, prev, next, closeLightbox])

  return (
    <section id="galeria" className="py-section bg-bg">
      <div className="px-prose max-w-[1400px] mx-auto">

        {/* Header */}
        <div className="mb-10">
          <motion.div variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <EyebrowLabel withBorder>Galeria</EyebrowLabel>
          </motion.div>
          <h2 className="font-display text-display text-txt mt-3">
            {['Smak, który', 'widać'].map((line, i) => (
              <span key={i} className="block overflow-hidden">
                <motion.span
                  className={`block ${i === 1 ? 'italic text-acc' : ''}`}
                  initial={prefersReduced ? { opacity: 0 } : { clipPath: 'inset(100% 0 0 0)' }}
                  whileInView={prefersReduced ? { opacity: 1 } : { clipPath: 'inset(0% 0 0 0)' }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{
                    duration: prefersReduced ? 0.25 : 0.75,
                    ease: [0.76, 0, 0.24, 1] as [number,number,number,number],
                    delay: i * 0.15,
                  }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h2>
        </div>

        {/* Masonry grid — CSS grid with mixed spans */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 auto-rows-[200px] lg:auto-rows-[220px]">
          {GALLERY_IMAGES.map((img, i) => (
            <GalleryItem
              key={i}
              image={img}
              index={i}
              onOpen={() => openLightbox(i)}
              prefersReduced={!!prefersReduced}
              rowSpan={img.portrait}
            />
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`Galeria: ${GALLERY_IMAGES[lightboxIndex].alt}`}
            className="fixed inset-0 z-[200] flex items-center justify-center"
            style={{ background: 'rgba(18,10,4,0.97)', backdropFilter: 'blur(6px)' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeLightbox}
          >
            <div className="absolute top-5 right-16 font-body text-micro text-cream/50 tracking-widest">
              {lightboxIndex + 1} / {GALLERY_IMAGES.length}
            </div>

            <button
              onClick={closeLightbox}
              className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center text-cream/60 hover:text-cream transition-colors rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-acc"
              aria-label="Zamknij"
            >
              <X size={20} />
            </button>

            <motion.img
              key={lightboxIndex}
              src={GALLERY_IMAGES[lightboxIndex].src.replace('w=600', 'w=1400').replace('w=1000', 'w=1600')}
              alt={GALLERY_IMAGES[lightboxIndex].alt}
              className="max-w-[90vw] max-h-[88vh] object-contain rounded-card"
              initial={{ opacity: 0, scale: 0.93 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
            />

            <button
              onClick={(e) => { e.stopPropagation(); prev() }}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 flex items-center justify-center text-cream/60 hover:text-cream transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-acc rounded-full"
              aria-label="Poprzednie"
            >
              <ChevronLeft size={26} />
            </button>

            <button
              onClick={(e) => { e.stopPropagation(); next() }}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 flex items-center justify-center text-cream/60 hover:text-cream transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-acc rounded-full"
              aria-label="Następne"
            >
              <ChevronRight size={26} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

interface GalleryItemProps {
  image: typeof GALLERY_IMAGES[0]
  index: number
  onOpen: () => void
  prefersReduced: boolean
  rowSpan: boolean
}

function GalleryItem({ image, index, onOpen, prefersReduced, rowSpan }: GalleryItemProps) {
  const { ref, inView } = useInView({ threshold: 0.04, rootMargin: '60px' })

  return (
    <motion.div
      ref={ref as React.Ref<HTMLDivElement>}
      className={`relative overflow-hidden rounded-card cursor-pointer group ${rowSpan ? 'row-span-2' : ''}`}
      animate={
        inView
          ? {
              opacity: 1,
              scale: 1,
              transition: {
                duration: prefersReduced ? 0.25 : 0.65,
                ease: [0.22, 1, 0.36, 1] as [number,number,number,number],
                delay: prefersReduced ? 0 : (index % 4) * 0.07,
              },
            }
          : { opacity: 0, scale: 0.97 }
      }
      onClick={onOpen}
      data-cursor="image"
    >
      <img
        src={image.src}
        alt={image.alt}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-[550ms] ease-out group-hover:scale-[1.05]"
      />

      {/* Warm atmospheric overlay */}
      <div
        className="absolute inset-0 transition-opacity duration-300 opacity-0 group-hover:opacity-100"
        style={{
          background: 'linear-gradient(to top, rgba(18,10,4,0.55) 0%, rgba(18,10,4,0.1) 50%, transparent 100%)',
        }}
        aria-hidden
      />

      {/* Category label on hover */}
      <div
        className="absolute bottom-3 left-3 right-3 flex items-center justify-between opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-[250ms]"
      >
        <span className="font-body text-micro uppercase tracking-[0.1em] text-cream/85">{image.category}</span>
        <div className="w-5 h-5 rounded-full bg-acc/80 flex items-center justify-center">
          <span className="text-cream text-[9px]">↗</span>
        </div>
      </div>
    </motion.div>
  )
}
