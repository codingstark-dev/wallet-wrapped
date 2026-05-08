import { motion } from 'framer-motion'
import type { WrappedStats } from '../../types'

interface Props {
  stats: WrappedStats
}

const PROTOCOL_LOGOS: Record<string, string> = {
  Jupiter: '🪐',
  Raydium: '💧',
  'Magic Eden': '🖼️',
  'Pump.fun': '🎰',
  Orca: '🐋',
  Sanctum: '🏛️',
  OpenBook: '📖',
  'Solana DEX': '⚡',
}

export default function Slide6Protocol({ stats }: Props) {
  const totalSwaps = Object.values(stats.protocolBreakdown).reduce((a, b) => a + b, 0)
  const topProtocol = stats.mostUsedProtocol
  const topPercent = totalSwaps > 0
    ? Math.round(((stats.protocolBreakdown[topProtocol] ?? 0) / totalSwaps) * 100)
    : 0

  return (
    <div className="slide-container" style={{ color: '#00D4FF' }}>
      <motion.span
        className="text-8xl mb-4"
        initial={{ scale: 0, rotate: -10 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: 'spring', delay: 0.2 }}
      >
        {PROTOCOL_LOGOS[topProtocol] ?? '🔄'}
      </motion.span>

      <motion.h2
        className="text-3xl md:text-5xl font-bold text-center"
        style={{ color: '#00D4FF' }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        {topProtocol}
      </motion.h2>

      <motion.p
        className="stat-label"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
      >
        your most trusted protocol
      </motion.p>

      <motion.p
        className="stat-subtext"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9 }}
      >
        {topPercent}% of your swaps went through here
      </motion.p>

      {Object.keys(stats.protocolBreakdown).length > 1 && (
        <motion.div
          className="mt-8 flex flex-wrap gap-2 max-w-md justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1 }}
        >
          {Object.entries(stats.protocolBreakdown)
            .sort(([, a], [, b]) => b - a)
            .slice(0, 5)
            .map(([name, count]) => (
              <span
                key={name}
                className="px-3 py-1.5 rounded-full text-xs font-medium"
                style={{
                  backgroundColor: 'rgba(0,212,255,0.1)',
                  border: '1px solid rgba(0,212,255,0.2)',
                }}
              >
                {PROTOCOL_LOGOS[name] ?? '🔹'} {name}: {count}
              </span>
            ))}
        </motion.div>
      )}
    </div>
  )
}
