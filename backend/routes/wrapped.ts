import { Hono } from 'hono/tiny'
import { isValidPublicKey } from '../src/lib/solana-rpc'
import { getGasStats } from '../src/lib/gas'
import { getTradeStats } from '../src/lib/trades'
import { calculateDegenScore } from '../src/lib/degen'
import { generateRoast } from '../src/lib/roast'
import type { WrappedResponse, WrappedStats } from '../src/types'

const app = new Hono<{ Bindings: Env }>()

function cors(data: unknown, maxAge = 60) {
  return new Response(JSON.stringify(data), {
    headers: {
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
      'Cache-Control': `public, max-age=${maxAge}`,
    },
  })
}

function error(message: string, status = 400) {
  return new Response(JSON.stringify({ error: message }), {
    status,
    headers: {
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
    },
  })
}

app.get('/:wallet', async (c) => {
  const wallet = c.req.param('wallet')

  if (!isValidPublicKey(wallet)) {
    return error('Invalid Solana wallet address')
  }

  const [gasStats, tradeStats] = await Promise.all([
    getGasStats(wallet).catch(() => null),
    getTradeStats(wallet).catch(() => null),
  ])

  if (!gasStats && !tradeStats) {
    return error('Failed to fetch wallet data', 502)
  }

  const defaultGas = { totalGasSOL: 0, totalGasUSD: 0, txCount: 0 }
  const defaultTrades = {
    biggestWin: { usd: 0, token: '' },
    biggestLoss: { usd: 0, token: '' },
    totalVolumeUSD: 0,
    protocols: [] as { name: string; count: number }[],
    rugsPulled: 0,
    memeCoinsTraded: 0,
  }

  const gas = gasStats ?? defaultGas
  const trades = tradeStats ?? defaultTrades

  const lateNightTrades = 0
  const quickFlips = 0

  const degen = calculateDegenScore(
    trades.memeCoinsTraded,
    trades.rugsPulled,
    lateNightTrades,
    quickFlips,
    gas.totalGasUSD
  )

  const mostUsedProtocol = trades.protocols[0]?.name ?? 'Solana DEX'

  const protocolBreakdown: Record<string, number> = {}
  for (const p of trades.protocols) {
    protocolBreakdown[p.name] = p.count
  }

  const stats: WrappedStats = {
    totalTransactions: gas.txCount,
    totalGasSpentSOL: gas.totalGasSOL,
    totalGasSpentUSD: gas.totalGasUSD,
    biggestWinUSD: trades.biggestWin.usd,
    biggestWinToken: trades.biggestWin.token || 'SOL',
    biggestLossUSD: trades.biggestLoss.usd,
    biggestLossToken: trades.biggestLoss.token || 'SOL',
    mostUsedProtocol,
    memeCoinsTraded: trades.memeCoinsTraded,
    degenScore: degen.score,
    degenLevel: degen.level,
    firstTxDate: '2026',
    totalVolumeUSD: trades.totalVolumeUSD,
    longestHoldDays: 0,
    rugsPulled: trades.rugsPulled,
    protocolBreakdown,
  }

  let roastResult: { roast: string | null; compliment: string | null } = {
    roast: null,
    compliment: null,
  }

  try {
    const aiResult = await generateRoast(stats, c.env.AI)
    if (aiResult) roastResult = aiResult
  } catch {
    /* AI binding unavailable — proceed without roast */
  }

  const response: WrappedResponse = {
    wallet,
    year: 2026,
    stats,
    ...roastResult,
  }

  return cors(response)
})

app.options('/:wallet', (c) => {
  return new Response(null, {
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    },
  })
})

export default app
