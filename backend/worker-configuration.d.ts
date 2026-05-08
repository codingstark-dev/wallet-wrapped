interface Env {
  ASSETS: Fetcher
  LOADER: import('kakera-worker').WorkerLoader
  AI: any
  WALLET_RATE_LIMIT: RateLimit
}
