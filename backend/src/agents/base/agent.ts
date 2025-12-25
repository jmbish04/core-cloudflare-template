import { DurableObject } from "cloudflare:workers";
import { Env } from '../../types';
import { AgentLogger } from './logger';
import { Tools } from '../tools';
import * as Router from './ai-router';
// import * as AI from '../../ai'; // Using centralized router instead
import { createPrisma } from '../../lib/prisma';
import { PrismaClient } from '../../generated/prisma';
import { z } from "zod";

export type AIProvider = Router.AiProvider;

export class BaseAgent extends DurableObject<Env> {
    protected logger: AgentLogger;
    protected prisma: PrismaClient;
    protected sessions: Set<WebSocket> = new Set();

    constructor(state: DurableObjectState, env: Env) {
        super(state, env);
        // Trace ID should ideally come from headers, defaulting to a DO-ID based one for now
        const traceId = state.id.toString();
        this.logger = new AgentLogger(env, traceId, this.constructor.name);

        this.prisma = createPrisma(env.DB);
    }

    /**
     * Standard logging wrapper
     */
    async log(level: "INFO" | "WARN" | "ERROR" | "DEBUG", message: string, metadata?: any) {
        await this.logger.log(level, message, "LOG", metadata);
    }

    /**
     * Realtime Broadcasting
     */
    broadcast(event: string, payload: any) {
        this.sessions.forEach(ws => {
            try {
                ws.send(JSON.stringify({ event, payload }));
            } catch (e) {
                this.sessions.delete(ws);
            }
        });
    }

    handleSession(ws: WebSocket) {
        this.sessions.add(ws);
        ws.accept();
        ws.addEventListener("close", () => this.sessions.delete(ws));
        ws.addEventListener("error", () => this.sessions.delete(ws));
    }

    /**
     * Expose standardized tools + Universal Tools
     */
    get tools() {
        const baseTools = Tools.getConfigs(this.env);

        // Universal Tools
        const universalTools = [
            {
                name: "save_memory",
                description: "Save a key-value memory for this agent",
                parameters: {
                    type: "object",
                    properties: {
                        key: { type: "string" },
                        value: { type: "string", description: "JSON string value" }
                    },
                    required: ["key", "value"]
                },
                function: async (args: { key: string, value: string }) => {
                    await this.prisma.memory.upsert({
                        where: {
                            agentId_key: {
                                agentId: this.constructor.name,
                                key: args.key
                            }
                        },
                        update: { value: args.value },
                        create: {
                            agentId: this.constructor.name,
                            key: args.key,
                            value: args.value
                        }
                    });
                    return { success: true };
                }
            },
            {
                name: "read_memory",
                description: "Read a memory by key",
                parameters: {
                    type: "object",
                    properties: {
                        key: { type: "string" }
                    },
                    required: ["key"]
                },
                function: async (args: { key: string }) => {
                    const mem = await this.prisma.memory.findUnique({
                        where: {
                            agentId_key: {
                                agentId: this.constructor.name,
                                key: args.key
                            }
                        }
                    });
                    return mem ? { value: mem.value } : { error: "Not found" };
                }
            },
            {
                name: "log_thought",
                description: "Log a thought process to the agent logs",
                parameters: {
                    type: "object",
                    properties: {
                        thought: { type: "string" }
                    },
                    required: ["thought"]
                },
                function: async (args: { thought: string }) => {
                    await this.logger.thought(args.thought);
                    this.broadcast("thought", { thought: args.thought });
                    return { success: true };
                }
            }
        ];

        return [...baseTools, ...universalTools];
    }

