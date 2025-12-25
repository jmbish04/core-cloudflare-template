/**
 * @module WorkerAI
 * @description Centralized utility module for interacting with Cloudflare Workers AI.
 * This module abstracts the complexity of model selection, prompting strategies, 
 * and response parsing. It is designed to be the single source of truth for all AI operations.
 * 
 * Capabilities:
 * 1. `generateText`: Unstructured reasoning using high-intelligence models (GPT-OSS-120B). Supports HTML sanitization.
 * 2. `generateStructured`: Structured data extraction using schema-enforcing models (Llama 3.3).
 * 3. `generateEmbedding`: Vector embedding generation using the environment-configured model.
 * 
 * @requires Env - The Cloudflare Worker environment bindings.
 * @requires sanitizeAndFormatResponse - Utility for cleaning AI output for frontend display.
 */

import { Env } from "../../types";
import { cleanJsonOutput, sanitizeAndFormatResponse } from "../utils/sanitizer";
import type OpenAI from 'openai';

// --- Model Configuration ---

/** 
 * @constant REASONING_MODEL 
 * @description GPT-OSS-120B is selected for its high reasoning capabilities. 
 * It is used via the Responses API for broad analysis, brainstorming, and drafting.
 */
const REASONING_MODEL = "@cf/openai/gpt-oss-120b";

/** 
 * @constant STRUCTURING_MODEL 
 * @description Llama 3.3 70B is selected for its ability to strictly adhere to 
 * JSON schemas via the 'response_format' parameter.
 */
const STRUCTURING_MODEL = "@cf/meta/llama-3.3-70b-instruct-fp8-fast";

// --- Types ---

export interface ReasoningOptions {
  /** Constrains effort on reasoning. 
   * - 'low': Faster, superficial answer.
   * - 'medium': Balanced (Default).
   * - 'high': Deep thought, better for complex architectural questions.
   */
  effort?: "low" | "medium" | "high";

  /** Controls the verbosity of the reasoning summary returned by the model.
   */
  summary?: "concise" | "detailed" | "auto";

  /** If true, the output will be run through the `sanitizeAndFormatResponse` utility.
   * This converts Markdown to safe HTML and strips unsafe tags. 
   * Use this when displaying the result directly in the Frontend.
   * @default false
   */
  sanitize?: boolean;
}

export interface StructuredOptions {
  /** Constrains effort on the initial reasoning pass before structuring. */
  reasoningEffort?: "low" | "medium" | "high";
  /** Optional system prompt to guide the final JSON formatting step. */
  structuringInstruction?: string;
}

// OpenAI Type Aliases
type AIResponse = OpenAI.Chat.Completions.ChatCompletion;
type ChatCompletionMessageParam = OpenAI.Chat.Completions.ChatCompletionMessageParam;
type ChatCompletionTool = OpenAI.Chat.Completions.ChatCompletionTool;
type ChatCompletionToolChoiceOption = OpenAI.Chat.Completions.ChatCompletionToolChoiceOption;

// --- Shared API Handler ---

/**
 * Calls the Cloudflare AI API using the OpenAI-compatible Responses endpoint.
 * Patterned after: https://api.cloudflare.com/client/v4/accounts/${ACCOUNT_ID}/ai/v1/responses
 */
