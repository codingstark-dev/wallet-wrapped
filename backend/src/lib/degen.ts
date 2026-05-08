import type { DegenStats } from '../types'

const DEGEN_LEVELS = [
  { min: 0, level: 'Normie 😐' },
  { min: 21, level: 'Casual Degen 🙂' },
  { min: 41, level: 'Level 3 Degen 🤙' },
  { min: 61, level: 'Full Send Chad 🚀' },
  { min: 81, level: 'Regarded Legend 🧠💀' },
] as const

export function calculateDegenScore(
  memeCoinsTraded: number,
  rugsPulled: number,
  lateNightTrades: number,
  quickFlips: number,
  totalGasUSD: number
): DegenStats {
  let score = 0
  const badges: string[] = []

  score += Math.min(memeCoinsTraded * 10, 40)
  if (memeCoinsTraded >= 5) badges.push('🦍 Ape In Artist')

  score += rugsPulled * 5
  if (rugsPulled >= 1) badges.push('🩹 Rug Survivor')
  if (rugsPulled >= 5) badges.push('💀 Rug Connoisseur')

  if (lateNightTrades > 5) {
    score += 20
    badges.push('🌙 Midnight Trader')
  }

  if (quickFlips > 0) {
    score += Math.min(quickFlips * 5, 15)
    badges.push('⚡ Speedrunner')
  }

  if (totalGasUSD > 50) {
    score += 10
    badges.push('🔥 Gas Burner')
  }
  if (totalGasUSD > 200) {
    badges.push('⛽ Gas Whale')
  }

  score = Math.min(score, 100)

  const level = DEGEN_LEVELS.filter(t => score >= t.min).at(-1)?.level ?? DEGEN_LEVELS[0].level

  return { score, level, badges }
}
