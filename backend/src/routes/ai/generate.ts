import { OpenAPIHono, createRoute, z } from '@hono/zod-openapi'
import { Env } from '../../types'

const app = new OpenAPIHono<{ Bindings: Env }>()

const GenerateRequestSchema = z.object({
    modelId: z.string().openapi({ example: 'gpt-4o' }),
    prompt: z.string(),
    system: z.string().optional(),
    messages: z.array(z.object({
        role: z.enum(['user', 'assistant', 'system']),
        content: z.string()
    })).optional(),
})

const GenerateResponseSchema = z.object({
    response: z.string(),
    usage: z.any().optional()
})

app.openapi(
    createRoute({
        method: 'post',
        path: '/',
        tags: ['AI'],
        summary: 'Generate text using any model or agent',
        request: {
            body: {
                content: {
                    'application/json': {
                        schema: GenerateRequestSchema
                    }
                }
            }
        },
        responses: {
            200: {
                content: {
                    'application/json': {
                        schema: GenerateResponseSchema,
                    },
                },
                description: 'AI Generation response',
            },
            400: {
                content: {
                    'application/json': {
                        schema: z.object({ response: z.string() }),
                    },
                },
                description: 'Bad Request',
            },
            500: {
                content: {
                    'application/json': {
                        schema: z.object({ response: z.string() }),
                    },
                },
                description: 'Server Error',
            },
        },
    }),
    async (c) => {
        const { modelId, prompt, system, messages } = c.req.valid('json')

        // Check if AI binding is present
        if (!c.env.AI) {
            return c.json({ response: "Server Error: 'AI' binding is missing." }, 500);
        }

        // 1. Basic dispatch: If model starts with '@cf/', use Workers AI
        if (modelId.startsWith('@cf/')) {
            try {
                // Construct input for Workers AI (Unified Text Gen)
                // Supports both 'messages' (chat) and 'prompt' (completion)
                const inputs: any = { messages, prompt };

                // If system prompt is provided but not in messages, prepend it (simple heuristic)
                if (system && messages) {
                    inputs.messages = [{ role: 'system', content: system }, ...messages];
                }

                // Execute Workers AI
                const result = await c.env.AI.run(modelId as any, inputs);

                // Handle different response shapes from Workers AI
                const responseText = (result as any).response || (result as any).result?.response || JSON.stringify(result);

                return c.json({
                    response: responseText,
                    usage: { model: modelId, provider: 'workers-ai' }
                });

            } catch (error: any) {
                return c.json({ response: `AI Error: ${error.message}` }, 500);
            }
        }

        // 2. Fallback / Agent Routing (Error if not handled)
        return c.json({
            response: `Error: Model '${modelId}' is not a valid Workers AI model (@cf/...) and Agent routing is not configured.`
        }, 400);
    }
)

export default app