async function callCloudflareAPI(
  env: Env,
  messages: ChatCompletionMessageParam[],
  model: string,
  tools?: ChatCompletionTool[],
  toolChoice: ChatCompletionToolChoiceOption = 'auto',
  response_format?: OpenAI.Chat.Completions.ChatCompletionCreateParams['response_format']
): Promise<AIResponse> {
  if (!env.CLOUDFLARE_ACCOUNT_ID) {
    throw new Error("CLOUDFLARE_ACCOUNT_ID is not set.");
  }
  if (!env.CLOUDFLARE_AI_GATEWAY_TOKEN) {
    throw new Error("CLOUDFLARE_AI_GATEWAY_TOKEN is not set.");
  }

  const response = await fetch(
    `https://api.cloudflare.com/client/v4/accounts/${env.CLOUDFLARE_ACCOUNT_ID}/ai/v1/responses`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${env.CLOUDFLARE_AI_GATEWAY_TOKEN}`
      },
      body: JSON.stringify({
        model,
        messages,
        ...(tools && { tools, tool_choice: toolChoice }),
        ...(response_format && { response_format })
      })
    }
  );

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`API call failed: ${response.status} - ${errorText}`);
  }

  // The endpoint returns an OpenAI-compatible response object
  return response.json() as Promise<AIResponse>;
}

// --- Core AI Functions ---

/**
 * Generates unstructured text using a high-reasoning model (GPT-OSS-120B).
 * 
 * Refactored to use the REST API via `callCloudflareAPI`.
 * 
 * @param env - The Cloudflare Worker environment bindings
 * @param input - The user prompt or input text to analyze
 * @param systemInstruction - Optional system context or persona instructions
 * @param options - Configuration for reasoning effort and output sanitization
 * @returns A string containing the model's response. If `options.sanitize` is true, returns HTML.
 */
export async function generateText(
  env: Env,
  input: string,
  systemInstruction?: string,
  options?: ReasoningOptions
): Promise<string> {
  // Inject reasoning options into the system prompt since the OpenAI-compatible API 
  // currently does not explicitly support the 'reasoning' payload key for all models 
  // in the standard schema.
  let effectiveSystemPrompt = systemInstruction || "You are a helpful AI assistant.";

  if (options) {
    effectiveSystemPrompt += `\n\n[System Configuration]\nReasoning Effort: ${options.effort || "medium"}\nSummary Style: ${options.summary || "concise"}`;
  }

  const messages: ChatCompletionMessageParam[] = [
    { role: "system", content: effectiveSystemPrompt },
    { role: "user", content: input }
  ];

  try {
    const response = await callCloudflareAPI(env, messages, REASONING_MODEL);

    const choice = response.choices[0];
    let textResult = choice?.message?.content || "";

    // Apply sanitization if requested
    if (options?.sanitize) {
      return sanitizeAndFormatResponse(textResult);
    }

    return textResult;
  } catch (error) {
    console.error("Worker AI Generation Error:", error);
    throw new Error(`Failed to generate text: ${error instanceof Error ? error.message : String(error)}`);
  }
}

/**
 * Generates a strictly typed JSON object using a 2-step Chain-of-Thought process.
 * 
 * Process:
 * 1. Runs the prompt through the Reasoning Model (GPT-OSS-120B) for analysis.
 * 2. Feeds that analysis into the Structuring Model (Llama 3.3) with a JSON Schema.
 * 
 * @template T - The expected TypeScript interface of the returned JSON.
 * @param env - The Cloudflare Worker environment bindings
 * @param prompt - The input prompt describing the data to generate or extract
 * @param jsonSchema - The JSON Schema object defining the structure of T
 * @param options - Configuration for the reasoning pass
 * @returns A promise resolving to the structured object T
 */
export async function generateStructured<T = any>(
  env: Env,
  prompt: string,
  jsonSchema: Record<string, unknown>, // Using stricter type than object
  options?: StructuredOptions
): Promise<T> {
  try {
    // --- Step 1: Reasoning Phase ---
    // We ask the "smart" model to think about the problem without JSON constraints.
    // FORCE sanitize: false because we need raw markdown/text for the next step.
    const reasoningOutput = await generateText(
      env,
      prompt,
      "Analyze the following input comprehensively. Provide a detailed analysis that covers all aspects required.",
      { effort: options?.reasoningEffort || "high", sanitize: false }
    );

    // Validate reasoning output before proceeding
    if (!reasoningOutput || reasoningOutput.trim().length === 0) {
      console.error("[generateStructured] Reasoning model returned empty output for prompt:", prompt);
      throw new Error("Reasoning model returned no content. Cannot proceed to structuring phase.");
    }

    // --- Step 2: Structuring Phase ---
    // We ask the "compliant" model to map that reasoning into the schema.
    const structuringPrompt = options?.structuringInstruction
      || "You are a data extraction engine. Extract the information from the analysis below and format it strictly according to the JSON schema.";

    const messages: ChatCompletionMessageParam[] = [
      { role: "system", content: structuringPrompt },
      { role: "user", content: `Analysis Content:\n${reasoningOutput}` }
    ];

    const response = await callCloudflareAPI(
      env,
      messages,
      STRUCTURING_MODEL,
      undefined,
      'auto',
      {
        type: "json_schema",
        json_schema: {
          name: "result", // Standard name
          schema: jsonSchema,
          strict: true
        }
      }
    );

    const choice = response.choices[0];
    const content = choice?.message?.content;

    if (!content) {
      throw new Error("Structuring model returned no content.");
    }

    // Llama 3.3 with response_format should return valid JSON string
    return JSON.parse(cleanJsonOutput(content)) as T;

  } catch (error) {
    console.error("Worker AI Structured Chain Error:", error);
    throw error;
  }
}

/**
 * Generates vector embeddings for a given text using the environment-configured model.
 * 
 * Note: This still uses `env.AI.run` for now, but adheres to the new module structure.
 * 
 * @param env - The full Worker Environment object (must contain AI and DEFAULT_MODEL_EMBEDDING).
 * @param text - The text string to embed.
 * @returns A promise resolving to an array of numbers (the vector).
 */
export async function generateEmbedding(
  env: Env,
  text: string
): Promise<number[]> {
  // Access model from environment variable (set in wrangler.jsonc)
  // @ts-ignore - Assuming Env has this property added via wrangler
  const model = env.DEFAULT_MODEL_EMBEDDING;

  if (!model) {
    throw new Error("DEFAULT_MODEL_EMBEDDING is not set in environment variables.");
  }

  try {
    // We can keep using env.AI.run for embeddings as it's efficient
    const response = await env.AI.run(model as any, { text: [text] });
    return (response as any).data[0];
  } catch (error) {
    console.error(`Worker AI Embedding Error (${model}):`, error);
    throw error;
  }
}


/**
 * Rewrites a user query into a technical search query optimized for Cloudflare Docs.
 * Injects context about bindings, libraries, and code snippets.
 * 
 * @param env - Cloudflare Env bindings
 * @param question - The user's original question
 * @param context - Optional context object containing code analysis data
 * @returns The rewritten search query string
 */
export async function rewriteQuestionForMCP(
  env: Env,
  question: string,
  context?: {
    bindings?: string[];
    libraries?: string[];
    tags?: string[];
    codeSnippets?: Array<{ file_path: string; code: string; relation: string }>;
  }
): Promise<string> {
  let prompt = `Original Question: ${question}\n\n`;

  if (context) {
    if (context.bindings?.length) prompt += `Bindings: ${context.bindings.join(", ")}\n`;
    if (context.libraries?.length) prompt += `Libraries: ${context.libraries.join(", ")}\n`;
    if (context.tags?.length) prompt += `Tags: ${context.tags.join(", ")}\n`;
    if (context.codeSnippets?.length) {
      prompt += `\nCode Context:\n`;
      context.codeSnippets.forEach(s => {
        prompt += `File: ${s.file_path} (${s.relation})\n${s.code.substring(0, 500)}...\n\n`;
      });
    }
  }

  const schema = {
    type: "object",
    properties: {
      rewritten_question: {
        type: "string",
        description: "A technical, search-optimized version of the question including relevant context."
      }
    },
    required: ["rewritten_question"],
    additionalProperties: false
  };

  const result = await generateStructured<{ rewritten_question: string }>(
    env,
    prompt,
    schema,
    { structuringInstruction: "Rewrite the user question to be clear, comprehensive, and optimized for querying Cloudflare documentation." }
  );

  return result.rewritten_question;
}

/**
 * Analyzes a documentation response to determine if it answers the user's question
 * and identifies follow-up questions for missing information.
 * 
 * @param env - Cloudflare Env bindings
 * @param originalQuestion - The user's question
 * @param mcpResponse - The data returned from the documentation search
 * @returns Structured analysis and follow-up questions
 */
export async function analyzeResponseAndGenerateFollowUps(
  env: Env,
  originalQuestion: string,
  mcpResponse: any
): Promise<{ analysis: string; followUpQuestions: string[] }> {
  const prompt = `Original Question: ${originalQuestion}\n\nDocumentation Response: ${JSON.stringify(mcpResponse, null, 2)}`;

  const schema = {
    type: "object",
    properties: {
      analysis: {
        type: "string",
        description: "Analysis of whether the response answers the question and what gaps remain."
      },
      followUpQuestions: {
        type: "array",
        items: { type: "string" },
        description: "2-3 specific follow-up questions to fill identified gaps."
      }
    },
    required: ["analysis", "followUpQuestions"],
    additionalProperties: false
  };

  return await generateStructured(
    env,
    prompt,
    schema,
    { structuringInstruction: "Analyze the response quality and identify gaps." }
  );
}

/**
 * Analyzes a code comment to determine if it implies a need for Cloudflare services.
 * 
 * @param env - Cloudflare Env bindings
 * @param comment - The code comment text
 * @param context - File location context
 * @returns structured analysis including relevance boolean and specific questions
 */
export async function analyzeCommentForCloudflare(
  env: Env,
  comment: string,
  context?: { filePath?: string; line?: number }
): Promise<{
  isCloudflareRelated: boolean;
  cloudflareContext?: string;
  questions: string[];
}> {
  const prompt = `Code Comment: "${comment}"\nLocation: ${context?.filePath || "unknown"}:${context?.line || 0}`;

  const schema = {
    type: "object",
    properties: {
      isCloudflareRelated: { type: "boolean" },
      cloudflareContext: { type: "string" },
      questions: { type: "array", items: { type: "string" } }
    },
    required: ["isCloudflareRelated", "questions"],
    additionalProperties: false
  };

  return await generateStructured(
    env,
    prompt,
    schema,
    { structuringInstruction: "Determine if this comment implies a need for Cloudflare services and generate technical questions." }
  );
}

// --- Backward Compatibility Exports ---
// These ensure existing code doesn't break while migrating to the new signatures.
// Note: We've changed the first argument from generic AiBinding to strictly Env.
// Consumers passing just env.AI logic will need to update to pass `env`.

export const queryWorkerAI = generateText;
export const queryWorkerAIStructured = async (env: Env, prompt: string, schema: Record<string, unknown>, systemPrompt?: string) => {
  return generateStructured(env, prompt, schema, { structuringInstruction: systemPrompt });
}