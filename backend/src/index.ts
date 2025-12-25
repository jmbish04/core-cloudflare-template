import { OpenAPIHono } from '@hono/zod-openapi'
import { swaggerUI } from '@hono/swagger-ui'
import { cors } from 'hono/cors'
import { stringify as yamlStringify } from 'yaml'
import healthRoute from './routes/health'
import chat from './routes/chat'
import config from './routes/config'
import agents from './routes/agents'
import { HealthService } from './health/service'
import { createPrisma } from './lib/prisma'
import { Env } from './types'

// Export Durable Objects for Workers runtime
export { OrchestratorAgent } from './agents/orchestrator';
export { RagAgent } from './agents/rag';
export { SandboxAgent } from './agents/sandbox';
export { ScraperAgent } from './agents/scraper';

const app = new OpenAPIHono<{ Bindings: Env }>()

app.use('/api/*', cors())

// Register OpenAPI routes
// Note: Sub-apps must also be OpenAPIHono instances for documentation to aggregate
app.route('/api/config', config)
// Temporary: Mount standard Hono routes (docs incomplete for these until refactored)
// We cast standard Hono apps to any to bypass strict type check during incremental migration
app.route('/api/health', healthRoute as any)
app.route('/api/chat', chat as any)
app.route('/api/agents', agents as any)
import ai from './routes/ai'
app.route('/api/ai', ai)
import rag from './routes/rag'
app.route('/api/rag', rag)



// Global OpenAPI Spec
const openapiBase = {
  openapi: '3.1.0',
  info: {
    version: '1.0.0',
    title: 'Core Cloudflare Template API',
  },
}

app.doc('/openapi.json', openapiBase)

// Global OpenAPI YAML support
// Serve YAML OpenAPI (dynamic)
app.get('/openapi.yaml', async (c) => {
  const doc = await app.getOpenAPI31Document(openapiBase)
  const yaml = yamlStringify(doc)
  return c.text(yaml, 200, {
    'Content-Type': 'application/yaml; charset=utf-8',
    'Cache-Control': 'no-store',
  })
})


// Swagger UI
app.get('/swagger', swaggerUI({ url: '/openapi.json' }))

// SPA Fallback
app.get('*', async (c) => {
  const url = new URL(c.req.url)
  // Determine if it's an API route that wasn't caught (should be 404)
  if (url.pathname.startsWith('/api/')) {
    return c.notFound()
  }

  // Try to fetch the asset from the assets binding
  const asset = await c.env.ASSETS.fetch(c.req.raw)
  if (asset.status === 404 && !url.pathname.includes('.')) {
    // If 404 and no extension (likely a route), serve index.html
    return c.env.ASSETS.fetch(new URL('/index.html', c.req.url))
  }
  return asset
})

export default {
  async fetch(request: Request, env: Env, ctx: ExecutionContext) {
    return app.fetch(request, env, ctx)
  },
  async scheduled(event: ScheduledEvent, env: Env, ctx: ExecutionContext) {
    const prisma = createPrisma(env.DB)
    const healthService = new HealthService(env, prisma)
    ctx.waitUntil(healthService.runAll('cron'))
  },
}
