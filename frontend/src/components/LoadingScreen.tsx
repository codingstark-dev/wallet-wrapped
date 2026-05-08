import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

const MESSAGES = [
  'Digging through your transactions...',
  'Counting your losses...',
  'Calculating your degen score...',
  'Judging you silently...',
]

export default function LoadingScreen() {
  const [idx, setIdx] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setIdx((i) => (i + 1) % MESSAGES.length)
    }, 800)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="h-screen w-screen flex flex-col items-center justify-center bg-black">
      <div className="relative mb-12">
        <div className="w-20 h-20 rounded-full border-2 border-sol-purple/20 flex items-center justify-center">
          <motion.div
            className="absolute inset-0 rounded-full border-t-2 border-sol-purple"
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
          />
          <span className="text-3xl">🪙</span>
        </div>
      </div>

      <motion.p
        key={idx}
        className="text-white/60 text-xl font-grotesk"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
      >
        {MESSAGES[idx]}
      </motion.p>
    </div>
  )
}
