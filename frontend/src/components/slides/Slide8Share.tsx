import { motion } from 'framer-motion'
import type { WrappedStats } from '../../types'

interface Props {
  stats: WrappedStats
  onReset: () => void
}

export default function Slide8Share({ stats, onReset }: Props) {
  const text = `My 2026 Solana Wrapped 🪙 I spent $${stats.totalGasSpentUSD} on gas, my degen score is ${stats.degenScore}/100. What's yours?`
  const url = encodeURIComponent(window.location.origin)
  const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${url}`

  return (
    <div className="slide-container bg-black">
      <motion.p
        className="text-2xl text-white/60 mb-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        That was your 2026
      </motion.p>

      <motion.h1
        className="text-4xl md:text-5xl font-bold mb-12 text-white"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, type: 'spring' }}
      >
        on Solana.
      </motion.h1>

      <motion.a
        href={twitterUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="px-8 py-4 bg-white text-black rounded-2xl text-lg font-bold font-grotesk hover:bg-white/90 transition-all flex items-center gap-2"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        Share on X 🐦
      </motion.a>

      <motion.button
        onClick={onReset}
        className="mt-6 text-white/30 hover:text-white/60 text-sm font-grotesk transition-colors"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1 }}
      >
        Check another wallet →
      </motion.button>
    </div>
  )
}
