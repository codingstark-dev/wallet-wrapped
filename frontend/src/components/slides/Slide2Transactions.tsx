import { motion } from 'framer-motion'
import type { WrappedStats } from '../../types'

interface Props {
  stats: WrappedStats
}

export default function Slide2Transactions({ stats }: Props) {
  const perDay = Math.round(stats.totalTransactions / 365)

  return (
    <div className="slide-container" style={{ color: '#00FFA3' }}>
      <motion.div
        className="stat-number"
        style={{ color: '#00FFA3' }}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 100, delay: 0.2 }}
      >
        {stats.totalTransactions.toLocaleString()}
      </motion.div>

      <motion.p
        className="stat-label"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        transactions made in 2026
      </motion.p>

      <motion.p
        className="stat-subtext"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
      >
        That's ~{perDay} per day on average
      </motion.p>

      <motion.div
        className="mt-8 flex gap-1 items-end h-24"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        {Array.from({ length: 12 }, (_, i) => {
          const height = 20 + Math.random() * 80
          const active = i <= stats.totalTransactions % 12
          return (
            <div
              key={i}
              className="w-4 rounded-t transition-all duration-500"
              style={{
                height: `${height}%`,
                backgroundColor: active ? '#00FFA3' : 'rgba(0,255,163,0.15)',
              }}
            />
          )
        })}
      </motion.div>

      <motion.p
        className="text-white/20 text-xs mt-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
      >
        Jan ──────────────────────────── Dec
      </motion.p>
    </div>
  )
}
