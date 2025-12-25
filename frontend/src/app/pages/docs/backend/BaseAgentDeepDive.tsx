import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { CodeBlock, CodeBlockCode } from "@/components/ui/code-block";
import { Button } from "@/components/ui/button";
import { Copy } from "lucide-react";
import { Separator } from "@/components/ui/separator";

export default function BaseAgentDeepDive() {
    const copyPrompt = () => {
        const text = `I am creating a new sub-agent named [AGENT_NAME] in \`backend/src/agents/\`.
1. Inherit from \`BaseAgent\`.
2. It requires the following specific tools: [LIST TOOLS].
3. Register it in \`backend/src/agents/index.ts\` and expose a route in \`backend/src/routes/\`.
4. Ensure it utilizes the shared \`ai-provider.ts\` for LLM calls.`;
        navigator.clipboard.writeText(text);
        alert("Extension prompt copied!");
    };

    return (
        <div className="space-y-6 container mx-auto py-10 max-w-4xl">
            <div className="space-y-2">
                <h1 className="text-4xl font-extrabold tracking-tight">BaseAgent Deep Dive</h1>
                <p className="text-xl text-muted-foreground">
                    The foundation of the Multi-Agent System.
                </p>
            </div>

            <div className="space-y-4">
                <h2 className="text-2xl font-bold">Core Methods</h2>
                <div className="grid gap-4">
                    <Card>
                        <CardHeader>
                            <CardTitle className="font-mono text-lg text-primary">handleMessage(message: AgentMessage)</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-muted-foreground">
                                The main entry point for the agent loop. It:
                            </p>
                            <ol className="list-decimal pl-5 mt-2 space-y-1 text-sm text-foreground">
                                <li>Persists the incoming user message to <code>this.history</code>.</li>
                                <li>Retrieves context from the Vector DB (if RAG enabled).</li>
                                <li>Calls the LLM with the full context + tools.</li>
                                <li>Executes tools if requested by the LLM.</li>
                                <li>Recursively calls itself with tool outputs until final answer.</li>
                            </ol>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle className="font-mono text-lg text-primary">runTool(name, args)</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-muted-foreground">
                                Safe execution wrapper for tools. Handles exceptions and formats outputs as specific "Tool Result" messages for the LLM.
                            </p>
                        </CardContent>
                    </Card>
                </div>
            </div>

            <Separator />

            <div className="space-y-4">
                <h2 className="text-2xl font-bold">Extension Guide</h2>
                <p className="text-muted-foreground">
                    To create a new agent, sub-class <code>BaseAgent</code> and define its specialized toolset.
                </p>

                <Card className="bg-muted/30">
                    <CardHeader>
                        <CardTitle>New Agent Generator</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <p className="text-sm text-muted-foreground">
                            Copy this prompt to your AI assistant to generate a compliant new agent file.
                        </p>
                        <div className="relative">
                            <CodeBlock className="my-2 relative group">
                                <CodeBlockCode
                                    code={`I am creating a new sub-agent named [AGENT_NAME] in \`backend/src/agents/\`.
1. Inherit from \`BaseAgent\`.
2. It requires the following specific tools: [LIST TOOLS].
3. Register it in \`backend/src/agents/index.ts\` and expose a route in \`backend/src/routes/\`.
4. Ensure it utilizes the shared \`ai-provider.ts\` for LLM calls.`}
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
