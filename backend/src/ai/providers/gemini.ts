import { GoogleGenAI } from "@google/genai";
import { Env } from "../../types";
import { getAIGatewayUrl } from "../utils/ai-gateway";

// Extended Env to include Gemini secrets and optional model config
type GeminiEnv = Env;

/**
 * Get the effective Gemini API URL
 * 
 * @returns The effective Gemini API URL
 */
export function getGeminiApiUrl(env: Env) {
  let GEMINI_API_URL = getAIGatewayUrl(env, { provider: "google-ai-studio" }) || "https://generativelanguage.googleapis.com/v1beta"
  return GEMINI_API_URL.endsWith("/") ? GEMINI_API_URL.slice(0, -1) : GEMINI_API_URL;
}

/**
 * Initialize Gemini Client using Cloudflare AI Gateway
 * 
 * Authentication flow:
 * - GEMINI_API_KEY: Used for authenticating with Google's Gemini API
 * - CF_AIG_TOKEN: Used for Cloudflare API operations (not for Gemini auth)
 * - The AI Gateway proxies requests and adds caching/observability
 */
export function createGeminiClient(env: Env) {
  const GEMINI_API_KEY = env.GEMINI_API_KEY;
  const CLOUDFLARE_ACCOUNT_ID = env.CLOUDFLARE_ACCOUNT_ID;
  const CLOUDFLARE_AI_GATEWAY_TOKEN = env.CLOUDFLARE_AI_GATEWAY_TOKEN;

  if (!GEMINI_API_KEY || !CLOUDFLARE_ACCOUNT_ID) {
    throw new Error("Missing GEMINI_API_KEY or CLOUDFLARE_ACCOUNT_ID in environment variables");
  }

  return new GoogleGenAI({
    apiKey: GEMINI_API_KEY,
    apiVersion: "v1beta",
    httpOptions: {
      // Proxies requests through Cloudflare AI Gateway for caching/monitoring
      baseUrl: getGeminiApiUrl(env),
      headers: {
        'cf-aig-authorization': `Bearer ${CLOUDFLARE_AI_GATEWAY_TOKEN}`,
      }
    },
  });
}


/**
 * Helper to get available Gemini models
 */
export async function getGeminiModels(env: Env) {
  if (!env.GEMINI_API_KEY) {
    return []
  }

  // Use the new SDK for listing if available, or fall back to fetch if SDK list method is obscure.
  // The documentation implies ai.models.list() might exist.
  // But to be safe and strictly follow the "Standard" fetch approach for now while using the SDK for generation later.
  // Actually, let's try to use the SDK if we can.
  // But keeping the fetch is safer if I'm not 100% sure of the SDK signature for listing.
  // However, I CAN import the new SDK here to ensure it compiles.

  return fetch(`${getGeminiApiUrl(env)}/models?key=${env.GEMINI_API_KEY}`)
    .then((res) => {
      if (!res.ok) return []
      return res.json().then((data) => {
        const json = data as { models?: any[] };
        if (!json?.models || !Array.isArray(json.models)) return []

        return json.models.map((m: any) => {
          const id = m.name.replace("models/", "")
          return {
            id: `gemini-${id}`,
            realId: id,
          }
        })
      })
    })
    .catch(() => [])
}

/**
 * Standard query to Gemini
 * Mirrors: queryWorkerAI
 */
export async function queryGemini(
  env: GeminiEnv,
  prompt: string,
  systemPrompt?: string
): Promise<string> {
  const client = createGeminiClient(env);
  const DEFAULT_GEMINI_MODEL = env.DEFAULT_GEMINI_MODEL || "gemini-2.5-pro";

  try {
    const response = await client.models.generateContent({
      model: DEFAULT_GEMINI_MODEL,
      config: {
        systemInstruction: systemPrompt,
      },
      contents: [
        {
          role: "user",
          parts: [{ text: prompt }]
        }
      ]
    });

    return response.text || "";
  } catch (error) {
    console.error("Gemini Query Error:", error);
    throw error;
  }
}

/**
 * Structured query to Gemini
 * Mirrors: queryWorkerAIStructured
 * * Note: Unlike the 2-step process in worker-ai.ts (GPT-OSS -> Llama),
 * Gemini supports JSON schema natively, so this is a single, faster call.
 */
export async function queryGeminiStructured(
  env: GeminiEnv,
  prompt: string,
  schema: object,
  systemPrompt?: string
): Promise<any> {
  const client = createGeminiClient(env);
  const DEFAULT_GEMINI_MODEL = env.DEFAULT_GEMINI_MODEL || "gemini-2.5-pro";

  try {
    const response = await client.models.generateContent({
      model: DEFAULT_GEMINI_MODEL,
      config: {
        systemInstruction: systemPrompt,
        responseMimeType: "application/json",
        responseSchema: schema as any,
      },
      contents: [
        {
          role: "user",
          parts: [{ text: prompt }]
        }
      ]
    });

    const text = response.text;
    if (!text) throw new Error("Empty response from Gemini");

    return JSON.parse(text);
  } catch (error) {
    console.error("Gemini Structured Query Error:", error);
    throw error;
  }
}

/**
 * Rewrite a question with full context for MCP
 * Mirrors: rewriteQuestionForMCP
 */
