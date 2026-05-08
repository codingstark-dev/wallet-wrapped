import {
  getSignaturesForAddress,
  getTransaction,
  YEAR_2026_START,
  YEAR_2026_END,
} from './solana-rpc'
import type { GasStats } from '../types'
import { SOL_USD_PRICE } from '../types'

export async function getGasStats(wallet: string): Promise<GasStats> {
  const signatures = await getSignaturesForAddress(wallet, 1000)

  let totalGasLamports = 0
  let txCount2026 = 0

  const batchSize = 50
  for (let i = 0; i < signatures.length; i += batchSize) {
    const batch = signatures.slice(i, i + batchSize)
    const txs = await Promise.allSettled(
      batch
        .filter((sig) => {
          if (!sig.blockTime) return false
          return sig.blockTime >= YEAR_2026_START && sig.blockTime <= YEAR_2026_END
        })
        .map((sig) => getTransaction(sig.signature))
    )

    for (const result of txs) {
      if (result.status === 'fulfilled' && result.value) {
        txCount2026++
        totalGasLamports += result.value.meta?.fee ?? 0
      }
    }
  }

  const totalGasSOL = totalGasLamports / 1_000_000_000
  const totalGasUSD = Math.round(totalGasSOL * SOL_USD_PRICE)

  return { totalGasSOL: Math.round(totalGasSOL * 1e6) / 1e6, totalGasUSD, txCount: txCount2026 }
}
