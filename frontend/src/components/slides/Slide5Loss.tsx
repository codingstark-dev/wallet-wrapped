import { motion } from 'framer-motion'
import type { WrappedStats } from '../../types'

interface Props {
  stats: WrappedStats
}

function RainDrop({ delay, left }: { delay: number; left: number }) {
  return (
    <motion.div
      className="absolute top-0 w-px bg-[#FF3355]/40"
      style={{ left: `${left}%`, height: '3rem' }}
      animate={{ y: ['-10vh', '110vh'], opacity: [1, 0] }}
      transition={{ duration: 1.5 + Math.random(), delay, repeat: Infinity, ease: 'linear' }}
    />
  )
}

export default function Slide5Loss({ stats }: Props) {
  const drops = Array.from({ length: 30 }, (_, i) => ({
    delay: i * 0.15,
    left: Math.random() * 100,
  }))

  return (
    <div className="slide-container overflow-hidden" style={{ color: '#FF3355' }}>
      {drops.map((d, i) => (
        <RainDrop key={i} delay={d.delay} left={d.left} />
      ))}

      <motion.span
        className="text-8xl mb-4 relative z-10"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', delay: 0.2 }}
      >
        😭
      </motion.span>

      <motion.div
        className="stat-number relative z-10"
        style={{ color: '#FF3355' }}
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 80, delay: 0.4 }}
      >
        -${stats.biggestLossUSD.toLocaleString()}
      </motion.div>

      <motion.p
        className="stat-label relative z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
      >
        your biggest single trade loss
      </motion.p>

      {stats.biggestLossToken && (
        <motion.p
          className="stat-subtext relative z-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
        >
          Token: ${stats.biggestLossToken}. Happens to the best of us.
        </motion.p>
      )}
    </div>
  )
}
