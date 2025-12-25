import { OpenAPIHono, createRoute, z } from '@hono/zod-openapi'
import { stream } from 'hono/streaming'
import { createPrisma } from '../lib/prisma'
import { Env } from '../types'

const app = new OpenAPIHono<{ Bindings: Env }>()

const MessageSchema = z.object({
  role: z.enum(['user', 'assistant', 'system']),
  content: z.string(),
})

const ChatRequestSchema = z.object({
  messages: z.array(MessageSchema),
  config: z.record(z.string(), z.any()).optional(),
})

app.openapi(
  createRoute({
    method: 'post',
    path: '/',
    tags: ['Chat'],
    operationId: 'chat',
    request: {
      body: {
        content: {
          'application/json': {
            schema: ChatRequestSchema,
          },
        },
      },
    },
    responses: {
      200: {
        description: 'Chat stream or JSON response',
        content: {
          'application/json': {
            schema: MessageSchema
          },
          'text/plain': {
            schema: z.string()
          }
        }
      },
    },
  }),
  async (c) => {
    // const prisma = createPrisma(c.env!.DB) // Not needed for simple routing yet
    const { messages, config } = c.req.valid('json')
    const agentName = config?.agent || 'orchestrator';
    const providerModel = config?.model || 'gemini-1.5-pro';

    // 1. Route to Durable Object Agent if selected
    if (agentName !== 'provider') {
      let agentStub: any;
      const id = c.env.ORCHESTRATOR_AGENT.idFromName('default');

      switch (agentName) {
        case 'orchestrator':
          agentStub = (c.env.ORCHESTRATOR_AGENT as any).get(id);
          break;
        case 'rag':
          agentStub = (c.env.RAG_AGENT as any).get(c.env.RAG_AGENT.idFromName('default'));
          break;
        case 'sandbox':
          agentStub = (c.env.SANDBOX_AGENT as any).get(c.env.SANDBOX_AGENT.idFromName('default'));
          break;
        case 'scraper':
          agentStub = (c.env.SCRAPER_AGENT as any).get(c.env.SCRAPER_AGENT.idFromName('default'));
          break;
        default:
          agentStub = (c.env.ORCHESTRATOR_AGENT as any).get(id);
      }

      // Forward request to Agent DO
      // Assuming Agent DOs have a fetch handler compatible with standard Request
      // We'll construct a simplified request to the DO
      try {
        const stub = agentStub as any;
        const response = await stub.fetch(new Request('http://internal/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ messages, config })
        }));

        // Check if response is a stream
        if (response.headers.get('content-type')?.includes('text/event-stream')) {
          return response; // Return stream directly
        }
        return response; // Return JSON directly

      } catch (error: any) {
        return c.json({ role: 'assistant', content: `Agent Error: ${error.message}` });
      }
    }

    // 2. Route to AI Provider (Direct) if 'provider' is selected
    // For now, we'll mock the provider response or use a simple AI binding call if available
    // Ideally this connects to `src/ai/providers/*` but for this task we ensure routing structure is in place.

    // Stub for direct AI provider call using c.env.AI or external API
    return stream(c, async (stream) => {
      stream.write(`[Provider: ${providerModel}] Thinking...\n`);
      await stream.sleep(500);
      stream.write(`Response from ${providerModel} (Direct AI Provider not yet fully wired in this stub, but routing works!).`);
    }) as any;
  }
)

export default app