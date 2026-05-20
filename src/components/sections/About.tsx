import React, { useRef } from 'react'
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import { ABOUT } from '../../data/content'
import { EyebrowLabel } from '../ui/EyebrowLabel'
import { LazyImage } from '../ui/LazyImage'
import { fadeUp, fadeIn, slideLeft } from '../../lib/motion'

export function About() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const prefersReduced = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })
  const imageY = useTransform(scrollYProgress, [0, 1], [0, prefersReduced ? 0 : -50])

  return (
    <section id="o-nas" className="py-section px-prose bg-bg overflow-hidden">
      <div ref={sectionRef} className="max-w-[1400px] mx-auto grid lg:grid-cols-[52%_48%] gap-12 lg:gap-0 items-start">

        {/* Image panel */}
        <div className="relative">
          <motion.div
            style={{ y: imageY }}
            variants={prefersReduced ? fadeIn : slideLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="relative"
          >
            <LazyImage
              src={ABOUT.image}
              alt={ABOUT.imageAlt}
              aspectRatio="4/5"
              className="rounded-card w-full shadow-warm-lg"
            />
            {/* Warm overlay on image */}
            <div
              className="absolute inset-0 rounded-card pointer-events-none"
              style={{ background: 'linear-gradient(135deg, rgba(180,100,30,0.06) 0%, transparent 55%)' }}
              aria-hidden
            />

            {/* Floating stat card */}
            <motion.div
              className="absolute -bottom-5 -right-4 lg:-right-8 bg-espresso rounded-card p-5 shadow-glass-dark"
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.1 }}
              transition={{ delay: 0.35 }}
            >
              <div className="flex gap-5">
                {ABOUT.stats.map((stat) => (
                  <div key={stat.label} className="text-center">
                    <p className="font-display text-[1.4rem] text-acc-light leading-none mb-0.5">{stat.value}</p>
                    <p className="font-body text-micro text-cream/45 uppercase tracking-[0.1em]">{stat.label}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Year watermark */}
          <div
            className="absolute -bottom-2 -right-0 font-display text-[8rem] lg:text-[9rem] text-txt leading-none select-none pointer-events-none hidden lg:block"
            style={{ opacity: 0.035 }}
            aria-hidden
          >
            {ABOUT.year}
          </div>
        </div>

        {/* Text column */}
        <div className="lg:pl-20 lg:pt-8 flex flex-col justify-center">

          {/* Top rule */}
          <motion.div
            className="w-14 h-[1px] bg-acc mb-6"
            variants={fadeIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.12 }}
          />

          <motion.div
            variants={fadeIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.12 }}
            transition={{ delay: 0.1 }}
          >
            <EyebrowLabel withBorder>{ABOUT.eyebrow}</EyebrowLabel>
          </motion.div>

          {/* Headline */}
          <div className="mt-4 mb-7">
            <h2 className="font-display text-display text-txt">
              {ABOUT.headline.map((line, i) => (
                <span key={i} className="block overflow-hidden">
                  <motion.span
                    className="block"
                    initial={prefersReduced ? { opacity: 0 } : { clipPath: 'inset(100% 0 0 0)' }}
                    whileInView={prefersReduced ? { opacity: 1 } : { clipPath: 'inset(0% 0 0 0)' }}
                    viewport={{ once: true, amount: 0.12 }}
                    transition={{
                      duration: prefersReduced ? 0.25 : 0.78,
                      ease: [0.76, 0, 0.24, 1] as [number,number,number,number],
                      delay: 0.2 + i * 0.14,
                    }}
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
              <span className="block overflow-hidden">
                <motion.span
                  className="block italic text-acc"
                  initial={prefersReduced ? { opacity: 0 } : { clipPath: 'inset(100% 0 0 0)' }}
                  whileInView={prefersReduced ? { opacity: 1 } : { clipPath: 'inset(0% 0 0 0)' }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{
                    duration: prefersReduced ? 0.25 : 0.78,
                    ease: [0.76, 0, 0.24, 1] as [number,number,number,number],
                    delay: 0.48,
                  }}
                >
                  {ABOUT.headlineItalic}
                </motion.span>
              </span>
            </h2>
          </div>

          <motion.p
            className="font-body text-body text-txt/75 leading-[1.82] mb-7"
            variants={prefersReduced ? fadeIn : fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.12 }}
            transition={{ delay: 0.36 }}
          >
            {ABOUT.body1}
          </motion.p>

          <motion.blockquote
            className="bg-acc/[0.07] border border-acc/25 rounded-sm pl-6 pr-4 py-4 mb-7"
            variants={prefersReduced ? fadeIn : fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.12 }}
            transition={{ delay: 0.5 }}
          >
            <p className="font-display italic text-[1.55rem] lg:text-[1.75rem] leading-[1.45] text-txt/90">
              "{ABOUT.pullQuote}"
            </p>
          </motion.blockquote>

          <motion.p
            className="font-body text-body text-txt/75 leading-[1.82]"
            variants={prefersReduced ? fadeIn : fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.12 }}
            transition={{ delay: 0.6 }}
          >
            {ABOUT.body2}
          </motion.p>
        </div>
      </div>
    </section>
  )
}
