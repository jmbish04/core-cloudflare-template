
import OpenAI from "openai";
import { Env } from "../../types";
import { getAIGatewayUrl } from "../utils/ai-gateway";

// export const DEFAULT_OPENAI_MODEL = env.DEFAULT_OPENAI_MODEL || "gpt-4o";

/**
 * Initialize OpenAI Client using Cloudflare AI Gateway
 */
export function createOpenAIClient(env: Env) {
    const apiKey = env.OPENAI_API_KEY;

    if (!apiKey || !env.CLOUDFLARE_ACCOUNT_ID) {
        throw new Error("Missing OPENAI_API_KEY or CLOUDFLARE_ACCOUNT_ID in environment variables");
    }

    return new OpenAI({
        apiKey: apiKey,
        baseURL: getAIGatewayUrl(env, { provider: "openai" }),
        defaultHeaders: {
            'cf-aig-authorization': `Bearer ${env.CF_AIG_TOKEN}`,
        },
    });
}

export function getOpenAIModel(env: Env): string {
    return env.DEFAULT_OPENAI_MODEL || "gpt-4o";
}

/**
 * Standard query to OpenAI
 */
export async function queryOpenAI(
    env: Env,
    prompt: string,
    systemPrompt?: string
): Promise<string> {
    const client = createOpenAIClient(env);
    const model = getOpenAIModel(env);

    try {
        const messages: any[] = [];
        if (systemPrompt) {
            messages.push({ role: "system", content: systemPrompt });
        }
        messages.push({ role: "user", content: prompt });

        const completion = await client.chat.completions.create({
            model: model,
            messages: messages,
        });

        return completion.choices[0].message.content || "";
    } catch (error) {
        console.error("OpenAI Query Error:", error);
        throw error;
    }
}

export async function queryOpenAIStructured(
    env: Env,
    prompt: string,
    schema: object,
    systemPrompt?: string
): Promise<any> {
    const client = createOpenAIClient(env);
    const model = getOpenAIModel(env);

    try {
        const messages: any[] = [];
        if (systemPrompt) {
            messages.push({ role: "system", content: systemPrompt });
        }
        messages.push({ role: "user", content: prompt });

        const completion = await client.chat.completions.create({
            model: model,
            messages: messages,
            response_format: { type: "json_object" }
        });

        const text = completion.choices[0].message.content || "{}";
        return JSON.parse(text);
    } catch (error) {
        console.error("OpenAI Structured Error:", error);
        throw error;
    }
}

/**
 * List available OpenAI models
 */
export async function getOpenAIModels(env: Env): Promise<OpenAI.Models.Model[]> {
    if (!env.OPENAI_API_KEY) return [];

    try {
        const client = new OpenAI({ apiKey: env.OPENAI_API_KEY });
        const list = await client.models.list();
        return list.data;
    } catch (error) {
        console.error("OpenAI List Models Error:", error);
        return [];
    }
}