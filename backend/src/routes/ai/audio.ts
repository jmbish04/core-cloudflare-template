import { OpenAPIHono, createRoute, z } from '@hono/zod-openapi'
import { Env } from '../../types'

const app = new OpenAPIHono<{ Bindings: Env }>()

// STT Schema
const TranscribeRequestSchema = z.object({
    audio: z.string().describe('Base64 encoded audio data'), // Simplified for JSON transport, or use multipart
    language: z.string().optional()
})

// TTS Schema
const GenerateAudioRequestSchema = z.object({
    text: z.string(),
    voice: z.string().optional(),
    provider: z.enum(['openai', 'gemini', 'workers-ai']).optional().default('workers-ai')
})

// TTS Endpoint
app.openapi(
    createRoute({
        method: 'post',
        path: '/generate',
        tags: ['Audio'],
        summary: 'Convert text to speech (TTS)',
        request: {
            body: {
                content: {
                    'application/json': {
                        schema: GenerateAudioRequestSchema
                    }
                }
            }
        },
        responses: {
            200: {
                content: {
                    'audio/mpeg': {
                        schema: z.string().openapi({ format: 'binary' })
                    }
                },
                description: 'Audio stream',
            },
            500: {
                content: {
                    'text/plain': {
                        schema: z.string()
                    }
                },
                description: 'Server Error',
            },
        },
    }),
    async (c) => {
        const { text, provider, voice } = c.req.valid('json')

        if (!c.env.AI) {
            return c.text("Server Error: 'AI' binding is missing.", 500);
        }

        // Default to Workers AI for now, could be switched based on provider
        const model = '@cf/deepgram/aura-1'; // Default TTS model for Workers AI

        try {
            // Workers AI TTS returns a ReadableStream
            const response = await c.env.AI.run(model as any, { text });

            // Return the stream directly with correct content type
            return new Response(response as any, {
                headers: { 'Content-Type': 'audio/mpeg' }
            }) as any;

        } catch (error: any) {
            return c.text(`TTS Error: ${error.message}`, 500);
        }
    }
)

// STT Endpoint
app.openapi(
    createRoute({
        method: 'post',
        path: '/transcribe',
        tags: ['Audio'],
        summary: 'Convert speech to text (STT)',
        request: {
            body: {
                content: {
                    'application/json': {
                        schema: TranscribeRequestSchema
                    }
                }
            }
        },
        responses: {
            200: {
                content: {
                    'application/json': {
                        schema: z.object({ text: z.string() })
                    }
                },
                description: 'Transcription result',
            },
            500: {
                content: {
                    'application/json': {
                        schema: z.object({ text: z.string() })
                    }
                },
                description: 'Server Error',
            },
        },
    }),
    async (c) => {
        const { audio } = c.req.valid('json');

        if (!c.env.AI) {
            return c.json({ text: "Server Error: 'AI' binding is missing." }, 500);
        }

        try {
            // Convert base64 string to number array for Workers AI
            const binaryString = atob(audio);
            const bytes = new Uint8Array(binaryString.length);
            for (let i = 0; i < binaryString.length; i++) {
                bytes[i] = binaryString.charCodeAt(i);
            }
            const audioInput = [...bytes]; // Workers AI expects number[] for audio input often, or standard blob handling

            const response = await c.env.AI.run('@cf/openai/whisper', {
                audio: audioInput
            });

            return c.json({
                text: (response as any).text || "No text detected"
            })
        } catch (error: any) {
            return c.json({ text: `STT Error: ${error.message}` }, 500);
        }
    }
)

export default app
