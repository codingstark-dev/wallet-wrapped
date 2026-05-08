import { useEffect, useState, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { SLIDE_COLORS, SLIDE_BG_TINTS } from '../types'

interface Props {
  children: ReactNode[]
  currentSlide: number
  totalSlides: number
  onPrev: () => void
  onNext: () => void
}

export default function SlideWrapper({ children, currentSlide, totalSlides, onPrev, onNext }: Props) {
  const [touchStart, setTouchStart] = useState(0)

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') onNext()
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') onPrev()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [onNext, onPrev])

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.touches[0].clientY)
  }

  const handleTouchEnd = (e: React.TouchEvent) => {
    const diff = touchStart - e.changedTouches[0].clientY
    if (Math.abs(diff) > 50) {
      if (diff > 0) onNext()
      else onPrev()
    }
  }

  const accentColor = SLIDE_COLORS[currentSlide] ?? '#9945FF'
  const bgTint = SLIDE_BG_TINTS[currentSlide] ?? 'rgba(153, 69, 255, 0.05)'

  return (
    <div
      className="h-screen w-screen overflow-hidden relative bg-black"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div
        className="absolute inset-0 transition-colors duration-700"
        style={{ backgroundColor: bgTint }}
      />

      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -40 }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
          className="absolute inset-0"
        >
          {children[currentSlide]}
        </motion.div>
      </AnimatePresence>

      <div className="absolute bottom-8 left-0 right-0 flex flex-col items-center gap-3">
        <div className="slide-dots">
          {Array.from({ length: totalSlides }, (_, i) => (
            <div
              key={i}
              className={`slide-dot ${i === currentSlide ? 'active' : ''}`}
              style={{
                backgroundColor: i === currentSlide ? accentColor : 'rgba(255,255,255,0.2)',
                width: i === currentSlide ? '1.5rem' : '0.5rem',
              }}
            />
          ))}
        </div>
        <p className="text-white/30 text-xs font-grotesk">
          {currentSlide + 1} / {totalSlides}
        </p>
      </div>
    </div>
  )
}
