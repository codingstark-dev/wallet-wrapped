import { motion } from 'framer-motion'
import type { WrappedStats } from '../../types'

interface Props {
  stats: WrappedStats
}

export default function Slide3Gas({ stats }: Props) {
  const coffees = Math.round(stats.totalGasSpentUSD / 3.5)

  return (
    <div className="slide-container" style={{ color: '#FF6B35' }}>
      <motion.span
        className="text-8xl mb-4"
        initial={{ scale: 0, rotate: -20 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: 'spring', delay: 0.2 }}
      >
        🔥
      </motion.span>

      <motion.div
        className="stat-number"
        style={{ color: '#FF6B35' }}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 100, delay: 0.4 }}
      >
        ${stats.totalGasSpentUSD.toLocaleString()}
      </motion.div>

      <motion.p
        className="stat-label"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
      >
        burned on gas fees
      </motion.p>

      <motion.p
        className="stat-subtext"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9 }}
      >
        You could've bought {coffees.toLocaleString()} coffees instead.
      </motion.p>

      <motion.div
        className="mt-8 w-full max-w-md"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
      >
        <div className="h-2 bg-white/10 rounded-full overflow-hidden">
          <motion.div
            className="h-full rounded-full"
            style={{ backgroundColor: '#FF6B35' }}
            initial={{ width: 0 }}
            animate={{ width: `${Math.min(stats.totalGasSpentUSD / 3, 100)}%` }}
            transition={{ delay: 1.4, duration: 1 }}
          />
        </div>
        <p className="text-white/20 text-xs mt-2">Gas efficiency meter</p>
      </motion.div>
    </div>
  )
}
