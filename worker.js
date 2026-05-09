import { Hono } from 'hono'

const app = new Hono()

// GET 测试接口
app.get('/api', (c) => {
  return c.json({ status: 'ok', message: 'Hello from Hono' })
})

// 静态资源回退：非 API 请求交给 Cloudflare Pages 的静态资源服务处理
app.get('*', async (c) => {
  return c.env.ASSETS.fetch(c.req.raw)
})

export default app