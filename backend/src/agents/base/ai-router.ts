
import { z, ZodType } from "../../utils/schema";
import { zodToJsonSchema } from "zod-to-json-schema";
import { Env } from "../../types";
import { generateText as queryWorkerAI, generateStructured as queryWorkerAIStructured } from "../../ai/providers/worker-ai";
import { queryGemini, queryGeminiStructured } from "../../ai/providers/gemini";
import { queryOpenAI, queryOpenAIStructured } from "../../ai/providers/openai";

export type AiProvider = 'gemini' | 'openai' | 'worker-ai';

export async function routeTextGeneration(
    env: Env,
    prompt: string,
    systemContext: string | undefined,
    provider: AiProvider,
    modelName?: string,
    context?: { traceId?: string }
): Promise<string> {
    if (provider === 'worker-ai') {
        return queryWorkerAI(env, prompt, systemContext || "You are a helpful assistant.", { effort: 'medium' });
    }
    if (provider === 'gemini') {
        return queryGemini(env, prompt, systemContext);
    }
    if (provider === 'openai') {
        return queryOpenAI(env, prompt, systemContext);
    }
    throw new Error(`Unknown provider: ${provider}`);
}

export async function routeStructuredGeneration<T>(
    env: Env,
    prompt: string,
    schema: ZodType<T>,
    provider: AiProvider,
    modelName?: string,
    context?: { traceId?: string }
): Promise<T> {
    const jsonSchema = zodToJsonSchema(schema as any);

    if (provider === 'worker-ai') {
        return queryWorkerAIStructured(env, prompt, jsonSchema as any);
    }
    if (provider === 'gemini') {
        return queryGeminiStructured(env, prompt, jsonSchema, undefined);
    }
    if (provider === 'openai') {
        return queryOpenAIStructured(env, prompt, jsonSchema, undefined);
    }
    throw new Error(`Unknown provider: ${provider}`);
}
