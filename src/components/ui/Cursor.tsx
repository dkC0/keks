import React, { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export function Cursor() {
  const [isPointer, setIsPointer] = useState(false)
  const [isImage, setIsImage] = useState(false)
  const [isVisible, setIsVisible] = useState(false)

  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)

  const x = useSpring(rawX, { stiffness: 400, damping: 40 })
  const y = useSpring(rawY, { stiffness: 400, damping: 40 })

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      rawX.set(e.clientX - 14)
      rawY.set(e.clientY - 14)
      if (!isVisible) setIsVisible(true)
    }
    const onLeave = () => setIsVisible(false)
    const onEnter = () => setIsVisible(true)

    window.addEventListener('mousemove', onMove)
    document.documentElement.addEventListener('mouseleave', onLeave)
    document.documentElement.addEventListener('mouseenter', onEnter)

    const checkTarget = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      const hoverable = target.closest('a, button, [data-cursor="pointer"]')
      const imageEl = target.closest('[data-cursor="image"]')
      setIsPointer(!!hoverable)
      setIsImage(!!imageEl)
    }
    window.addEventListener('mousemove', checkTarget)

    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mousemove', checkTarget)
      document.documentElement.removeEventListener('mouseleave', onLeave)
      document.documentElement.removeEventListener('mouseenter', onEnter)
    }
  }, [rawX, rawY, isVisible])

  return (
    <motion.div
      className="fixed top-0 left-0 z-[9999] pointer-events-none"
      style={{ x, y }}
      animate={{
        scale: isImage ? 3 : isPointer ? 2.2 : 1,
        opacity: isVisible ? 1 : 0,
      }}
      transition={{ scale: { duration: 0.2 }, opacity: { duration: 0.15 } }}
    >
      <div
        className="w-7 h-7 rounded-full mix-blend-difference"
        style={{ background: 'rgba(184, 92, 48, 0.55)' }}
      />
      {isImage && (
        <span
          className="absolute inset-0 flex items-center justify-center text-[5px] font-body text-bg font-medium tracking-widest uppercase"
          style={{ mixBlendMode: 'normal' }}
        >
          Otwórz
        </span>
      )}
    </motion.div>
  )
}
