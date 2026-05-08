import { Hono } from 'hono/tiny'
import { isValidPublicKey, formatShortAddress } from '../src/lib/solana-rpc'

const app = new Hono<{ Bindings: Env }>()

app.get('/:wallet', async (c) => {
  const wallet = c.req.param('wallet')

  if (!isValidPublicKey(wallet)) {
    return c.json({ error: 'Invalid wallet address' }, 400)
  }

  const shortAddr = formatShortAddress(wallet)

  return new Response(
    JSON.stringify({
      title: `${shortAddr}'s 2026 Solana Wrapped`,
      subtitle: 'Discover your on-chain story',
      wallet: shortAddr,
      year: 2026,
    }),
    {
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*',
        'Cache-Control': 'public, max-age=60',
      },
    }
  )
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
