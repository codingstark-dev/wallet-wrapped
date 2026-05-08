import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import type { WrappedStats } from '../../types'

declare global {
  interface Window {
    confetti?: (options: unknown) => void
  }
}

interface Props {
  stats: WrappedStats
}

export default function Slide4Win({ stats }: Props) {
  const fired = useRef(false)

  useEffect(() => {
    if (fired.current) return
    fired.current = true

    import('canvas-confetti').then((confetti) => {
      const fn = confetti.default
      fn({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#FFD700', '#FFD700', '#FFF8DC'],
      })
    })
  }, [])

  return (
    <div className="slide-container" style={{ color: '#FFD700' }}>
      <motion.span
        className="text-8xl mb-4"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', delay: 0.2 }}
      >
        🏆
      </motion.span>

      <motion.div
        className="stat-number"
        style={{ color: '#FFD700' }}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 100, delay: 0.4 }}
      >
        +${stats.biggestWinUSD.toLocaleString()}
      </motion.div>

      <motion.p
        className="stat-label"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
      >
        your biggest single trade gain
      </motion.p>

      {stats.biggestWinToken && (
        <motion.p
          className="stat-subtext"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
        >
          Token: ${stats.biggestWinToken}
        </motion.p>
      )}
    </div>
  )
}
