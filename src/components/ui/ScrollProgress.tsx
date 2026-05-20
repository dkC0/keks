import React from 'react'
import { motion, useScroll } from 'framer-motion'

export function ScrollProgress() {
  const { scrollYProgress } = useScroll()

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-[2px] bg-acc z-[100] origin-left"
      style={{ scaleX: scrollYProgress, transformOrigin: 'left' }}
    />
  )
}
