import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { CodeBlock, CodeBlockCode } from "@/components/ui/code-block";
import { Button } from "@/components/ui/button";
import { Copy } from "lucide-react";

export default function Overview() {
    const copyPrompt = () => {
        const text = `I am initializing a new project using the "Core Cloudflare Template".
1. Review \`AGENTS.md\` and \`.agent/rules/\` for strict governance (Prisma-only, True Dark UI).
2. My new project details are: [ENTER DETAILS HERE].
3. Update \`wrangler.jsonc\` bindings and \`prisma/schema.prisma\` accordingly.
4. Do not break the existing health checks or modular agent structure.`;
        navigator.clipboard.writeText(text);
        // Basic feedback
        alert("Prompt copied to clipboard!");
    };

    return (
        <div className="space-y-6 container mx-auto py-10 max-w-4xl">
            <div className="space-y-2">
                <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl">Core Cloudflare Template</h1>
                <p className="text-xl text-muted-foreground">
                    The comprehensive architecture for building Agentic AI applications on Cloudflare Workers.
                </p>
            </div>

            <Card className="border-primary/20 bg-card/50 backdrop-blur-sm">
                <CardHeader>
                    <CardTitle>Tech Stack Summary</CardTitle>
                    <CardDescription>Batteries-included foundation for modern fullstack apps.</CardDescription>
                </CardHeader>
                <CardContent className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                        <h3 className="font-semibold text-lg flex items-center gap-2">Frontend</h3>
                        <ul className="list-disc pl-5 space-y-1 text-sm text-muted-foreground">
                            <li><span className="text-foreground font-medium">React Router v6</span> - Centralized routing</li>
                            <li><span className="text-foreground font-medium">Vite 5</span> - Blazing fast build tooling</li>
                            <li><span className="text-foreground font-medium">Shadcn/ui</span> - Accessible, reusable components</li>
                            <li><span className="text-foreground font-medium">Tailwind CSS</span> - True Dark utility-first styling</li>
                        </ul>
                    </div>
                    <div className="space-y-2">
                        <h3 className="font-semibold text-lg flex items-center gap-2">Backend</h3>
                        <ul className="list-disc pl-5 space-y-1 text-sm text-muted-foreground">
                            <li><span className="text-foreground font-medium">Hono v4</span> - Ultra-fast edge API framework</li>
                            <li><span className="text-foreground font-medium">Prisma ORM</span> - Type-safe database access with D1 adapter</li>
                            <li><span className="text-foreground font-medium">Cloudflare D1</span> - Serverless SQL database</li>
                            <li><span className="text-foreground font-medium">Workers AI</span> - Built-in LLM inference</li>
                        </ul>
                    </div>
                </CardContent>
            </Card>

            <div className="space-y-4">
                <h2 className="text-3xl font-bold tracking-tight">Template Usage</h2>
                <Card>
                    <CardHeader>
                        <CardTitle>Quick Start</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <p>Clone the repository to start a new project:</p>
                        <CodeBlock className="my-2">
                            <CodeBlockCode code="git clone <repository-url> my-new-project" language="bash" theme="github-dark" />
                        </CodeBlock>

                        <h3 className="font-semibold pt-4">AI Initialization Prompt</h3>
                        <p className="text-muted-foreground text-sm">Use this prompt with your AI coding assistant to correctly adopt the template's strict governance.</p>

                        <div className="relative">
                            <CodeBlock className="my-2 relative group">
                                <CodeBlockCode
                                    code={`I am initializing a new project using the "Core Cloudflare Template".
1. Review \`AGENTS.md\` and \`.agent/rules/\` for strict governance (Prisma-only, True Dark UI).
2. My new project details are: [ENTER DETAILS HERE].
3. Update \`wrangler.jsonc\` bindings and \`prisma/schema.prisma\` accordingly.
4. Do not break the existing health checks or modular agent structure.`}
                                    language="text"
                                    theme="github-dark"
                                />
                                <Button
                                    variant="secondary"
                                    size="sm"
                                    className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"
                                    onClick={copyPrompt}
                                >
                                    <Copy className="h-4 w-4 mr-2" /> Copy Prompt
                                </Button>
                            </CodeBlock>

                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
