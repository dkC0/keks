import React from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { SERVICES } from '../../data/content'
import { SectionWrapper } from '../ui/SectionWrapper'
import { EyebrowLabel } from '../ui/EyebrowLabel'
import { LazyImage } from '../ui/LazyImage'
import { fadeUp, fadeIn } from '../../lib/motion'

export function Services() {
  const prefersReduced = useReducedMotion()
  const featured = SERVICES.find((s) => s.featured)!
  const rest = SERVICES.filter((s) => !s.featured)
  const anim = prefersReduced ? fadeIn : fadeUp

  return (
    <SectionWrapper id="oferta" className="bg-surf">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between mb-14 gap-4">
        <div>
          <motion.div variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <EyebrowLabel withBorder>Nasza Oferta</EyebrowLabel>
          </motion.div>
          <h2 className="font-display text-display text-txt mt-3">
            {['Cztery światy', 'jednego miejsca'].map((line, i) => (
              <span key={i} className="block overflow-hidden">
                <motion.span
                  className={`block ${i === 1 ? 'italic text-acc' : ''}`}
                  initial={prefersReduced ? { opacity: 0 } : { clipPath: 'inset(100% 0 0 0)' }}
                  whileInView={prefersReduced ? { opacity: 1 } : { clipPath: 'inset(0% 0 0 0)' }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{
                    duration: prefersReduced ? 0.25 : 0.75,
                    ease: [0.76, 0, 0.24, 1] as [number,number,number,number],
                    delay: 0.1 + i * 0.15,
                  }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h2>
        </div>
        <motion.p
          className="font-body text-small text-mut max-w-[320px] hidden lg:block"
          variants={fadeIn}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          Restauracja, pizzeria, kawiarnia i cukiernia — każda z pasją, każda na najwyższym poziomie.
        </motion.p>
      </div>

      {/* Featured full-width card */}
      <motion.div
        className="group flex flex-col lg:flex-row rounded-card overflow-hidden bg-bg border border-brd/60 mb-6 shadow-warm"
        variants={anim}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.08 }}
      >
        <div className="lg:w-[42%] overflow-hidden">
          <LazyImage
            src={featured.image}
            alt={featured.name}
            aspectRatio="16/9"
            className="w-full h-full group-hover:[&>img]:scale-[1.035] transition-transform duration-700"
          />
        </div>
        <div className="lg:w-[58%] p-8 lg:p-12 xl:p-16 flex flex-col justify-center relative overflow-hidden bg-bg">
          <div
            className="absolute top-6 right-8 font-display text-[6.5rem] text-txt leading-none pointer-events-none select-none"
            style={{ opacity: 0.04 }}
            aria-hidden
          >
            {featured.number}
          </div>
          <div className="flex items-center gap-3 mb-4">
            <EyebrowLabel>{featured.number}</EyebrowLabel>
            <span className="font-body text-micro text-mut tracking-[0.1em] uppercase">{featured.accent}</span>
          </div>
          <h3 className="font-display text-title text-txt mb-4">{featured.name}</h3>
          <p className="font-body text-body text-mut leading-[1.78] mb-7 max-w-[500px]">
            {featured.description}
          </p>
          <a
            href="#menu"
            className="font-body text-small font-medium text-acc hover:underline inline-flex items-center gap-2 group/link w-fit"
          >
            Odkryj menu
            <span className="transition-transform duration-200 group-hover/link:translate-x-1 inline-block">→</span>
          </a>
        </div>
      </motion.div>

      {/* 3-column grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {rest.map((service, i) => (
          <motion.article
            key={service.id}
            className="group bg-bg border border-brd/60 hover:border-acc rounded-card overflow-hidden relative transition-all duration-[300ms] ease-out hover:-translate-y-[5px] hover:shadow-card-hover"
            variants={anim}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.08 }}
            transition={{ delay: i * 0.09 }}
          >

            {/* Image */}
            <div className="overflow-hidden">
              <LazyImage
                src={service.image}
                alt={service.name}
                aspectRatio="16/9"
                className="w-full group-hover:[&>img]:scale-[1.04] transition-transform duration-500"
              />
            </div>

            <div className="p-6 relative">
              <div
                className="absolute top-2 right-4 font-display text-[4.5rem] text-txt leading-none pointer-events-none select-none"
                style={{ opacity: 0.05 }}
                aria-hidden
              >
                {service.number}
              </div>

              <div className="flex items-center gap-2 mb-2">
                <EyebrowLabel>{service.number}</EyebrowLabel>
                <span className="font-body text-micro text-mut tracking-[0.08em]">{service.accent}</span>
              </div>
              <h3 className="font-display text-title text-txt mb-2.5 mt-1">{service.name}</h3>
              <p className="font-body text-small text-mut leading-[1.7] mb-4">{service.description}</p>
              <a
                href="#menu"
                className="font-body text-small font-medium text-acc hover:underline inline-flex items-center gap-1.5 group/lnk w-fit"
              >
                Zobacz więcej
                <span className="transition-transform duration-200 group-hover/lnk:translate-x-1 inline-block">→</span>
              </a>
            </div>
          </motion.article>
        ))}
      </div>
    </SectionWrapper>
  )
}
