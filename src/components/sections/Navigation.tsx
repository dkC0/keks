import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { NAV_LINKS, CONTACT } from '../../data/content'
import { Button } from '../ui/Button'
import { cn } from '../../lib/utils'

export function Navigation() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeLink, setActiveLink] = useState('')
  const prefersReduced = useReducedMotion()

  useEffect(() => {
    const sentinel = document.getElementById('nav-sentinel')
    if (!sentinel) return
    const observer = new IntersectionObserver(
      ([entry]) => setScrolled(!entry.isIntersecting),
      { rootMargin: '-72px 0px 0px 0px', threshold: 0 }
    )
    observer.observe(sentinel)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  const handleNavClick = (href: string) => {
    setActiveLink(href)
    setMenuOpen(false)
  }

  return (
    <>
      <div id="nav-sentinel" className="absolute top-0 left-0 h-1 w-full pointer-events-none" />

      <motion.nav
        className="fixed top-0 left-0 w-full z-50 h-16 flex items-center"
        style={{
          background: scrolled ? 'rgba(250,247,242,0.95)' : 'transparent',
          backdropFilter: scrolled ? 'blur(20px) saturate(160%)' : 'none',
          borderBottom: scrolled ? '0.5px solid rgba(229,216,200,0.7)' : '0.5px solid transparent',
          transition: 'background 380ms cubic-bezier(0.22,1,0.36,1), border-color 380ms cubic-bezier(0.22,1,0.36,1)',
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
      >
        <div className="w-full max-w-[1400px] mx-auto px-prose flex items-center justify-between">

          {/* Logo */}
          <a
            href="#"
            className={cn(
              'font-display text-[17px] tracking-[-0.01em] transition-colors duration-300',
              scrolled ? 'text-txt' : 'text-cream'
            )}
            onClick={() => setActiveLink('')}
          >
            KEKS
          </a>

          {/* Desktop links */}
          <ul className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => handleNavClick(link.href)}
                  className={cn(
                    'relative font-body text-[12.5px] tracking-[0.06em] transition-colors duration-200',
                    'after:absolute after:bottom-[-2px] after:left-0 after:h-[1px] after:bg-acc',
                    'after:transition-transform after:duration-[200ms] after:origin-left',
                    activeLink === link.href
                      ? 'after:w-full after:scale-x-100'
                      : 'after:w-full after:scale-x-0 hover:after:scale-x-100',
                    scrolled
                      ? 'text-txt/80 hover:text-acc'
                      : 'text-cream/80 hover:text-cream'
                  )}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Desktop CTA + mobile trigger */}
          <div className="flex items-center gap-4">
            <div className="hidden lg:block">
              <Button
                variant={scrolled ? 'primary' : 'ghost'}
                size="sm"
                href="#kontakt"
                className={!scrolled ? 'border-cream/50 text-cream hover:border-cream' : ''}
              >
                Rezerwacja
              </Button>
            </div>

            <button
              className={cn(
                'lg:hidden font-body text-[12px] tracking-[0.1em] uppercase transition-colors duration-200',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-acc focus-visible:ring-offset-1 rounded px-2 py-1',
                scrolled ? 'text-txt/80' : 'text-cream/80'
              )}
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? 'Zamknij menu' : 'Otwórz menu'}
              aria-expanded={menuOpen}
            >
              {menuOpen ? 'Zamknij' : 'Menu'}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-40 flex flex-col"
            style={{
              background: 'rgba(24,16,10,0.97)',
              backdropFilter: 'blur(12px)',
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReduced ? 0.15 : 0.3 }}
          >
            <div className="flex flex-col justify-center h-full px-prose pt-20 pb-12">
              <ul className="flex flex-col gap-1 mb-12">
                {NAV_LINKS.map((link, i) => (
                  <motion.li
                    key={link.href}
                    initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 20 }}
                    animate={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
                    transition={{
                      duration: prefersReduced ? 0.2 : 0.5,
                      ease: [0.22, 1, 0.36, 1],
                      delay: i * 0.07,
                    }}
                  >
                    <a
                      href={link.href}
                      onClick={() => handleNavClick(link.href)}
                      className="font-display text-[2.25rem] text-cream/90 hover:text-acc transition-colors duration-200 block py-1.5"
                    >
                      {link.label}
                    </a>
                  </motion.li>
                ))}
              </ul>

              <div className="border-t border-cream/10 pt-8 flex flex-col gap-2.5">
                <a href={`tel:${CONTACT.phone.replace(/\s/g, '')}`}
                  className="font-body text-small text-cream/50 hover:text-cream transition-colors">
                  {CONTACT.phone}
                </a>
                <a href={`mailto:${CONTACT.email}`}
                  className="font-body text-small text-cream/50 hover:text-cream transition-colors">
                  {CONTACT.email}
                </a>
                <p className="font-body text-small text-cream/40">{CONTACT.address}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
