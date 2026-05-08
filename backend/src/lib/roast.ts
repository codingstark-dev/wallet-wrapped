import type { WrappedStats } from '../types'

const ROAST_SYSTEM_PROMPT = `You are a savage, witty crypto degen who roasts people's Solana wallet activity. 
You have access to their 2026 on-chain stats. 
Roast them brutally but humorously — think insult comic meets crypto Twitter.
Keep it to 2-3 sentences max. Be specific about their stats.
Use crypto slang: degen, ape, diamond hands, paper hands, rug, jeet, moonbag, etc.

Now also give them a genuine compliment about their on-chain behavior.
Keep it to 2 sentences max. Be warm but not cheesy.`

export async function generateRoast(
  stats: WrappedStats,
  aiBinding: any
): Promise<{ roast: string; compliment: string } | null> {
  if (!aiBinding) return null

  const statsSummary = `
Wallet stats for 2026:
- Total transactions: ${stats.totalTransactions}
- Gas spent: $${stats.totalGasSpentUSD}
- Biggest win: $${stats.biggestWinUSD} (${stats.biggestWinToken})
- Biggest loss: $${stats.biggestLossUSD} (${stats.biggestLossToken})
- Most used protocol: ${stats.mostUsedProtocol}
- Meme coins traded: ${stats.memeCoinsTraded}
- Degen score: ${stats.degenScore}/100 (${stats.degenLevel})
- Total volume: $${stats.totalVolumeUSD}
- Rugs pulled: ${stats.rugsPulled}
`

  try {
    const response = await aiBinding.run('@cf/meta/llama-3.1-8b-instruct', {
      messages: [
        { role: 'system', content: ROAST_SYSTEM_PROMPT },
        { role: 'user', content: `Roast me and then compliment me based on these stats:\n${statsSummary}\n\nFormat your response as JSON: {"roast": "...", "compliment": "..."}` },
      ],
      response_format: {
        type: 'json_object',
      },
    })

    const content = response.choices?.[0]?.message?.content ?? response.response
    if (!content) return null

    const parsed = typeof content === 'string' ? JSON.parse(content) : content
    return {
      roast: parsed.roast ?? "You're so degen even your wallet address looks like a rug.",
      compliment: parsed.compliment ?? "At least you're still here. That counts for something.",
    }
  } catch {
    return null
  }
}
