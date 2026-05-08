export interface WrappedStats {
  totalTransactions: number
  totalGasSpentSOL: number
  totalGasSpentUSD: number
  biggestWinUSD: number
  biggestWinToken: string
  biggestLossUSD: number
  biggestLossToken: string
  mostUsedProtocol: string
  memeCoinsTraded: number
  degenScore: number
  degenLevel: string
  firstTxDate: string
  totalVolumeUSD: number
  longestHoldDays: number
  rugsPulled: number
  protocolBreakdown: Record<string, number>
}

export interface WrappedResponse {
  wallet: string
  year: number
  stats: WrappedStats
  roast: string | null
  compliment: string | null
}

export const SLIDE_COLORS: Record<number, string> = {
  0: '#9945FF',
  1: '#00FFA3',
  2: '#FF6B35',
  3: '#FFD700',
  4: '#FF3355',
  5: '#00D4FF',
  6: '#9945FF',
  7: '#FFFFFF',
}

export const SLIDE_BG_TINTS: Record<number, string> = {
  0: 'rgba(153, 69, 255, 0.05)',
  1: 'rgba(0, 255, 163, 0.05)',
  2: 'rgba(255, 107, 53, 0.05)',
  3: 'rgba(255, 215, 0, 0.05)',
  4: 'rgba(255, 51, 85, 0.05)',
  5: 'rgba(0, 212, 255, 0.05)',
  6: 'rgba(153, 69, 255, 0.08)',
  7: 'rgba(255, 255, 255, 0.05)',
}