export async function rewriteQuestionForMCP(
  env: GeminiEnv,
  question: string,
  context?: {
    bindings?: string[];
    libraries?: string[];
    tags?: string[];
    codeSnippets?: Array<{
      file_path: string;
      code: string;
      relation: string;
    }>;
  }
): Promise<string> {
  const systemPrompt = `You are a technical documentation assistant. Rewrite the user question to be clear, comprehensive, and well-suited for querying Cloudflare documentation.`;

  let contextStr = "";
  if (context) {
    if (context.bindings?.length) contextStr += `Bindings: ${context.bindings.join(", ")}\n`;
    if (context.libraries?.length) contextStr += `Libraries: ${context.libraries.join(", ")}\n`;
    if (context.tags?.length) contextStr += `Tags: ${context.tags.join(", ")}\n`;
    if (context.codeSnippets?.length) {
      contextStr += `\nCode Context:\n${context.codeSnippets.map((s: any) =>
        `File: ${s.file_path} (${s.relation})\n${s.code}`
      ).join("\n\n")}`;
    }
  }

  const prompt = `Original Question: ${question}\n\n${contextStr}\nRewrite this question with technical precision for a search engine.`;

  const schema = {
    type: "OBJECT",
    properties: {
      rewritten_question: {
        type: "STRING",
        description: "The rewritten, technical version of the question."
      }
    },
    required: ["rewritten_question"],
  };

  const result = await queryGeminiStructured(env, prompt, schema, systemPrompt);
  return result.rewritten_question;
}

/**
 * Analyze MCP response and generate follow-up questions
 * Mirrors: analyzeResponseAndGenerateFollowUps
 */
export async function analyzeResponseAndGenerateFollowUps(
  env: GeminiEnv,
  originalQuestion: string,
  mcpResponse: any
): Promise<{ analysis: string; followUpQuestions: string[] }> {
  const systemPrompt = `You are a technical documentation analyst. Analyze responses from documentation and identify gaps.`;

  const prompt = `Original Question: ${originalQuestion}

Documentation Response: ${JSON.stringify(mcpResponse, null, 2)}

Please:
1. Analyze if the response fully answers the question
2. Identify any gaps or unclear areas
3. Generate 2-3 specific follow-up questions if needed`;

  const schema = {
    type: "OBJECT",
    properties: {
      analysis: {
        type: "STRING",
        description: "Brief analysis of the response quality"
      },
      followUpQuestions: {
        type: "ARRAY",
        items: { type: "STRING" },
        description: "2-3 specific follow-up questions"
      }
    },
    required: ["analysis", "followUpQuestions"],
  };

  return await queryGeminiStructured(env, prompt, schema, systemPrompt);
}

/**
 * Stream Gemini response
 * Mirrors: streamWorkerAI
 */
export async function streamGemini(
  env: GeminiEnv,
  prompt: string,
  systemPrompt?: string
): Promise<ReadableStream> {
  const client = createGeminiClient(env);
  const DEFAULT_GEMINI_MODEL = env.DEFAULT_GEMINI_MODEL || "gemini-2.5-pro";

  try {
    const result = await client.models.generateContentStream({
      model: DEFAULT_GEMINI_MODEL,
      config: {
        systemInstruction: systemPrompt,
      },
      contents: [
        {
          role: "user",
          parts: [{ text: prompt }]
        }
      ]
    });

    // Convert Gemini Async Generator to standard ReadableStream for Cloudflare Workers
    return new ReadableStream({
      async start(controller) {
        try {
          for await (const chunk of result) {
            const text = chunk.text;
            if (text) {
              controller.enqueue(new TextEncoder().encode(text));
            }
          }
          controller.close();
        } catch (err) {
          controller.error(err);
        }
      }
    });
  } catch (error) {
    console.error("Gemini Stream Error:", error);
    throw error;
  }
}

// --- Vercel AI SDK / CLI Adapters ---

/**
 * Convert CoreMessage format to Gemini Content format
 */
function convertMessagesToGemini(messages: any[]) {
  return messages.map(m => {
    let role = m.role === 'user' ? 'user' : 'model';
    if (m.role === 'system') {
      role = 'user'; // Fallback if regular message
    }

    return {
      role,
      parts: [{ text: typeof m.content === 'string' ? m.content : JSON.stringify(m.content) }]
    };
  });
}

/**
 * Extract system prompt from messages if present
 */
function extractSystemPrompt(messages: any[]): string | undefined {
  const systemMsg = messages.find(m => m.role === 'system');
  return systemMsg ? (typeof systemMsg.content === 'string' ? systemMsg.content : JSON.stringify(systemMsg.content)) : undefined;
}


export async function generateGeminiText(modelId: string, messages: any[], options: { temperature?: number } = {}) {
  // Use process.env as the Env since this is CLI context
  // @ts-ignore
  const client = createGeminiClient(process.env);

  const systemInstruction = extractSystemPrompt(messages);
  const conversation = convertMessagesToGemini(messages.filter(m => m.role !== 'system'));

  const response = await client.models.generateContent({
    model: modelId.replace('gemini-', ''),
    config: {
      systemInstruction,
      temperature: options.temperature,
    },
    contents: conversation
  });

  return response.text || "";
}

export async function streamGeminiText(modelId: string, messages: any[], options: { temperature?: number } = {}) {
  // @ts-ignore
  const client = createGeminiClient(process.env);

  const systemInstruction = extractSystemPrompt(messages);
  const conversation = convertMessagesToGemini(messages.filter(m => m.role !== 'system'));

  const result = await client.models.generateContentStream({
    model: modelId.replace('gemini-', ''),
    config: {
      systemInstruction,
      temperature: options.temperature,
    },
    contents: conversation
  });

  return {
    async *[Symbol.asyncIterator]() {
      for await (const chunk of result) {
        const text = chunk.text;
        if (text) {
          yield { text };
        }
      }
    }
  };
}

