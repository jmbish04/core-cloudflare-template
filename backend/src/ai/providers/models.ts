// import { getCloudflareModels } from "../utils/cloudflare"
import { getGeminiModels } from "./gemini"
import { getOpenAIModels } from "./openai"
// import { getAnthropicModels } from "./anthropic"
import { Env } from "../../types"

export type ModelInfo = { id: string; realId?: string }

export const MODEL_MAP: {
  [prefix: string]: ModelInfo[]
} = {
  gpt: [
    {
      id: "gpt-3.5-turbo",
    },
    {
      id: "gpt-4-turbo",
    },
    {
      id: "gpt-4o",
    },
    {
      id: "gpt-4o-mini",
    },
  ],
  openai: [
    {
      id: "openai-o1",
    },
    {
      id: "openai-o1-mini",
    },
    {
      id: "openai-o1-preview",
    },
    {
      id: "openai-o3-mini",
    },
  ],
  claude: [
    {
      id: "claude-3-haiku",
      realId: "claude-3-haiku-20240307",
    },
    {
      id: "claude-3-sonnet",
      realId: "claude-3-sonnet-20240229",
    },
    {
      id: "claude-3-opus",
      realId: "claude-3-opus-20240229",
    },
    {
      id: "claude-3.5-haiku",
      realId: "claude-3-5-haiku-latest",
    },
    {
      id: "claude-3.5-sonnet",
      realId: "claude-3-5-sonnet-latest",
    },
  ],
  gemini: [
    // --- Gemini 3 (Preview) ---
    { id: "gemini-3-pro", realId: "gemini-3-pro-preview" }, //  [oai_citation:0‡Google AI for Developers](https://ai.google.dev/gemini-api/docs/gemini-3?utm_source=chatgpt.com)
    { id: "gemini-3-pro-image", realId: "gemini-3-pro-image-preview" }, //  [oai_citation:1‡Google AI for Developers](https://ai.google.dev/gemini-api/docs/gemini-3?utm_source=chatgpt.com)

    // --- Gemini 2.5 (Stable) ---
    { id: "gemini-2.5-pro" }, //  [oai_citation:2‡Google AI for Developers](https://ai.google.dev/gemini-api/docs/models?utm_source=chatgpt.com)
    { id: "gemini-2.5-flash" }, //  [oai_citation:3‡Google AI for Developers](https://ai.google.dev/gemini-api/docs/models?utm_source=chatgpt.com)
    { id: "gemini-2.5-flash-lite" }, //  [oai_citation:4‡Google AI for Developers](https://ai.google.dev/gemini-api/docs/models?utm_source=chatgpt.com)
    { id: "gemini-2.5-flash-image" }, // stable name  [oai_citation:5‡Google AI for Developers](https://ai.google.dev/gemini-api/docs/pricing?utm_source=chatgpt.com)

    // --- Gemini 2.5 (Preview variants you cited) ---
    { id: "gemini-2.5-flash-preview-09-2025" }, //  [oai_citation:6‡Google AI for Developers](https://ai.google.dev/gemini-api/docs/pricing?utm_source=chatgpt.com)
    { id: "gemini-2.5-flash-lite-preview-09-2025" }, //  [oai_citation:7‡Google AI for Developers](https://ai.google.dev/gemini-api/docs/pricing?utm_source=chatgpt.com)

    // --- Gemini 2.5 (Audio / Live / TTS previews) ---
    { id: "gemini-2.5-flash-native-audio-preview-12-2025" }, //  [oai_citation:8‡Google AI for Developers](https://ai.google.dev/gemini-api/docs/models?utm_source=chatgpt.com)
    { id: "gemini-2.5-flash-native-audio-preview-09-2025" }, //  [oai_citation:9‡Google AI for Developers](https://ai.google.dev/gemini-api/docs/models?utm_source=chatgpt.com)
    { id: "gemini-2.5-flash-preview-tts" }, //  [oai_citation:10‡Google AI for Developers](https://ai.google.dev/gemini-api/docs/pricing?utm_source=chatgpt.com)
    { id: "gemini-2.5-pro-preview-tts" }, //  [oai_citation:11‡Google AI for Developers](https://ai.google.dev/gemini-api/docs/models?utm_source=chatgpt.com)

    // --- Gemini 2.0 (Back-compat / previous models) ---
    { id: "gemini-2.0-flash" }, //  [oai_citation:12‡Google AI for Developers](https://ai.google.dev/gemini-api/docs/models?utm_source=chatgpt.com)
    { id: "gemini-2.0-flash-001" }, // stable variant  [oai_citation:13‡Google AI for Developers](https://ai.google.dev/gemini-api/docs/models?utm_source=chatgpt.com)
    { id: "gemini-2.0-flash-lite" }, //  [oai_citation:14‡Google AI for Developers](https://ai.google.dev/gemini-api/docs/models?utm_source=chatgpt.com)
    { id: "gemini-2.0-flash-lite-001" }, // stable variant  [oai_citation:15‡Google AI for Developers](https://ai.google.dev/gemini-api/docs/models?utm_source=chatgpt.com)
    { id: "gemini-2.0-pro", realId: "gemini-2.0-pro-exp-02-05" }, // User requested alias

    // Older aliases you had (keep if your code relies on them)
    { id: "gemini-1.5-pro", realId: "gemini-1.5-pro-latest" },
    { id: "gemini-1.5-flash", realId: "gemini-1.5-flash-latest" },
    { id: "gemini-pro" }
  ],
}

export const MODELS = Object.values(MODEL_MAP).flat()

export const MODEL_PREFIXES = Object.keys(MODEL_MAP)



export async function getAllModels(env: Env, includeOllama?: boolean | "required") {
  let models = [...MODELS]

  const [geminiModels, openaiModels] =
    await Promise.all([
      getGeminiModels(env),
      getOpenAIModels(env),
      // getAnthropicModels(),
      // getCloudflareModels(),
    ])



  const allModels = [
    ...models,
    ...geminiModels,
    ...openaiModels,
    // ...anthropicModels,
    // ...cloudflareModels,

  ]

  // Deduplicate by ID
  const modelMap = new Map<string, ModelInfo>()
  for (const m of allModels) {
    modelMap.set(m.id, m)
  }

  return Array.from(modelMap.values())
}

export function getCheapModelId(modelId: string) {
  if (modelId.startsWith("gpt-")) return "gpt-4o-mini"

  if (modelId.startsWith("claude-")) return "claude-3-haiku-20240307"

  if (modelId.startsWith("gemini-")) return "gemini-pro"

  if (modelId.startsWith("openai-")) return "gpt-4o-mini"

  return modelId
}

export function toProviderModelId(modelId: string) {
  if (modelId.startsWith("groq-")) {
    return modelId.replace("groq-", "")
  }
  return modelId
}




// End of file
