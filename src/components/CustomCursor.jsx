import { useEffect, useState } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'

/**
 * Custom royal-blue dot cursor that smoothly follows the pointer and scales up
 * over interactive targets. Disabled on touch devices or when reduced motion is active.
 */
export default function CustomCursor() {
  const prefersReduced = useReducedMotion()
  const isFinePointer =
    typeof window !== 'undefined' &&
    window.matchMedia('(pointer: fine) and (hover: hover)').matches
  const enabled = Boolean(!prefersReduced && isFinePointer)

  const [visible, setVisible] = useState(false)
  const [hoveringInteractive, setHoveringInteractive] = useState(false)

  const cursorX = useMotionValue(-100)
  const cursorY = useMotionValue(-100)
  const smoothX = useSpring(cursorX, { stiffness: 500, damping: 36, mass: 0.35 })
  const smoothY = useSpring(cursorY, { stiffness: 500, damping: 36, mass: 0.35 })

  useEffect(() => {
    if (!enabled) return
    document.documentElement.classList.add('custom-cursor-active')

    const interactiveSelector = 'a, button, [role="button"], input, textarea, [data-cursor="pointer"]'

    const handleMove = (e) => {
      cursorX.set(e.clientX)
      cursorY.set(e.clientY)
      setVisible(true)
      const target = e.target?.closest?.(interactiveSelector)
      setHoveringInteractive(Boolean(target))
    }

    const handleLeave = () => setVisible(false)
    const handleEnter = () => setVisible(true)

    window.addEventListener('mousemove', handleMove, { passive: true })
    document.addEventListener('mouseleave', handleLeave)
    document.addEventListener('mouseenter', handleEnter)

    return () => {
      document.documentElement.classList.remove('custom-cursor-active')
      window.removeEventListener('mousemove', handleMove)
      document.removeEventListener('mouseleave', handleLeave)
      document.removeEventListener('mouseenter', handleEnter)
    }
  }, [enabled, cursorX, cursorY])

  if (!enabled) return null

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[100] -translate-x-1/2 -translate-y-1/2 rounded-full"
      style={{
        x: smoothX,
        y: smoothY,
      }}
      animate={{
        opacity: visible ? 1 : 0,
        width: hoveringInteractive ? 36 : 14,
        height: hoveringInteractive ? 36 : 14,
        backgroundColor: hoveringInteractive ? 'rgba(30, 79, 216, 0.16)' : '#1E4FD8',
        borderWidth: hoveringInteractive ? 2 : 0,
        borderColor: '#1E4FD8',
      }}
      transition={{ duration: 0.18, ease: 'easeOut' }}
    />
  )
}
