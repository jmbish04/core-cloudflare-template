import { OpenAPIHono, createRoute, z } from '@hono/zod-openapi'
import { Env } from '../../types'
import { getAllModels, MODELS } from '../../ai/providers/models'

const app = new OpenAPIHono<{ Bindings: Env }>()

const ModelsResponseSchema = z.object({
    models: z.array(z.object({
        id: z.string(),
        realId: z.string().optional(),
        provider: z.string().optional()
    })),
    agents: z.array(z.string())
})

app.openapi(
    createRoute({
        method: 'get',
        path: '/',
        tags: ['AI'],
        summary: 'List available models and agents',
        responses: {
            200: {
                content: {
                    'application/json': {
                        schema: ModelsResponseSchema,
                    },
                },
                description: 'List of models and agents',
            },
        },
    }),
    async (c) => {
        // 1. Get Models from our centralized provider logic
        // We reuse getAllModels from ai/providers/models which now imports from @colby/shared 
        // but might have added logic for env-based availability? 
        // actually backend/src/ai/providers/models.ts is the right place to import from
        const models = await getAllModels(c.env)

        // 2. Get Agents (Hardcoded for now, or fetched from Manifest if it existed)
        // Based on index.ts exports: OrchestratorAgent, RagAgent, SandboxAgent, ScraperAgent
        const agents = [
            "OrchestratorAgent",
            "RagAgent",
            "SandboxAgent",
            "ScraperAgent"
        ]

        return c.json({
            models,
            agents
        })
    }
)

export default app
