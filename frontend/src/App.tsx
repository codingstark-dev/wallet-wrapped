import { useState, useCallback } from 'react'
import { AnimatePresence } from 'framer-motion'
import WalletInput from './components/WalletInput'
import LoadingScreen from './components/LoadingScreen'
import SlideWrapper from './components/SlideWrapper'
import Slide1Intro from './components/slides/Slide1Intro'
import Slide2Transactions from './components/slides/Slide2Transactions'
import Slide3Gas from './components/slides/Slide3Gas'
import Slide4Win from './components/slides/Slide4Win'
import Slide5Loss from './components/slides/Slide5Loss'
import Slide6Protocol from './components/slides/Slide6Protocol'
import Slide7Degen from './components/slides/Slide7Degen'
import Slide8Share from './components/slides/Slide8Share'
import { useWrapped } from './hooks/useWrapped'

type Phase = 'input' | 'loading' | 'slides'

export default function App() {
  const [phase, setPhase] = useState<Phase>('input')
  const [wallet, setWallet] = useState('')
  const [slide, setSlide] = useState(0)

  const { data, isLoading, isError, error } = useWrapped(wallet)

  const handleWalletSubmit = (addr: string) => {
    setWallet(addr)
    setSlide(0)
    setPhase('loading')
  }

  const handleReset = () => {
    setPhase('input')
    setWallet('')
    setSlide(0)
  }

  const handlePrev = useCallback(() => {
    setSlide((s) => Math.max(0, s - 1))
  }, [])

  const handleNext = useCallback(() => {
    setSlide((s) => Math.min(7, s + 1))
  }, [])

  if (isError && phase === 'loading') {
    return (
      <div className="h-screen w-screen flex flex-col items-center justify-center bg-black text-white font-grotesk">
        <p className="text-2xl text-sol-red mb-4">Something went wrong</p>
        <p className="text-white/40 mb-8">
          {error instanceof Error ? error.message : 'Failed to fetch wallet data'}
        </p>
        <button
          onClick={handleReset}
          className="px-6 py-3 bg-white/10 rounded-xl hover:bg-white/20 transition-colors"
        >
          Try another wallet
        </button>
      </div>
    )
  }

  if (isLoading === false && data && phase === 'loading') {
    setPhase('slides')
  }

  if (phase === 'slides' && data) {
    const stats = data.stats
    const slides = [
      <Slide1Intro key="s1" wallet={wallet} stats={stats} />,
      <Slide2Transactions key="s2" stats={stats} />,
      <Slide3Gas key="s3" stats={stats} />,
      <Slide4Win key="s4" stats={stats} />,
      <Slide5Loss key="s5" stats={stats} />,
      <Slide6Protocol key="s6" stats={stats} />,
      <Slide7Degen key="s7" stats={stats} />,
      <Slide8Share key="s8" stats={stats} onReset={handleReset} />,
    ]

    return (
      <SlideWrapper
        currentSlide={slide}
        totalSlides={8}
        onPrev={handlePrev}
        onNext={handleNext}
      >
        {slides}
      </SlideWrapper>
    )
  }

  return (
    <AnimatePresence mode="wait">
      {phase === 'input' && (
        <WalletInput key="input" onSubmit={handleWalletSubmit} />
      )}
      {phase === 'loading' && (
        <LoadingScreen key="loading" />
      )}
    </AnimatePresence>
  )
}
