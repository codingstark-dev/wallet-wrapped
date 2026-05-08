import {
  getSignaturesForAddress,
  getTransaction,
  YEAR_2026_START,
  YEAR_2026_END,
} from './solana-rpc'
import type { TradeStats } from '../types'
import { KNOWN_PROTOCOLS, SOL_USD_PRICE } from '../types'

export async function getTradeStats(wallet: string): Promise<TradeStats> {
  const signatures = await getSignaturesForAddress(wallet, 1000)

  const protocolCounts: Record<string, number> = {}
  let biggestWin = { usd: 0, token: '' }
  let biggestLoss = { usd: 0, token: '' }
  let totalVolumeUSD = 0
  let rugsPulled = 0
  let memeCoinsTraded = 0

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
      if (result.status !== 'fulfilled' || !result.value) continue
      const tx = result.value
      const meta = tx.meta
      const message = tx.transaction?.message

      if (!meta || !message) continue

      const accountKeys = message.accountKeys
      const programIds = new Set<string>()

      for (const key of accountKeys) {
        if (KNOWN_PROTOCOLS[key]) {
          programIds.add(key)
        }
      }

      if (message.instructions) {
        for (const ix of message.instructions) {
          if (KNOWN_PROTOCOLS[ix.programId]) {
            programIds.add(ix.programId)
          }
        }
      }

      if (meta.innerInstructions) {
        for (const inner of meta.innerInstructions) {
          for (const ix of inner.instructions) {
            if (KNOWN_PROTOCOLS[ix.programId]) {
              programIds.add(ix.programId)
            }
          }
        }
      }

      for (const pid of programIds) {
        const name = KNOWN_PROTOCOLS[pid]
        if (name) {
          protocolCounts[name] = (protocolCounts[name] ?? 0) + 1
        }
      }

      if (programIds.has('6EF8rrecthR5Dkzon8Nwu78hRvfCKubJ14M5uBEwF6P')) {
        memeCoinsTraded++
      }

      if (meta.preBalances && meta.postBalances) {
        const userIndex = accountKeys.indexOf(wallet)
        if (userIndex !== -1 && userIndex < meta.preBalances.length) {
          const preBalance = meta.preBalances[userIndex] ?? 0
          const postBalance = meta.postBalances[userIndex] ?? 0
          const solDiff = (postBalance - preBalance) / 1_000_000_000

          const feeSol = (meta.fee ?? 0) / 1_000_000_000
          const netDiff = solDiff + feeSol

          const usdDiff = Math.round(Math.abs(netDiff) * SOL_USD_PRICE)

          if (netDiff > 0.01) {
            totalVolumeUSD += usdDiff
            if (usdDiff > biggestWin.usd) {
              biggestWin = { usd: usdDiff, token: 'SOL' }
            }
          } else if (netDiff < -0.01) {
            totalVolumeUSD += usdDiff
            if (Math.abs(netDiff) * SOL_USD_PRICE > biggestLoss.usd) {
              biggestLoss = { usd: Math.round(Math.abs(netDiff) * SOL_USD_PRICE), token: 'SOL' }
            }
          }

          if (postBalance < 1000 && programIds.has('6EF8rrecthR5Dkzon8Nwu78hRvfCKubJ14M5uBEwF6P')) {
            rugsPulled++
          }
        }
      }
    }
  }

  const protocols = Object.entries(protocolCounts)
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count)

  return {
    biggestWin,
    biggestLoss,
    totalVolumeUSD,
    protocols,
    rugsPulled,
    memeCoinsTraded,
  }
}
