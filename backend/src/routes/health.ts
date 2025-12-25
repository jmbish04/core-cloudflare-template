import { OpenAPIHono, createRoute, z } from '@hono/zod-openapi'
import { HealthService } from '../health/service'
import { createPrisma } from '../lib/prisma'
import { Env } from '../types'

const app = new OpenAPIHono<{ Bindings: Env }>()

// Schemas
const HealthCheckResultSchema = z.object({
  id: z.string(),
  run_id: z.string().optional(),
  module: z.string(),
  check_id: z.string(),
  status: z.string(),
  latency_ms: z.number().nullable(),
  error_message: z.string().nullable(),
  ai_analysis: z.string().nullable(),
  logs: z.string().nullable(),
})

const HealthCheckRunSchema = z.object({
  id: z.string(),
  timestamp: z.string(), // Date serialized
  trigger_type: z.string(),
  overall_status: z.string(),
  duration_ms: z.number(),
  results: z.array(HealthCheckResultSchema),
})

const CreateTestSchema = z.object({
  name: z.string(),
  target_url: z.string().url(),
  method: z.string().default('GET'),
  expected_status: z.number().default(200),
  frequency_cron: z.string().optional(),
  critical_level: z.enum(['low', 'medium', 'high', 'critical']).default('high')
})

// WebSocket upgrade route (Real-time)
app.get('/stream', (c) => {
  const upgradeHeader = c.req.header('Upgrade')
  if (upgradeHeader !== 'websocket') {
    return c.text('Expected Upgrade: websocket', 426)
  }

  const { 0: client, 1: server } = new WebSocketPair()

  const prisma = createPrisma(c.env!.DB)
  const healthService = new HealthService(c.env as unknown as Env, prisma)

  server.accept()

  // Running the health check asynchronously
  healthService.runAll('manual', server).catch(err => {
    console.error("Error running health checks:", err)
    server.send(JSON.stringify({ type: 'ERROR', message: 'Failed to run health checks.' }))
    server.close()
  })

  return new Response(null, { status: 101, webSocket: client })
})

// Trigger Run (API)
app.openapi(
  createRoute({
    method: 'post',
    path: '/run',
    tags: ['Health'],
    description: 'Trigger an immediate system-wide health check (Code + Dynamic)',
    responses: {
      200: {
        content: { 'application/json': { schema: HealthCheckRunSchema } },
        description: 'Run completed successfully'
      }
    }
  }),
  async (c) => {
    const prisma = createPrisma(c.env!.DB);
    const healthService = new HealthService(c.env, prisma);
    const result = await healthService.runAll('manual');
    return c.json(result as any);
  }
);

// Get History
app.openapi(
  createRoute({
    method: 'get',
    path: '/history',
    tags: ['Health'],
    description: 'Retrieve past health check runs',
    responses: {
      200: {
        content: { 'application/json': { schema: z.array(HealthCheckRunSchema) } },
        description: 'History of runs'
      }
    }
  }),
  async (c) => {
    const prisma = createPrisma(c.env!.DB);
    const history = await prisma.healthCheckRun.findMany({
      take: 20,
      orderBy: { timestamp: 'desc' },
      include: { results: true }
    });
    return c.json(history as any);
  }
);

// Register Dynamic Test
app.openapi(
  createRoute({
    method: 'post',
    path: '/tests',
    tags: ['Health'],
    description: 'Register a new dynamic health test',
    request: {
      body: {
        content: { 'application/json': { schema: CreateTestSchema } }
      }
    },
    responses: {
      201: {
        content: { 'application/json': { schema: z.object({ id: z.string(), message: z.string() }) } },
        description: 'Test registered successfully'
      }
    }
  }),
  async (c) => {
    const prisma = createPrisma(c.env!.DB);
    const body = c.req.valid('json');

    const newTest = await prisma.healthTestDefinition.create({
      data: {
        name: body.name,
        target_url: body.target_url,
        method: body.method,
        expected_status: body.expected_status,
        frequency_cron: body.frequency_cron,
        critical_level: body.critical_level
      }
    });

    return c.json({ id: newTest.id, message: 'Test Registered' }, 201);
  }
);


// HTTP route to get the latest health check run
app.openapi(
  createRoute({
    method: 'get',
    path: '/latest',
    tags: ['Health'],
    operationId: 'getLatestHealth',
    responses: {
      200: {
        content: {
          'application/json': {
            schema: HealthCheckRunSchema,
          },
        },
        description: 'Get the latest health check results',
      },
      404: {
        content: {
          'application/json': {
            schema: z.object({ message: z.string() })
          }
        },
        description: 'No health checks found'
      }
    },
  }),
  async (c) => {
    const prisma = createPrisma(c.env!.DB);
    const latestRun = await prisma.healthCheckRun.findFirst({
      orderBy: {
        timestamp: 'desc'
      },
      include: {
        results: true
      }
    });

    if (!latestRun) {
      return c.json({ message: 'No health checks have been run yet.' }, 404);
    }

    // Cast because Date serialization
    return c.json(latestRun as any);
  });

export default app
