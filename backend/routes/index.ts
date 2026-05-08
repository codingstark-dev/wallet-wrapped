import { Hono } from 'hono/tiny'

const app = new Hono()

app.get('/', (c) => {
  return c.json({
    name: 'Wallet Wrapped 2026 API',
    version: '1.0.0',
    endpoints: ['/wrapped/:wallet', '/share/:wallet'],
  })
})

export default app
