export type ModelInfo = { id: string; realId?: string }

export const MODEL_MAP: {
    [prefix: string]: ModelInfo[]
} = {
    gpt: [
        { id: "gpt-3.5-turbo" },
        { id: "gpt-4-turbo" },
        { id: "gpt-4o" },
        { id: "gpt-4o-mini" },
    ],
    openai: [
        { id: "openai-o1" },
        { id: "openai-o1-mini" },
        { id: "openai-o1-preview" },
        { id: "openai-o3-mini" },
    ],
    claude: [
        { id: "claude-3-haiku", realId: "claude-3-haiku-20240307" },
        { id: "claude-3-sonnet", realId: "claude-3-sonnet-20240229" },
        { id: "claude-3-opus", realId: "claude-3-opus-20240229" },
        { id: "claude-3.5-haiku", realId: "claude-3-5-haiku-latest" },
        { id: "claude-3.5-sonnet", realId: "claude-3-5-sonnet-latest" },
    ],
    gemini: [
        { id: "gemini-3-pro", realId: "gemini-3-pro-preview" },
        { id: "gemini-3-pro-image", realId: "gemini-3-pro-image-preview" },
        { id: "gemini-2.5-pro" },
        { id: "gemini-2.5-flash" },
        { id: "gemini-2.5-flash-lite" },
        { id: "gemini-2.5-flash-image" },
        { id: "gemini-2.5-flash-preview-09-2025" },
        { id: "gemini-2.5-flash-lite-preview-09-2025" },
        { id: "gemini-2.5-flash-native-audio-preview-12-2025" },
        { id: "gemini-2.5-flash-native-audio-preview-09-2025" },
        { id: "gemini-2.5-flash-preview-tts" },
        { id: "gemini-2.5-pro-preview-tts" },
        { id: "gemini-2.0-flash" },
        { id: "gemini-2.0-flash-001" },
        { id: "gemini-2.0-flash-lite" },
        { id: "gemini-2.0-flash-lite-001" },
        { id: "gemini-2.0-pro", realId: "gemini-2.0-pro-exp-02-05" },
        { id: "gemini-1.5-pro", realId: "gemini-1.5-pro-latest" },
        { id: "gemini-1.5-flash", realId: "gemini-1.5-flash-latest" },
        { id: "gemini-pro" }
    ],
}

export const MODELS = Object.values(MODEL_MAP).flat()
export const MODEL_PREFIXES = Object.keys(MODEL_MAP)
