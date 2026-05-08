# Wallet Wrapped 2026

Spotify Wrapped for Solana wallets. Enter your wallet → see your 2026 on-chain story.

## Architecture

```
wallet-wrapped/
├── backend/          # Kakera + Hono on Cloudflare Workers
│   ├── routes/       # File-based route fragments
│   │   ├── index.ts          # Health check
│   │   ├── wrapped.ts        # GET /wrapped/:wallet — main aggregator
│   │   └── share.ts          # GET /share/:wallet — OG meta
│   ├── src/
│   │   ├── app.ts            # Host worker entry (kakera-worker)
│   │   ├── types.ts          # Shared types
│   │   └── lib/
│   │       ├── gas.ts        # Gas fee analysis
│   │       ├── trades.ts     # Trade/P&L analysis
│   │       ├── degen.ts      # Degen score calculator
│   │       └── roast.ts      # AI roast/compliment (Workers AI)
│   ├── build.ts              # Bun.build → dist/
│   ├── wrangler.jsonc        # Workers config (AI binding, rate limit)
│   └── package.json
├── frontend/         # React 19 + Vite + TailwindCSS
│   ├── src/
│   │   ├── components/
│   │   │   ├── WalletInput.tsx
│   │   │   ├── LoadingScreen.tsx
│   │   │   ├── SlideWrapper.tsx
│   │   │   └── slides/       # 8 full-screen animated slides
│   │   ├── hooks/
│   │   │   └── useWrapped.ts
│   │   ├── App.tsx
│   │   └── main.tsx
│   └── package.json
└── README.md
```

## Quick Start

### Backend (Cloudflare Workers)

```bash
cd backend
bun install
bun run dev        # wrangler dev → http://localhost:8787
```

### Frontend (React + Vite)

```bash
cd frontend
bun install
bun run dev        # http://localhost:5173
```

The Vite dev server proxies `/api/*` → `http://localhost:8787`.

### Deploy

```bash
# Backend
cd backend && bun run deploy

# Frontend (to Cloudflare Pages or any static host)
cd frontend && bun run build
```

## API

### `GET /wrapped/:wallet`

Returns aggregated 2026 on-chain stats.

```json
{
  "wallet": "Abc...xyz",
  "year": 2026,
  "stats": {
    "totalTransactions": 847,
    "totalGasSpentSOL": 1.23,
    "totalGasSpentUSD": 184,
    "biggestWinUSD": 420,
    "biggestWinToken": "SOL",
    "biggestLossUSD": 69,
    "biggestLossToken": "SOL",
    "mostUsedProtocol": "Jupiter",
    "memeCoinsTraded": 12,
    "degenScore": 74,
    "degenLevel": "Full Send Chad 🚀",
    "totalVolumeUSD": 12000,
    "rugsPulled": 2,
    "protocolBreakdown": {
      "Jupiter": 45,
      "Raydium": 12
    }
  },
  "roast": "You traded 12 meme coins and only got rugged twice? That's not investing, that's a lottery addiction with better branding.",
  "compliment": "Your Jupiter usage shows you actually know which DEX aggregator to trust. Respect."
}
```

### `GET /share/:wallet`

Returns OG meta JSON for social sharing.

## AI Features

Uses Cloudflare Workers AI (`@cf/meta/llama-3.1-8b-instruct`) to generate:
- A brutal/humorous roast of your wallet activity
- A genuine compliment about your on-chain behavior

Requires the `AI` binding in `wrangler.jsonc`. Falls back gracefully if unavailable.

## Design

- **Font**: Space Grotesk (Google Fonts)
- **Background**: Pure black (#000000)
- **Accent colors**: Per-slide (Solana purple, green, orange, gold, red, cyan)
- **Animations**: Framer Motion (slide transitions), canvas-confetti (win slide), CSS rain effect (loss slide), animated score counter (degen slide)
- **8 slides**: Intro, Transactions, Gas, Win, Loss, Protocol, Degen Score, Share

## Solana RPC

Uses the free public endpoint: `https://api.mainnet-beta.solana.com`

No API key required. Rate limited to ~10 req/s per IP.


