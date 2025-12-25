import { OpenAPIHono, createRoute, z } from '@hono/zod-openapi'
import { Env } from '../types'

const app = new OpenAPIHono<{ Bindings: Env }>()

const RagSearchSchema = z.object({
    query: z.string(),
    limit: z.number().optional().default(5),
    filters: z.record(z.string(), z.any()).optional()
})

const RagSearchResponseSchema = z.object({
    results: z.array(z.object({
        id: z.string(),
        score: z.number(),
        content: z.string(),
        metadata: z.record(z.string(), z.any()).optional()
    }))
})

// Search Endpoint
app.openapi(
    createRoute({
        method: 'post',
        path: '/search',
        tags: ['RAG'],
        summary: 'Semantic search of knowledge base',
        request: {
            body: {
                content: {
                    'application/json': {
                        schema: RagSearchSchema
                    }
                }
            }
        },
        responses: {
            200: {
                content: {
                    'application/json': {
                        schema: RagSearchResponseSchema,
                    },
                },
                description: 'Search results',
            },
            500: {
                content: {
                    'application/json': {
                        schema: z.object({ error: z.string() }),
                    },
                },
                description: 'Server Error',
            },
        },
    }),
    async (c) => {
        const { query, limit } = c.req.valid('json')

        if (!c.env.AI || !c.env.VECTORIZE_INDEX) {
            return c.json({ error: "Server Error: 'AI' or 'VECTORIZE_INDEX' binding is missing." }, 500) as any;
        }

        try {
            // 1. Generate Embedding
            const embeddingResponse = await c.env.AI.run('@cf/baai/bge-base-en-v1.5', {
                text: [query]
            });

            const queryVector = (embeddingResponse as any).data[0];

            // 2. Query Vectorize
            const matches = await c.env.VECTORIZE_INDEX.query(queryVector, {
                topK: limit,
                returnMetadata: 'all'
            });

            // Map to response format
            const results = matches.matches.map(match => ({
                id: match.id,
                score: match.score,
                content: match.metadata?.text as string || "[No content in metadata]",
                metadata: match.metadata
            }));

            return c.json({ results }) as any

        } catch (error: any) {
            return c.json({ error: `RAG Error: ${error.message}` }, 500) as any;
        }
    }
)

// Upload Endpoint
app.openapi(
    createRoute({
        method: 'post',
        path: '/upload',
        tags: ['RAG'],
        summary: 'Upload document for indexing',
        request: {
            body: {
                content: {
                    'multipart/form-data': {
                        schema: z.object({
                            file: z.any().openapi({ type: 'string', format: 'binary' })
                        })
                    }
                }
            }
        },
        responses: {
            200: {
                content: {
                    'application/json': {
                        schema: z.object({ success: z.boolean(), fileId: z.string(), message: z.string().optional() }),
                    },
                },
                description: 'Upload successful',
            },
            400: {
                content: {
                    'application/json': {
                        schema: z.object({ success: z.boolean(), fileId: z.string(), message: z.string() }),
                    },
                },
                description: 'Bad Request',
            },
            500: {
                content: {
                    'application/json': {
                        schema: z.object({ success: z.boolean(), fileId: z.string(), message: z.string() }),
                    },
                },
                description: 'Server Error',
            },
        },
    }),
    async (c) => {
        // Handle file upload to R2
        if (!c.env.R2_BUCKET) {
            return c.json({ success: false, fileId: "", message: "Server Error: 'R2_BUCKET' binding is missing." }, 500);
        }

        const formData = await c.req.parseBody()
        const file = formData['file']

        if (!(file instanceof File)) {
            return c.json({ success: false, fileId: "", message: "Invalid file upload." }, 400);
        }

        const fileId = crypto.randomUUID();
        const key = `uploads/${fileId}-${file.name}`;

        try {
            await c.env.R2_BUCKET.put(key, file);

            // In a real system, we would put a message on a Queue here.
            // verifying availability of environment bindings before proceeding.
            // console.log('File uploaded to R2:', key);

            return c.json({
                success: true,
                fileId,
                message: "File uploaded successfully. Indexing requires background worker configuration."
            })
        } catch (error: any) {
            return c.json({ success: false, fileId: "", message: `Upload Error: ${error.message}` }, 500);
        }
    }
)

export default app
