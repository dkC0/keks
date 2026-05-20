import React, { Suspense, lazy } from 'react'
import { ScrollProgress } from './components/ui/ScrollProgress'
import { Cursor } from './components/ui/Cursor'
import { Navigation } from './components/sections/Navigation'
import { Hero } from './components/sections/Hero'
import { Marquee } from './components/sections/Marquee'

const About        = lazy(() => import('./components/sections/About').then((m)        => ({ default: m.About })))
const Services     = lazy(() => import('./components/sections/Services').then((m)     => ({ default: m.Services })))
const Menu         = lazy(() => import('./components/sections/Menu').then((m)         => ({ default: m.Menu })))
const Gallery      = lazy(() => import('./components/sections/Gallery').then((m)      => ({ default: m.Gallery })))
const Testimonials = lazy(() => import('./components/sections/Testimonials').then((m) => ({ default: m.Testimonials })))
const Contact      = lazy(() => import('./components/sections/Contact').then((m)      => ({ default: m.Contact })))
const Footer       = lazy(() => import('./components/sections/Footer').then((m)       => ({ default: m.Footer })))

function SectionFallback({ dark = false }: { dark?: boolean }) {
  return (
    <div
      className="h-[200px]"
      style={{ background: dark ? '#18100A' : '#F2E8D6' }}
      aria-hidden
    />
  )
}

export default function App() {
  return (
    <>
      {/* Custom cursor — desktop pointer:fine only */}
      <div className="[@media(pointer:fine)]:block hidden">
        <Cursor />
      </div>

      <ScrollProgress />
      <Navigation />

      <main>
        <Hero />
        <Marquee />

        <Suspense fallback={<SectionFallback />}>
          <About />
        </Suspense>

        <Suspense fallback={<SectionFallback />}>
          <Services />
        </Suspense>

        <Suspense fallback={<SectionFallback />}>
          <Menu />
        </Suspense>

        <Suspense fallback={<SectionFallback />}>
          <Gallery />
        </Suspense>

        <Suspense fallback={<SectionFallback dark />}>
          <Testimonials />
        </Suspense>

        <Suspense fallback={<SectionFallback />}>
          <Contact />
        </Suspense>
      </main>

      <Suspense fallback={<SectionFallback dark />}>
        <Footer />
      </Suspense>
    </>
  )
}
