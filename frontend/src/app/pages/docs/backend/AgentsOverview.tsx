import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { Bot, Hammer, BrainCircuit } from "lucide-react";

export default function AgentsOverview() {
    return (
        <div className="space-y-6 container mx-auto py-10 max-w-4xl">
            <div className="space-y-2">
                <h1 className="text-4xl font-extrabold tracking-tight">Agents System</h1>
                <p className="text-xl text-muted-foreground">
                    Autonomous, tool-using Durable Objects.
                </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
                <Card>
                    <CardHeader>
                        <Bot className="w-8 h-8 mb-2 text-primary" />
                        <CardTitle>BaseAgent Pattern</CardTitle>
                        <CardDescription>backend/src/agents/base</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <p className="text-sm text-muted-foreground mb-4">
                            The core abstraction for all agents. Handles:
                        </p>
                        <ul className="list-disc pl-5 space-y-1 text-sm text-muted-foreground">
                            <li>State management (Durable Object storage)</li>
                            <li>LLM context window management</li>
                            <li>Tool execution and result parsing</li>
                            <li>Inter-agent communication</li>
                        </ul>
                        <div className="mt-4">
                            <Link to="/docs/backend/base-agent" className="text-primary hover:underline font-medium">
                                Read Deep Dive &rarr;
                            </Link>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <Hammer className="w-8 h-8 mb-2 text-primary" />
                        <CardTitle>Tool Standard</CardTitle>
                        <CardDescription>backend/src/agents/tools</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <p className="text-sm text-muted-foreground mb-4">
                            Tools are typed functions exposed to the LLM.
                        </p>
                        <ul className="list-disc pl-5 space-y-1 text-sm text-muted-foreground">
                            <li>Zod schema validation for arguments</li>
                            <li>JSON-serializable outputs</li>
                            <li>Atomic and stateless (mostly)</li>
                        </ul>
                    </CardContent>
                </Card>
            </div>

            <div className="space-y-4">
                <h2 className="text-2xl font-bold">Directory Structure</h2>
                <Card>
                    <CardContent className="p-6 font-mono text-sm">
                        <div className="space-y-2">
                            <div className="flex items-center gap-2">
                                <span className="text-primary">backend/src/agents/</span>
                            </div>
                            <div className="pl-6 border-l border-border space-y-2">
                                <div className="flex items-center gap-2">
                                    <span>base/</span>
                                    <span className="text-muted-foreground text-xs">// Core classes (Agent, Logger)</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <span>tools/</span>
                                    <span className="text-muted-foreground text-xs">// Shared tool definitions</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <span>orchestrator.ts</span>
                                    <span className="text-muted-foreground text-xs">// Main coordinator agent</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <span>rag.ts</span>
                                    <span className="text-muted-foreground text-xs">// Knowledge retrieval agent</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <span>sandbox.ts</span>
                                    <span className="text-muted-foreground text-xs">// Code execution agent</span>
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
