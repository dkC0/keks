import React from 'react'
import type { Variants } from 'framer-motion'
import { motion, useReducedMotion, useTransform } from 'framer-motion'
import { HERO } from '../../data/content'
import { useMousePosition } from '../../hooks/useMousePosition'

export function Hero() {
  const prefersReduced = useReducedMotion()
  const { x: mouseX, y: mouseY } = useMousePosition()

  const stripX = useTransform(
    mouseX,
    [0, typeof window !== 'undefined' ? window.innerWidth : 1440],
    [-20, 20]
  )
  const stripY = useTransform(
    mouseY,
    [0, typeof window !== 'undefined' ? window.innerHeight : 900],
    [-6, 6]
  )

  const fade = (delay: number): Variants => ({
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.55, delay } },
  })

  const clip = (delay: number): Variants => ({
    hidden: prefersReduced ? { opacity: 0 } : { clipPath: 'inset(100% 0 0 0)', opacity: 1 },
    visible: prefersReduced
      ? { opacity: 1, transition: { duration: 0.25, delay } }
      : { clipPath: 'inset(0% 0 0 0)', transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] as [number,number,number,number], delay } },
  })

  const fadeUp = (delay: number): Variants => ({
    hidden: { opacity: 0, y: prefersReduced ? 0 : 24 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] as [number,number,number,number], delay } },
  })

  return (
    <section className="relative h-[100svh] flex flex-col overflow-hidden">

      {/* Background image — Ken Burns */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 ken-burns">
          <img
            src={HERO.image}
            alt="Wnętrze restauracji KEKS"
            className="w-full h-full object-cover object-center"
            loading="eager"
            decoding="async"
            fetchPriority="high"
          />
        </div>

        {/* Multi-layer atmospheric overlay */}
        <div
          className="absolute inset-0"
          style={{ background: 'rgba(18, 10, 4, 0.72)' }}
        />
        <div
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(ellipse 80% 60% at 50% 90%, rgba(160,80,20,0.22) 0%, transparent 70%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(to bottom, rgba(18,10,4,0.35) 0%, transparent 35%, rgba(18,10,4,0.55) 100%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(135deg, rgba(18,10,4,0.3) 0%, transparent 50%)',
          }}
        />
      </div>

      {/* Main content — centered */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-prose text-center">

        {/* Eyebrow */}
        <motion.div
          variants={fade(0)}
          initial="hidden"
          animate="visible"
          className="mb-5"
        >
          <span className="font-body text-micro uppercase tracking-[0.2em] text-acc-light">
            {HERO.eyebrow}
          </span>
        </motion.div>

        {/* Headline */}
        <h1 className="font-display text-hero text-cream max-w-[820px] mb-6">
          {HERO.headline.map((line, i) => (
            <span key={i} className="block overflow-hidden">
              <motion.span
                className={`block ${i === HERO.headlineItalic ? 'italic text-acc-light' : ''}`}
                variants={clip(0.1 + i * 0.15)}
                initial="hidden"
                animate="visible"
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>

        {/* Subhead */}
        <motion.p
          className="font-body text-body text-cream/80 max-w-[480px] mb-10 leading-[1.75]"
          variants={fadeUp(0.42)}
          initial="hidden"
          animate="visible"
        >
          {HERO.subhead}
        </motion.p>

        {/* CTAs */}
        <motion.div
          className="flex items-center justify-center gap-4 flex-wrap"
          variants={fadeUp(0.58)}
          initial="hidden"
          animate="visible"
        >
          <a
            href="#kontakt"
            className="group relative inline-flex items-center justify-center overflow-hidden px-7 py-3.5 rounded-btn font-body text-small font-medium tracking-[0.04em] bg-acc text-cream transition-all duration-[240ms] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-acc focus-visible:ring-offset-2 active:scale-[0.98]"
          >
            <span className="absolute inset-0 bg-[#C96535] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-[240ms] ease-out" aria-hidden />
            <span className="relative z-10">{HERO.cta}</span>
          </a>
          <a
            href="#menu"
            className="inline-flex items-center gap-2 font-body text-small font-medium text-cream/70 hover:text-cream transition-colors duration-200 group"
          >
            {HERO.ctaSecondary}
            <span className="transition-transform duration-200 group-hover:translate-x-1 inline-block">→</span>
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="relative z-10 flex flex-col items-center pb-8 gap-2"
        variants={fade(0.9)}
        initial="hidden"
        animate="visible"
      >
        <span className="font-body text-micro uppercase tracking-[0.22em] text-cream/40">scroll</span>
        <div className="w-[1px] h-10 overflow-hidden relative" style={{ background: 'rgba(250,247,240,0.12)' }}>
          <div className="absolute inset-0 scroll-line-anim" style={{ background: '#B85C30' }} />
        </div>
      </motion.div>

      {/* Floating reservation card — bottom right, xl+ */}
      <motion.div
        className="absolute right-prose bottom-12 z-10 hidden xl:block"
        variants={fadeUp(1.0)}
        initial="hidden"
        animate="visible"
      >
        <HeroReservationCard />
      </motion.div>

      {/* Parallax image strip — bottom strip hidden on mobile to keep hero clean */}
      {!prefersReduced && (
        <motion.div
          className="absolute bottom-0 left-0 right-0 z-10 hidden lg:block pointer-events-none"
          style={{ x: stripX, y: stripY }}
          variants={fade(0.8)}
          initial="hidden"
          animate="visible"
        >
          <div className="flex gap-2.5 px-prose pb-6 max-w-[1400px] mx-auto pointer-events-auto">
            {[
              'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=400&q=75',
              'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=400&q=75',
              'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=400&q=75',
              'https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?auto=format&fit=crop&w=400&q=75',
            ].map((src, i) => (
              <div
                key={i}
                className="flex-shrink-0 w-[140px] lg:w-[170px] rounded-card overflow-hidden"
                style={{ aspectRatio: '4/3' }}
              >
                <img
                  src={src}
                  alt=""
                  className="w-full h-full object-cover"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            ))}
          </div>
        </motion.div>
      )}
    </section>
  )
}

function HeroReservationCard() {
  return (
    <div className="glass-dark rounded-card p-5 w-[270px] shadow-glass-dark">
      <p className="font-display text-[14px] text-cream mb-4 tracking-[-0.005em]">
        Zarezerwuj stolik
      </p>
      <div className="flex flex-col gap-3">
        <input
          type="date"
          className="w-full border-b border-cream/15 bg-transparent font-body text-small text-cream/80 h-10 focus:border-acc outline-none transition-colors duration-150"
          aria-label="Data rezerwacji"
        />
        <input
          type="time"
          className="w-full border-b border-cream/15 bg-transparent font-body text-small text-cream/80 h-10 focus:border-acc outline-none transition-colors duration-150"
          aria-label="Godzina"
        />
        <select
          className="w-full border-b border-cream/15 bg-transparent font-body text-small text-cream/80 h-10 focus:border-acc outline-none transition-colors duration-150"
          style={{ background: 'transparent' }}
          aria-label="Liczba osób"
        >
          {[1,2,3,4,5,6,7,8].map((n) => (
            <option key={n} value={n} style={{ background: '#18100A', color: '#FAF7F0' }}>
              {n} {n === 1 ? 'osoba' : n < 5 ? 'osoby' : 'osób'}
            </option>
          ))}
        </select>
        <a
          href="#kontakt"
          className="group relative inline-flex items-center justify-center overflow-hidden mt-1 h-10 rounded-btn font-body text-small font-medium tracking-[0.04em] bg-acc text-cream transition-all duration-[240ms]"
        >
          <span className="absolute inset-0 bg-[#C96535] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-[240ms] ease-out" aria-hidden />
          <span className="relative z-10">Sprawdź dostępność</span>
        </a>
      </div>
    </div>
  )
}