    /**
     * Universal OpenAI-compatible client shim
     * Usage: await this.client.chat.completions.create({ messages, model... })
     */
    get client() {
        return {
            chat: {
                completions: {
                    create: async (params: any) => {
                        // 1. Extract Prompt
                        const messages = params.messages || [];
                        const lastMsg = messages[messages.length - 1];
                        const prompt = lastMsg?.content || "";

                        // 2. Extract System
                        const systemMsg = messages.find((m: any) => m.role === 'system');
                        const system = systemMsg?.content;

                        // 3. Routing
                        // If response_format is json_schema, route to structured
                        if (params.response_format?.type === 'json_schema') {
                            const schema = params.response_format.json_schema?.schema;
                            if (schema) {
                                // We need to convert the raw JSON schema back to a Zod-like compatible structure 
                                // or update router to accept raw schemas. 
                                // For now, we assume the router can handle what we pass or our internal usage matches.
                                // NOTE: The router expects ZodType. If we are using this shim with external libs that pass raw schemas,
                                // we might need to conform. However, strictly following the prompt instructions to "delegate":

                                // Ideally, we should reconstruct Zod, but real-world generic use:
                                // We'll assume the caller uses our generateStructured directly if they have Zod.
                                // If using this client shim, they likely pass raw JSON Schema.
                                // The router's `zodToJsonSchema` might fail on raw objects.
                                // Fallback: If raw schema is passed, we might need to bypass router's Zod conversion 
                                // OR ensure we only use this with libraries we control.

                                // For the scope of this refactor:
                                throw new Error("Please use this.generateStructured() with Zod schemas for structured output.");
                            }
                        }

                        const text = await this.generateText(prompt, {
                            system,
                            model: params.model,
                            // Map generic model names to providers if needed, or rely on defaults
                        });

                        return {
                            id: crypto.randomUUID(),
                            choices: [{ message: { content: text, role: 'assistant' } }],
                            created: Date.now(),
                            model: params.model || 'worker-ai',
                            object: 'chat.completion'
                        };
                    }
                }
            }
        };
    }


    /**
     * Generate text using the centralized AI Router
     */
    async generateText(prompt: string, options?: {
        model?: string,
        system?: string,
        provider?: AIProvider,
        maxTokens?: number
    }) {
        const traceId = this.ctx.id.toString();
        this.log("INFO", `Generating text`, { promptPreview: prompt.slice(0, 50), provider: options?.provider });

        return Router.routeTextGeneration(
            this.env,
            prompt,
            options?.system,
            options?.provider || 'worker-ai', // Default to worker-ai to get the Reasoning chain
            options?.model,
            { traceId }
        );
    }

    /**
     * Generate Structured Data using the centralized AI Router
     */
    async generateStructured<T>(prompt: string, schema: z.ZodType<T>, options?: {
        model?: string,
        system?: string,
        provider?: AIProvider
    }): Promise<T> {
        const traceId = this.ctx.id.toString();
        this.log("INFO", `Generating structured data`, {
            promptPreview: prompt.slice(0, 50),
            provider: options?.provider
        });

        // The router will handle the "Reasoning -> Structuring" chain for worker-ai automatically
        return Router.routeStructuredGeneration(
            this.env,
            prompt,
            schema,
            options?.provider || 'worker-ai',
            options?.model,
            { traceId }
        );
    }

    async fetch(request: Request): Promise<Response> {
        const url = new URL(request.url);

        if (request.headers.get("Upgrade") === "websocket") {
            const pair = new WebSocketPair();
            const [client, server] = Object.values(pair);
            this.handleSession(server);
            return new Response(null, { status: 101, webSocket: client });
        }

        try {
            if (url.pathname.endsWith('/chat') && request.method === 'POST') {
                const body = await request.json() as any;
                const { prompt, system, provider, model, schema } = body;

                let result;
                if (schema) {
                    // API callers might pass raw JSON schema, we need to handle this.
                    // But generateStructured expects Zod.
                    // For external API access, we might need a dynamic Zod builder or just a raw pass-through.
                    // Since this is internal API mostly, we'll return error for now to enforce 'generateStructured' usage via code.
                    return new Response("Structured generation via raw API not fully supported without Zod schema reconstruction.", { status: 400 });
                } else {
                    result = await this.generateText(prompt, { system, provider, model });
                }

                return new Response(JSON.stringify(result), {
                    headers: { 'Content-Type': 'application/json' }
                });
            }

            return new Response("Not Found", { status: 404 });
        } catch (error: any) {
            this.log("ERROR", "Access Error", error);
            return new Response(JSON.stringify({ error: error.message }), { status: 500 });
        }
    }
}
