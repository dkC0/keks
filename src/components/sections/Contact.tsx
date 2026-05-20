import React, { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { MapPin, Phone, Mail, Clock, Lock, MessageSquare } from 'lucide-react'
import { CONTACT } from '../../data/content'
import { SectionWrapper } from '../ui/SectionWrapper'
import { EyebrowLabel } from '../ui/EyebrowLabel'
import { fadeUp, fadeIn, slideLeft } from '../../lib/motion'

type FormState = 'idle' | 'submitting' | 'success'

export function Contact() {
  const prefersReduced = useReducedMotion()
  const [formState, setFormState] = useState<FormState>('idle')
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [fields, setFields] = useState({
    name: '',
    email: '',
    date: '',
    time: '',
    partySize: '2',
    message: '',
  })

  const validate = () => {
    const e: Record<string, string> = {}
    if (!fields.name.trim()) e.name = 'Proszę podać imię i nazwisko'
    if (!fields.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email))
      e.email = 'Podaj poprawny adres e-mail'
    if (!fields.date) e.date = 'Wybierz datę rezerwacji'
    if (!fields.time) e.time = 'Wybierz godzinę'
    return e
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFields((f) => ({ ...f, [name]: value }))
    if (errors[name]) setErrors((er) => { const n = { ...er }; delete n[name]; return n })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) { setErrors(errs); return }
    setFormState('submitting')
    setTimeout(() => setFormState('success'), 1800)
  }

  const input = (hasError?: boolean) =>
    `w-full border-b ${hasError ? 'border-red-400' : 'border-brd'} bg-transparent font-body text-body text-txt h-12 focus:border-acc outline-none transition-colors duration-150 placeholder:text-mut/55 px-0`

  return (
    <SectionWrapper id="kontakt" fullBleed className="bg-surf">
      <div className="max-w-[1400px] mx-auto grid lg:grid-cols-[44%_56%] min-h-[620px]">

        {/* Left — brand panel */}
        <motion.div
          className="relative bg-espresso overflow-hidden flex flex-col justify-between p-10 lg:p-16"
          variants={prefersReduced ? fadeIn : slideLeft}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.08 }}
        >
          {/* Watermark */}
          <div
            className="absolute inset-0 flex items-center justify-center pointer-events-none select-none"
            aria-hidden
          >
            <span
              className="font-display text-[7rem] lg:text-[9rem] text-cream whitespace-nowrap"
              style={{ opacity: 0.035, transform: 'rotate(-10deg)' }}
            >
              KEKS
            </span>
          </div>

          {/* Warm radial glow */}
          <div
            className="absolute bottom-0 left-0 w-full h-1/2 pointer-events-none"
            style={{
              background: 'radial-gradient(ellipse 80% 60% at 30% 100%, rgba(184,92,48,0.18) 0%, transparent 70%)',
            }}
            aria-hidden
          />

          <div className="relative z-10">
            <span className="on-dark-eyebrow border-l border-gold pl-3 mb-5 block">Kontakt & Rezerwacje</span>

            <h2 className="font-display text-display text-cream mb-10">
              <span className="block">Odwiedź nas</span>
              <span className="block italic text-acc-light">w Jaśle</span>
            </h2>

            <div className="flex flex-col gap-6">
              <ContactDetail icon={<MapPin size={15} className="text-acc mt-0.5 flex-shrink-0" />} label="Adres">
                <p className="font-body text-small text-cream/75">{CONTACT.address}</p>
              </ContactDetail>
              <ContactDetail icon={<Phone size={15} className="text-acc mt-0.5 flex-shrink-0" />} label="Telefon">
                <a href={`tel:${CONTACT.phone.replace(/\s/g, '')}`}
                  className="font-body text-small text-cream/75 hover:text-acc transition-colors">
                  {CONTACT.phone}
                </a>
              </ContactDetail>
              <ContactDetail icon={<Mail size={15} className="text-acc mt-0.5 flex-shrink-0" />} label="E-mail">
                <a href={`mailto:${CONTACT.email}`}
                  className="font-body text-small text-cream/75 hover:text-acc transition-colors">
                  {CONTACT.email}
                </a>
              </ContactDetail>
              <ContactDetail icon={<Clock size={15} className="text-acc mt-0.5 flex-shrink-0" />} label="Godziny otwarcia">
                {CONTACT.hours.map((h, i) => (
                  <p key={i} className="font-body text-small text-cream/75">
                    <span className="text-cream/75">{h.days}:</span> {h.time}
                  </p>
                ))}
              </ContactDetail>
            </div>
          </div>

          {/* Social */}
          <div className="relative z-10 flex items-center gap-5 border-t border-cream/10 pt-7 mt-10">
            <a href={CONTACT.social.facebook} target="_blank" rel="noopener noreferrer"
              className="text-cream/40 hover:text-acc transition-colors duration-150" aria-label="Facebook">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
              </svg>
            </a>
            <a href={CONTACT.social.instagram} target="_blank" rel="noopener noreferrer"
              className="text-cream/40 hover:text-acc transition-colors duration-150" aria-label="Instagram">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </a>
          </div>
        </motion.div>

        {/* Right — form */}
        <motion.div
          className="bg-surf p-10 lg:p-16"
          variants={prefersReduced ? fadeIn : fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.08 }}
          transition={{ delay: 0.18 }}
        >
          {formState === 'success' ? (
            <motion.div
              className="flex flex-col items-center justify-center h-full gap-6 text-center py-16"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.35 }}
            >
              <svg width="60" height="60" viewBox="0 0 64 64" fill="none" aria-hidden>
                <circle cx="32" cy="32" r="29" stroke="#B85C30" strokeWidth="1.5" opacity="0.4" />
                <circle cx="32" cy="32" r="29" stroke="#B85C30" strokeWidth="1.5" strokeDasharray="182" className="draw-check" />
                <path
                  d="M21 32l8 8 14-14"
                  stroke="#B85C30"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="draw-check"
                />
              </svg>
              <div>
                <p className="font-display text-title text-txt mb-2">
                  Dziękujemy, {fields.name.split(' ')[0]}!
                </p>
                <p className="font-body text-body text-mut max-w-[360px] leading-[1.75]">
                  Twoja rezerwacja została przyjęta. Skontaktujemy się z&nbsp;Tobą w&nbsp;ciągu 24&nbsp;godzin.
                </p>
              </div>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              <h3 className="font-display text-title text-txt mb-8">Zarezerwuj stolik</h3>

              <div className="grid sm:grid-cols-2 gap-6 mb-7">
                <div>
                  <label htmlFor="name" className="font-body text-small font-medium text-txt block mb-1">
                    Imię i nazwisko
                  </label>
                  <input
                    id="name" name="name" type="text"
                    value={fields.name} onChange={handleChange}
                    placeholder="Jan Kowalski" autoComplete="name"
                    className={input(!!errors.name)}
                  />
                  {errors.name && (
                    <motion.p className="font-body text-micro text-red-500 mt-1.5"
                      initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }}>
                      {errors.name}
                    </motion.p>
                  )}
                </div>
                <div>
                  <label htmlFor="email" className="font-body text-small font-medium text-txt block mb-1">
                    Adres e-mail
                  </label>
                  <input
                    id="email" name="email" type="email"
                    value={fields.email} onChange={handleChange}
                    placeholder="jan@example.com" autoComplete="email"
                    className={input(!!errors.email)}
                  />
                  {errors.email && (
                    <motion.p className="font-body text-micro text-red-500 mt-1.5"
                      initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }}>
                      {errors.email}
                    </motion.p>
                  )}
                </div>
              </div>

              <div className="grid sm:grid-cols-3 gap-6 mb-7">
                <div>
                  <label htmlFor="date" className="font-body text-small font-medium text-txt block mb-1">Data</label>
                  <input
                    id="date" name="date" type="date"
                    value={fields.date} onChange={handleChange}
                    className={input(!!errors.date)}
                  />
                  {errors.date && (
                    <motion.p className="font-body text-micro text-red-500 mt-1.5"
                      initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }}>
                      {errors.date}
                    </motion.p>
                  )}
                </div>
                <div>
                  <label htmlFor="time" className="font-body text-small font-medium text-txt block mb-1">Godzina</label>
                  <input
                    id="time" name="time" type="time"
                    value={fields.time} onChange={handleChange}
                    className={input(!!errors.time)}
                  />
                  {errors.time && (
                    <motion.p className="font-body text-micro text-red-500 mt-1.5"
                      initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }}>
                      {errors.time}
                    </motion.p>
                  )}
                </div>
                <div>
                  <label htmlFor="partySize" className="font-body text-small font-medium text-txt block mb-1">
                    Osoby
                  </label>
                  <select
                    id="partySize" name="partySize"
                    value={fields.partySize} onChange={handleChange}
                    className={`${input()} cursor-pointer`}
                    style={{ background: 'transparent' }}
                  >
                    {[1,2,3,4,5,6,7,8,9,10].map((n) => (
                      <option key={n} value={n} style={{ background: '#FAF7F2' }}>
                        {n} {n === 1 ? 'osoba' : n < 5 ? 'osoby' : 'osób'}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mb-8">
                <label htmlFor="message" className="font-body text-small font-medium text-txt block mb-1">
                  Uwagi specjalne
                </label>
                <textarea
                  id="message" name="message"
                  value={fields.message} onChange={handleChange}
                  placeholder="Alergie, okazja specjalna, preferencje miejsca..."
                  rows={3}
                  className={`${input()} h-auto pt-2 resize-none`}
                />
              </div>

              <button
                type="submit"
                disabled={formState === 'submitting'}
                className="group relative w-full h-[52px] bg-acc text-cream overflow-hidden font-display text-[1rem] tracking-[0.04em] rounded-btn flex items-center justify-center gap-3 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-acc focus-visible:ring-offset-2 disabled:opacity-65 disabled:cursor-not-allowed active:scale-[0.98]"
              >
                <span className="absolute inset-0 bg-[#C96535] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-[240ms] ease-out" aria-hidden />
                <span className="relative z-10 flex items-center gap-3">
                  {formState === 'submitting' ? (
                    <>
                      <div className="w-4 h-4 rounded-full border-2 border-cream/30 border-t-cream spin-loader" />
                      Wysyłanie...
                    </>
                  ) : (
                    'Wyślij Rezerwację'
                  )}
                </span>
              </button>

              <div className="mt-5 flex items-center justify-center gap-6 flex-wrap">
                <span className="flex items-center gap-1.5 text-mut">
                  <MessageSquare size={11} />
                  <span className="font-body text-micro">Odpowiadamy w 24 godziny</span>
                </span>
                <span className="flex items-center gap-1.5 text-mut">
                  <Lock size={11} />
                  <span className="font-body text-micro">Twoje dane są bezpieczne</span>
                </span>
              </div>
            </form>
          )}
        </motion.div>
      </div>
    </SectionWrapper>
  )
}

function ContactDetail({ icon, label, children }: { icon: React.ReactNode; label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-start gap-3">
      {icon}
      <div>
        <p className="font-body text-small font-medium text-cream/80 mb-0.5">{label}</p>
        {children}
      </div>
    </div>
  )
}
