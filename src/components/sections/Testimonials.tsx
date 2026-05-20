import React, { useRef, useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { TESTIMONIALS, FEATURED_QUOTE, RATING } from '../../data/content'
import { fadeUp, fadeIn } from '../../lib/motion'
import { useInView } from '../../hooks/useInView'

function Stars({ count = 5, gold = false }: { count?: number; gold?: boolean }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`${count} gwiazdek`}>
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} width="13" height="13" viewBox="0 0 14 14" fill="none" aria-hidden>
          <path
            d="M7 1l1.545 3.13 3.455.503-2.5 2.437.59 3.438L7 8.885l-3.09 1.623.59-3.438L2 4.633l3.455-.503L7 1z"
            fill={gold ? '#C49A3C' : '#B85C30'}
          />
        </svg>
      ))}
    </div>
  )
}

function AnimatedScore({ target }: { target: number }) {
  const { ref, inView } = useInView()
  const [display, setDisplay] = useState(0)
  const prefersReduced = useReducedMotion()

  useEffect(() => {
    if (!inView) return
    if (prefersReduced) { setDisplay(target); return }
    const duration = 1500
    const start = performance.now()
    const raf = (now: number) => {
      const t = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - t, 4)
      setDisplay(parseFloat((eased * target).toFixed(1)))
      if (t < 1) requestAnimationFrame(raf)
    }
    requestAnimationFrame(raf)
  }, [inView, target, prefersReduced])

  return (
    <span ref={ref as React.Ref<HTMLSpanElement>} className="font-display text-[3.75rem] text-acc-light tabular-nums leading-none">
      {display.toFixed(1)}
    </span>
  )
}

function WordRevealQuote({ text, inView, prefersReduced }: { text: string; inView: boolean; prefersReduced: boolean }) {
  const words = text.split(' ')
  return (
    <p className="font-display italic text-[1.45rem] lg:text-[1.75rem] leading-[1.45] text-cream">
      {words.map((word, i) => (
        <motion.span
          key={i}
          className="inline-block mr-[0.28em]"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : { opacity: 0 }}
          transition={prefersReduced ? { duration: 0.25 } : { delay: i * 0.025, duration: 0.32 }}
        >
          {word}
        </motion.span>
      ))}
    </p>
  )
}

export function Testimonials() {
  const prefersReduced = useReducedMotion()
  const { ref: quoteRef, inView: quoteInView } = useInView()
  const stripRef = useRef<HTMLDivElement>(null)
  const animRef = useRef<number>(0)
  const paused = useRef(false)

  useEffect(() => {
    const strip = stripRef.current
    if (!strip || prefersReduced) return
    const raf = () => {
      if (!paused.current) {
        strip.scrollLeft += 0.45
        if (strip.scrollLeft >= strip.scrollWidth / 2) strip.scrollLeft = 0
      }
      animRef.current = requestAnimationFrame(raf)
    }
    animRef.current = requestAnimationFrame(raf)
    strip.addEventListener('mouseenter', () => { paused.current = true })
    strip.addEventListener('mouseleave', () => { paused.current = false })
    return () => cancelAnimationFrame(animRef.current)
  }, [prefersReduced])

  const doubled = [...TESTIMONIALS, ...TESTIMONIALS]

  return (
    <section id="opinie" className="py-section bg-espresso overflow-hidden">

      {/* Header */}
      <div className="px-prose max-w-[1400px] mx-auto mb-12">
        <motion.div
          variants={fadeIn}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <span className="on-dark-eyebrow border-l border-gold pl-3">Opinie Gości</span>
        </motion.div>
        <h2 className="font-display text-display text-cream mt-3">
          {['Co mówią', 'nasi goście'].map((line, i) => (
            <span key={i} className="block overflow-hidden">
              <motion.span
                className={`block ${i === 1 ? 'italic text-acc-light' : ''}`}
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

      {/* Featured quote panel */}
      <div className="px-prose max-w-[1400px] mx-auto mb-12">
        <motion.div
          ref={quoteRef as React.Ref<HTMLDivElement>}
          className="relative rounded-card p-8 lg:p-14 overflow-hidden border border-cream/8"
          style={{ background: 'rgba(255,255,255,0.04)' }}
          variants={prefersReduced ? fadeIn : fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.08 }}
        >
          {/* Oversized quote mark */}
          <div
            className="absolute top-2 left-6 font-display leading-none text-[9rem] lg:text-[10rem] text-acc pointer-events-none select-none"
            style={{ opacity: 0.15 }}
            aria-hidden
          >
            "
          </div>

          <div className="relative z-10 max-w-[700px]">
            <div className="mb-5">
              <Stars count={5} gold />
            </div>
            <WordRevealQuote
              text={FEATURED_QUOTE.text}
              inView={quoteInView}
              prefersReduced={!!prefersReduced}
            />
            <div className="mt-7 flex items-center gap-3">
              <div className="w-7 h-[1px] bg-acc/60" />
              <div>
                <p className="font-body font-medium text-small text-cream/90">{FEATURED_QUOTE.name}</p>
                <p className="font-body text-small text-cream/45">{FEATURED_QUOTE.context}</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Score row */}
      <motion.div
        className="flex flex-col items-center gap-2 mb-10"
        variants={prefersReduced ? fadeIn : fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.12 }}
      >
        <AnimatedScore target={RATING.score} />
        <Stars count={5} gold />
        <p className="font-body text-small text-cream/40 mt-1">
          Na podstawie {RATING.count} weryfikowanych opinii · {RATING.platform}
        </p>
      </motion.div>

      {/* Auto-scroll strip */}
      <div
        ref={stripRef}
        className="flex gap-4 overflow-x-auto scrollbar-hidden px-prose"
        style={{ cursor: 'grab' }}
      >
        {doubled.map((t, i) => (
          <div
            key={`${t.id}-${i}`}
            className="flex-shrink-0 w-[288px] rounded-card p-6 border border-cream/8"
            style={{ background: 'rgba(255,255,255,0.05)' }}
          >
            <Stars count={t.stars} gold />
            <p className="font-body text-small text-cream/65 mt-3 mb-4 line-clamp-3 leading-[1.65]">
              "{t.quote}"
            </p>
            <div>
              <p className="font-body text-small font-medium text-cream/85">{t.name}</p>
              <p className="font-body text-micro text-cream/40">{t.context}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
