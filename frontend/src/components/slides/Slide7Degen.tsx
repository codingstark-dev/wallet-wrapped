import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import type { WrappedStats } from '../../types'

interface Props {
  stats: WrappedStats
}

export default function Slide7Degen({ stats }: Props) {
  const [displayScore, setDisplayScore] = useState(0)

  useEffect(() => {
    const target = stats.degenScore
    const duration = 1500
    const start = performance.now()

    const animate = (now: number) => {
      const elapsed = now - start
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setDisplayScore(Math.round(eased * target))
      if (progress < 1) requestAnimationFrame(animate)
    }

    requestAnimationFrame(animate)
  }, [stats.degenScore])

  const BADGES = [
    '🦍 Ape In Artist',
    '🌙 Midnight Trader',
    '⚡ Speedrunner',
    '🔥 Gas Burner',
    '⛽ Gas Whale',
    '🩹 Rug Survivor',
    '💀 Rug Connoisseur',
  ]

  return (
    <div className="slide-container" style={{ color: '#9945FF' }}>
      <div
        className="absolute inset-0 opacity-20"
        style={{
          background: 'radial-gradient(circle at center, #9945FF 0%, #FF6B8A 50%, transparent 70%)',
        }}
      />

      <motion.p
        className="text-2xl text-white/40 mb-4 font-grotesk relative z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        DEGEN SCORE
      </motion.p>

      <motion.div
        className="relative z-10 mb-2"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 150, delay: 0.3 }}
      >
        <div
          className="w-40 h-40 rounded-full flex items-center justify-center border-4"
          style={{
            borderColor:
              displayScore >= 80
                ? '#FF3355'
                : displayScore >= 60
                  ? '#FF6B35'
                  : displayScore >= 40
                    ? '#FFD700'
                    : '#9945FF',
            boxShadow: `0 0 40px ${
              displayScore >= 80 ? '#FF3355' : displayScore >= 60 ? '#FF6B35' : '#9945FF'
            }40`,
          }}
        >
          <span className="text-5xl font-bold font-grotesk">{displayScore}</span>
        </div>
      </motion.div>

      <motion.h2
        className="text-2xl md:text-3xl font-bold text-center relative z-10"
        style={{
          background: 'linear-gradient(135deg, #9945FF, #FF6B8A)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
        }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
      >
        {stats.degenLevel}
      </motion.h2>

      <motion.div
        className="mt-8 flex flex-wrap gap-2 max-w-sm justify-center relative z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.0 }}
      >
        {BADGES.filter((_, i) => {
          if (i === 0 && stats.memeCoinsTraded >= 5) return true
          if (i === 3 && stats.totalGasSpentUSD > 50) return true
          if (i === 4 && stats.totalGasSpentUSD > 200) return true
          if (i === 5 && stats.rugsPulled >= 1) return true
          if (i === 6 && stats.rugsPulled >= 5) return true
          return false
        }).map((badge, i) => (
          <motion.span
            key={badge}
            className="px-3 py-1.5 rounded-full text-xs font-medium bg-white/5 border border-white/10"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.0 + i * 0.1 }}
          >
            {badge}
          </motion.span>
        ))}
      </motion.div>
    </div>
  )
}
