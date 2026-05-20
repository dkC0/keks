import React from 'react'
import { FOOTER, CONTACT } from '../../data/content'

export function Footer() {
  return (
    <footer className="bg-espresso relative overflow-hidden">
      {/* Ambient warm glow */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 80% 60% at 50% 100%, rgba(184,92,48,0.12) 0%, transparent 70%)',
        }}
        aria-hidden
      />

      <div className="relative z-10 max-w-[1400px] mx-auto px-prose pt-16 pb-8">

        {/* Desktop 4-column grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 mb-14">

          {/* Brand column */}
          <div>
            <a href="#"
              className="font-display text-[17px] text-cream/90 hover:text-acc transition-colors duration-200 block mb-3 tracking-[-0.01em]">
              KEKS
            </a>
            <p className="font-body italic text-small text-cream/40 leading-[1.65] mb-6">
              {FOOTER.tagline}
            </p>
            <div className="flex items-center gap-4">
              <a href={CONTACT.social.facebook} target="_blank" rel="noopener noreferrer"
                className="text-cream/35 hover:text-acc transition-colors duration-150" aria-label="Facebook">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                  <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
                </svg>
              </a>
              <a href={CONTACT.social.instagram} target="_blank" rel="noopener noreferrer"
                className="text-cream/35 hover:text-acc transition-colors duration-150" aria-label="Instagram">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>
            </div>
          </div>

          {/* Nav columns */}
          {FOOTER.navColumns.map((col) => (
            <div key={col.title}>
              <p className="font-body text-micro uppercase tracking-[0.12em] text-cream/35 mb-4">
                {col.title}
              </p>
              <ul className="flex flex-col gap-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="font-body text-small text-cream/50 hover:text-cream transition-colors duration-150"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="h-[0.5px] bg-cream/10 mb-6" />

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-body text-micro text-cream/30">
            © 2026 Restauracja &amp; Pizzeria KEKS. Wszelkie prawa zastrzeżone.
          </p>
          <div className="flex items-center gap-5">
            <a href="#" className="font-body text-micro text-cream/30 hover:text-cream/60 transition-colors duration-150">
              Polityka Prywatności
            </a>
            <a href="#" className="font-body text-micro text-cream/30 hover:text-cream/60 transition-colors duration-150">
              Regulamin
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
