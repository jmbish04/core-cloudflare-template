import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { CodeBlock, CodeBlockCode } from "@/components/ui/code-block";

export default function AIConfig() {
    return (
        <div className="space-y-6 container mx-auto py-10 max-w-4xl">
            <div className="space-y-2">
                <h1 className="text-4xl font-extrabold tracking-tight">AI Configuration</h1>
                <p className="text-xl text-muted-foreground">
                    Managing LLM Providers and Inference.
                </p>
            </div>

            <div className="space-y-4">
                <h2 className="text-2xl font-bold">Provider Abstraction</h2>
                <Card>
                    <CardHeader>
                        <CardTitle>backend/src/lib/ai-provider.ts</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <p className="text-muted-foreground">
                            This module unifies calls to different AI providers (Workers AI, OpenAI, or Gemini) into a single interface.
                        </p>
                    </CardContent>
                </Card>

                <h2 className="text-2xl font-bold pt-4">Switching Providers</h2>
                <div className="grid gap-4 md:grid-cols-2">
                    <Card>
                        <CardHeader>
                            <CardTitle>Environment Variables</CardTitle>
                            <CardDescription>Managed via .dev.vars or secrets</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <CodeBlock>
                                <CodeBlockCode
                                    code={`# .dev.vars
AI_PROVIDER_TYPE="openai" # or "gemini", "workers-ai"
OPENAI_API_KEY="sk-..."`}
                                    language="bash"
                                    theme="github-dark"
                                />
                            </CodeBlock>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Workers AI Model Binding</CardTitle>
                            <CardDescription>wrangler.jsonc</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm text-muted-foreground mb-4">
                                If using `workers-ai`, ensure the binding is present:
                            </p>
                            <CodeBlock>
                                <CodeBlockCode
                                    code={`"ai": {
  "binding": "AI"
}`}
                                    language="json"
                                    theme="github-dark"
                                />
                            </CodeBlock>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
