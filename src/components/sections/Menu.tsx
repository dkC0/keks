import React, { useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { MENU_CATEGORIES, MENU_ITEMS } from '../../data/content'
import { SectionWrapper } from '../ui/SectionWrapper'
import { EyebrowLabel } from '../ui/EyebrowLabel'
import { LazyImage } from '../ui/LazyImage'
import { fadeUp, fadeIn } from '../../lib/motion'

const BADGE_STYLES: Record<string, string> = {
  'wegetariańska': 'border-[#4a7c59] text-[#4a7c59] bg-[#f0f5f1]',
  'polecamy': 'border-acc text-acc bg-acc/5',
}

function Badge({ label }: { label: string }) {
  return (
    <span
      className={`inline-block font-body text-micro uppercase tracking-[0.08em] px-2 py-0.5 rounded-pill border ${BADGE_STYLES[label] ?? 'border-brd text-mut bg-surf'}`}
    >
      {label}
    </span>
  )
}

export function Menu() {
  const [active, setActive] = useState('Wszystko')
  const prefersReduced = useReducedMotion()

  const filtered =
    active === 'Wszystko' ? MENU_ITEMS : MENU_ITEMS.filter((item) => item.category === active)

  const featured = filtered.find((i) => i.featured)
  const rest = filtered.filter((i) => !i.featured)

  return (
    <SectionWrapper id="menu" className="bg-bg">
      {/* Header */}
      <div className="mb-10">
        <motion.div variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <EyebrowLabel withBorder>Nasze Menu</EyebrowLabel>
        </motion.div>
        <h2 className="font-display text-display text-txt mt-3">
          {['Odkryj smaki', 'KEKS'].map((line, i) => (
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

      {/* Category filter tabs */}
      <div className="flex flex-wrap gap-2 mb-10">
        {MENU_CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setActive(cat)}
            className={`font-body text-small px-4 py-1.5 rounded-pill border transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-acc focus-visible:ring-offset-2 ${
              active === cat
                ? 'bg-acc text-cream border-acc'
                : 'border-brd text-mut hover:border-acc hover:text-acc bg-transparent'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          initial={{ opacity: 0, y: prefersReduced ? 0 : -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: prefersReduced ? 0 : -8 }}
          transition={{ duration: 0.22 }}
        >
          {/* Featured item — full-width horizontal */}
          {featured && (
            <motion.div
              className="flex flex-col lg:flex-row rounded-card overflow-hidden border border-brd/60 mb-7 group shadow-warm"
              variants={prefersReduced ? fadeIn : fadeUp}
              initial="hidden"
              animate="visible"
            >
              <div className="lg:w-[40%] overflow-hidden">
                <LazyImage
                  src={featured.image}
                  alt={featured.name}
                  aspectRatio="4/3"
                  className="w-full h-full group-hover:[&>img]:scale-[1.03] transition-transform duration-500"
                />
              </div>
              <div className="lg:w-[60%] p-8 lg:p-12 flex flex-col justify-center bg-surf">
                <div className="flex items-center gap-2 mb-3 flex-wrap">
                  <EyebrowLabel>{featured.category}</EyebrowLabel>
                  {featured.badge && <Badge label={featured.badge} />}
                </div>
                <h3 className="font-display text-title text-txt mb-3">{featured.name}</h3>
                <p className="font-body text-body text-mut leading-[1.78] mb-5">{featured.description}</p>
                {featured.price !== null && (
                  <p className="font-display text-[2rem] text-acc leading-none">{featured.price} zł</p>
                )}
                {featured.number && (
                  <p className="font-body text-small text-mut mt-1">Pozycja #{featured.number}</p>
                )}
              </div>
            </motion.div>
          )}

          {/* Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {rest.map((item, i) => (
              <motion.article
                key={item.id}
                className="group bg-bg border border-brd/60 rounded-card overflow-hidden transition-all duration-[280ms] hover:-translate-y-[4px] hover:border-acc hover:shadow-warm"
                variants={prefersReduced ? fadeIn : fadeUp}
                initial="hidden"
                animate="visible"
                transition={{ delay: i * 0.04 }}
              >
                <div className="relative overflow-hidden">
                  <LazyImage
                    src={item.image}
                    alt={item.name}
                    aspectRatio="4/3"
                    className="w-full group-hover:[&>img]:scale-[1.04] transition-transform duration-[320ms]"
                  />
                  {item.badge && (
                    <div className="absolute top-2 right-2">
                      <Badge label={item.badge} />
                    </div>
                  )}
                  {/* Warm overlay on hover */}
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                    style={{ background: 'linear-gradient(to top, rgba(18,10,4,0.25) 0%, transparent 50%)' }}
                    aria-hidden
                  />
                </div>
                <div className="p-5">
                  <div className="flex items-start justify-between gap-2 mb-1.5">
                    <h3 className="font-display text-[1.05rem] text-txt leading-[1.3]">{item.name}</h3>
                    {item.price !== null && (
                      <span className="font-body font-medium text-small text-acc whitespace-nowrap flex-shrink-0">
                        {item.price} zł
                      </span>
                    )}
                    {item.number && (
                      <span className="font-body text-micro text-mut whitespace-nowrap flex-shrink-0">
                        #{item.number}
                      </span>
                    )}
                  </div>
                  <p className="font-body text-small text-mut line-clamp-2 leading-[1.62]">
                    {item.description}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>

          {filtered.length === 0 && (
            <motion.div
              className="py-24 text-center"
              variants={fadeIn}
              initial="hidden"
              animate="visible"
            >
              <p className="font-body text-body text-mut">Brak pozycji w tej kategorii.</p>
            </motion.div>
          )}
        </motion.div>
      </AnimatePresence>
    </SectionWrapper>
  )
}
