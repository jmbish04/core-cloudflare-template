import { createPrisma } from '../lib/prisma'
import { Env } from '../types'
import { OpenAPIHono, createRoute, extendZodWithOpenApi } from '@hono/zod-openapi'
import { z } from 'zod'

extendZodWithOpenApi(z)

const app = new OpenAPIHono<{ Bindings: Env }>()

const ConfigSchema = z.object({
  key: z.string(),
  value: z.string(),
})

const ConfigListSchema = z.array(
  z.object({
    id: z.string(),
    key: z.string(),
    value: z.string(),
    createdAt: z.string(),
    updatedAt: z.string(),
  })
)

// GET /api/config
app.openapi(
  createRoute({
    method: 'get',
    path: '/',
    tags: ['Config'],
    operationId: 'getConfig',
    responses: {
      200: {
        content: {
          'application/json': {
            schema: ConfigListSchema,
          },
        },
        description: 'Retrieve all configuration items',
      },
    },
  }),
  async (c) => {
    const prisma = createPrisma(c.env!.DB)
    const config = await prisma.config.findMany()
    // Explicit casting or mapping might be needed if Date objects issue, but Prisma returns objects compatible with JSON serialization
    // We map to ensure type safety if needed, but for now simple return
    return c.json(config as any)
  }
)

// POST /api/config
app.openapi(
  createRoute({
    method: 'post',
    path: '/',
    tags: ['Config'],
    operationId: 'createConfig',
    request: {
      body: {
        content: {
          'application/json': {
            schema: ConfigSchema,
          },
        },
      },
    },
    responses: {
      200: {
        content: {
          'application/json': {
            schema: z.object({
              id: z.string(),
              key: z.string(),
              value: z.string(),
            }),
          },
        },
        description: 'Create or update a configuration item',
      },
    },
  }),
  async (c) => {
    const prisma = createPrisma(c.env!.DB)
    const { key, value } = c.req.valid('json')
    const newConfig = await prisma.config.upsert({
      where: { key },
      update: { value },
      create: { key, value },
    })
    return c.json(newConfig)
  }
)

export default app
