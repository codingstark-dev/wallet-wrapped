import { useState } from 'react'
import { motion } from 'framer-motion'

interface Props {
  onSubmit: (wallet: string) => void
}

export default function WalletInput({ onSubmit }: Props) {
  const [value, setValue] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (value.trim().length > 40) {
      onSubmit(value.trim())
    }
  }

  return (
    <motion.div
      className="h-screen w-screen flex flex-col items-center justify-center px-6 bg-black"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.h1
        className="text-5xl md:text-7xl font-bold font-grotesk mb-4"
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        Wallet <span className="text-sol-purple">Wrapped</span>
      </motion.h1>

      <motion.p
        className="text-white/40 text-lg mb-12"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        2026
      </motion.p>

      <motion.form
        onSubmit={handleSubmit}
        className="w-full max-w-md"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.6 }}
      >
        <input
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Enter your Solana wallet..."
          className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-2xl text-white text-lg font-grotesk placeholder:text-white/20 outline-none transition-all focus:border-sol-purple focus:shadow-[0_0_0_2px_#9945FF]"
        />

        <button
          type="submit"
          disabled={value.trim().length < 44}
          className="w-full mt-4 px-6 py-4 bg-sol-purple rounded-2xl text-white text-lg font-bold font-grotesk transition-all hover:bg-sol-purple/80 disabled:opacity-30 disabled:cursor-not-allowed"
        >
          Unwrap 2026 →
        </button>

        <p className="text-white/20 text-sm text-center mt-6">
          No wallet connect needed. Read-only.
        </p>
      </motion.form>
    </motion.div>
  )
}
