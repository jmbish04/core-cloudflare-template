import { OpenAPIHono, createRoute, z } from '@hono/zod-openapi';
import { Env } from '../types';
// Simple middleware stub if not found elsewhere
import { Context, Next } from 'hono';

const agentRoutes = new OpenAPIHono<{ Bindings: Env }>();

const verifyToken = async (c: Context, next: Next) => {
    // Implement actual verification logic here using headers
    await next();
};

agentRoutes.use('*', verifyToken);

const AgentChatRequestSchema = z.object({
    message: z.string(),
    threadId: z.string().optional(),
});

const AgentChatResponseSchema = z.record(z.string(), z.any()); // Flexible for now

agentRoutes.openapi(
    createRoute({
        method: 'post',
        path: '/:agentName/chat',
        tags: ['Agents'],
        operationId: 'agentChat',
        request: {
            params: z.object({
                agentName: z.string(),
            }),
            body: {
                content: {
                    'application/json': {
                        schema: AgentChatRequestSchema,
                    },
                },
            },
        },
        responses: {
            200: {
                content: {
                    'application/json': {
                        schema: AgentChatResponseSchema,
                    },
                },
                description: 'Agent response',
            },
            400: {
                description: 'Invalid agent name or request',
            },
            500: {
                description: 'Agent binding not found',
            },
        },
    }),
    async (c) => {
        const agentName = c.req.param('agentName');
        const { message, threadId } = c.req.valid('json');

        let agentNamespace: DurableObjectNamespace<any> | undefined;

        switch (agentName.toLowerCase()) {
            case 'orchestrator':
                agentNamespace = c.env!.ORCHESTRATOR_AGENT;
                break;
            case 'rag':
                agentNamespace = c.env!.RAG_AGENT;
                break;
            case 'sandbox':
                agentNamespace = c.env!.SANDBOX_AGENT;
                break;
            case 'scraper':
                agentNamespace = c.env!.SCRAPER_AGENT;
                break;
            default:
                return c.json({ error: 'Invalid agent name' }, 400);
        }

        if (!agentNamespace) {
            return c.json({ error: 'Agent binding not found' }, 500);
        }

        // Use provided threadId or generate a new one (e.g., specific ID or default)
        const id = agentNamespace.idFromName(threadId || 'default');
        const stub = agentNamespace.get(id);

        // Call the agent's generateText or similar method via fetch
        // Since BaseAgent extends Agent (Cloudflare Agents SDK), it typically handles requests via standard fetch
        // We send the prompt as a POST request
        // @ts-ignore
        const response = await (stub as any).fetch('http://internal/chat', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ prompt: message }) // Adjust payload to match Agent SDK expectations
        });

        const result = await response.json();
        return c.json(result);
    }
);

export default agentRoutes;
