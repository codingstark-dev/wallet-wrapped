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

export interface GasStats {
  totalGasSOL: number
  totalGasUSD: number
  txCount: number
}

export interface TradeStats {
  biggestWin: { usd: number; token: string }
  biggestLoss: { usd: number; token: string }
  totalVolumeUSD: number
  protocols: { name: string; count: number }[]
  rugsPulled: number
  memeCoinsTraded: number
}

export interface DegenStats {
  score: number
  level: string
  badges: string[]
}

export const KNOWN_PROTOCOLS: Record<string, string> = {
  JUP4Fb2cqiRUcaTHdrPC8h2gNsA2ETXiPDD33WcGuJB: 'Jupiter',
  '675kPX9MHTjS2zt1qfr1NYHuzeLXfQM9H24wFSUt1Mp8': 'Raydium',
  M2mx93ekt1fmXSVkTrUL9xVFHkmME8HTUi5Cyc5aF7K: 'Magic Eden',
  '6EF8rrecthR5Dkzon8Nwu78hRvfCKubJ14M5uBEwF6P': 'Pump.fun',
  whirLbMiicVdio4qvUfM5KAg6Ct8VwpYzGff3uctyCc: 'Orca',
  PSwyJeCcgGrSNcwJMYVWVjqfBJQ9CEqQ6qpNY2KZQaE: 'Sanctum',
  opnb2LAfJYbRMAHHvqjCwQxanZn7ReEHp1k81EohpZb: 'OpenBook',
}

export const SOL_USD_PRICE = 150
