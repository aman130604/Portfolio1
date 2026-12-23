import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

function CustomCursor() {
  const [enabled, setEnabled] = useState(false)
  const [variant, setVariant] = useState('default')
  const [visible, setVisible] = useState(false)

  const mouseX = useMotionValue(-100)
  const mouseY = useMotionValue(-100)

  const springConfig = { damping: 28, stiffness: 380, mass: 0.45 }
  const cursorX = useSpring(mouseX, springConfig)
  const cursorY = useSpring(mouseY, springConfig)

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)')
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

    const checkEnabled = () => {
      setEnabled(finePointer.matches && !reducedMotion.matches)
    }

    checkEnabled()
    finePointer.addEventListener('change', checkEnabled)
    reducedMotion.addEventListener('change', checkEnabled)

    return () => {
      finePointer.removeEventListener('change', checkEnabled)
      reducedMotion.removeEventListener('change', checkEnabled)
    }
  }, [])

  useEffect(() => {
    if (!enabled) return undefined

    const handleMove = (e) => {
      mouseX.set(e.clientX)
      mouseY.set(e.clientY)
      if (!visible) setVisible(true)

      const target = e.target
      if (target instanceof Element) {
        if (target.closest('[data-cursor="view"]')) {
          setVariant('view')
        } else if (target.closest('a, button, [role="button"], [data-cursor="hover"]')) {
          setVariant('hover')
        } else {
          setVariant('default')
        }
      }
    }

    const handleLeave = () => setVisible(false)
    const handleEnter = () => setVisible(true)

    window.addEventListener('mousemove', handleMove, { passive: true })
    document.addEventListener('mouseleave', handleLeave)
    document.addEventListener('mouseenter', handleEnter)

    return () => {
      window.removeEventListener('mousemove', handleMove)
      document.removeEventListener('mouseleave', handleLeave)
      document.removeEventListener('mouseenter', handleEnter)
    }
  }, [enabled, mouseX, mouseY, visible])

  if (!enabled) return null

  const sizeMap = {
    default: 12,
    hover: 34,
    view: 82,
  }

  const size = sizeMap[variant]

  return (
    <motion.div
      className={`custom-cursor custom-cursor--${variant}`}
      aria-hidden="true"
      style={{
        x: cursorX,
        y: cursorY,
      }}
      animate={{
        width: size,
        height: size,
        opacity: visible ? 1 : 0,
        marginLeft: -size / 2,
        marginTop: -size / 2,
      }}
      transition={{
        type: 'spring',
        stiffness: 420,
        damping: 30,
        mass: 0.4,
      }}
    >
      {variant === 'view' && (
        <motion.span
          className="custom-cursor__label"
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.7 }}
          transition={{ duration: 0.16 }}
        >
          VIEW
        </motion.span>
      )}
    </motion.div>
  )
}

export default CustomCursor
