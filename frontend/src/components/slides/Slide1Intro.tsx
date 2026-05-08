import { motion } from 'framer-motion'
import type { WrappedStats } from '../../types'

interface Props {
  wallet: string
  stats: WrappedStats
}

export default function Slide1Intro({ wallet, stats: _stats }: Props) {
  const short = `${wallet.slice(0, 4)}...${wallet.slice(-4)}`

  return (
    <div className="slide-container" style={{ color: '#9945FF' }}>
      <motion.div
        className="absolute inset-0 opacity-10 flex items-center justify-center"
        animate={{ scale: [1, 1.1, 1], rotate: [0, 5, 0] }}
        transition={{ duration: 4, repeat: Infinity }}
      >
        <span className="text-[30rem]">🪙</span>
      </motion.div>

      <motion.p
        className="text-2xl text-white/60 mb-4 font-grotesk"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        Your 2026
      </motion.p>

      <motion.h1
        className="stat-number text-center leading-tight"
        style={{ color: '#9945FF', fontSize: 'clamp(2rem, 8vw, 6rem)' }}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5, type: 'spring' }}
      >
        {short}'s
        <br />
        Wrapped
      </motion.h1>

      <motion.p
        className="stat-label text-center max-w-md"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
      >
        Here's everything your wallet got up to on Solana this year.
      </motion.p>
    </div>
  )
}
