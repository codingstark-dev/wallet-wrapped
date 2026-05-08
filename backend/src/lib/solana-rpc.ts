const RPC_URL = 'https://api.mainnet-beta.solana.com'
const YEAR_2026_START = new Date('2026-01-01T00:00:00Z').getTime() / 1000
const YEAR_2026_END = new Date('2026-12-31T23:59:59Z').getTime() / 1000

interface RpcResponse<T> {
  result?: T
  error?: { code: number; message: string }
}

async function rpcCall<T>(method: string, params: unknown[]): Promise<T> {
  const res = await fetch(RPC_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ jsonrpc: '2.0', id: 1, method, params }),
  })
  const json = (await res.json()) as RpcResponse<T>
  if (json.error) throw new Error(`RPC error ${json.error.code}: ${json.error.message}`)
  return json.result as T
}

export interface RpcSignature {
  signature: string
  slot: number
  blockTime: number | null
  err: unknown | null
  memo: string | null
}

export async function getSignaturesForAddress(address: string, limit = 1000) {
  return rpcCall<RpcSignature[]>('getSignaturesForAddress', [address, { limit }])
}

export interface RpcTransaction {
  slot: number
  transaction: {
    message: {
      accountKeys: string[]
      instructions: { programId: string; accounts: string[]; data: string }[]
    }
    signatures: string[]
  }
  meta: {
    fee: number
    preBalances: number[]
    postBalances: number[]
    err: unknown | null
    logMessages?: string[]
    innerInstructions?: {
      index: number
      instructions: { programId: string; accounts: string[] }[]
    }[]
  } | null
  blockTime: number | null
}

export async function getTransaction(signature: string) {
  return rpcCall<RpcTransaction | null>('getTransaction', [
    signature,
    { encoding: 'jsonParsed', maxSupportedTransactionVersion: 0 },
  ])
}

export function isValidPublicKey(wallet: string): boolean {
  if (wallet.length < 32 || wallet.length > 44) return false
  return /^[1-9A-HJ-NP-Za-km-z]+$/.test(wallet)
}

export function formatShortAddress(wallet: string): string {
  return `${wallet.slice(0, 4)}...${wallet.slice(-4)}`
}

export { RPC_URL, YEAR_2026_START, YEAR_2026_END }
