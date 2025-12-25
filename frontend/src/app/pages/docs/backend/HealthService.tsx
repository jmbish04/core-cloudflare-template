
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CodeBlock, CodeBlockCode } from "@/components/ui/code-block";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Copy, Activity, BrainCircuit, Database } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function HealthServiceDoc() {
    const copyPrompt = () => {
        navigator.clipboard.writeText(`I have an existing Cloudflare Worker project.Please inject the "Core Health Service" into it:
1.  Add \`HealthTestDefinition\` & \`HealthTestResult\` to my \`schema.prisma\`.
2.  Copy \`backend/src/health/\` service logic, adapting imports to my structure.
3.  Create an \`env.AI\` binding if missing.
4.  Generate a basic "Database Connectivity" check to start.`);
        alert("Prompt copied!");
    };

    return (
        <div className="space-y-8 container mx-auto py-10 max-w-4xl">
            <div className="space-y-2">
                <h1 className="text-4xl font-extrabold flex items-center gap-3">
                    <Activity className="h-10 w-10 text-primary" />
                    Health Service
                </h1>
                <p className="text-xl text-muted-foreground">
                    A hybrid, data-driven reliability engine with AI self-healing.
                </p>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-lg flex items-center gap-2"><Database className="h-4 w-4" /> Hybrid Registry</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-sm text-muted-foreground">Combines hardcoded infrastructure checks with dynamic, database-defined tests (HTTP, SQL) configurable at runtime.</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-lg flex items-center gap-2"><BrainCircuit className="h-4 w-4" /> AI Diagnosis</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-sm text-muted-foreground">Automatically analyzes failure logs using <code>workers-ai</code> to pinpoint root causes and suggest git-grep remediation.</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-lg flex items-center gap-2">persistent History</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-sm text-muted-foreground">All test runs are archived in D1 for long-term reliability tracking and incident analysis.</p>
                    </CardContent>
                </Card>
            </div>

            <Tabs defaultValue="architecture">
                <TabsList>
                    <TabsTrigger value="architecture">Architecture</TabsTrigger>
                    <TabsTrigger value="ai-healing">AI Self-Healing</TabsTrigger>
                    <TabsTrigger value="retrofit">Retrofit Guide</TabsTrigger>
                </TabsList>

                <TabsContent value="architecture" className="space-y-4 mt-4">
                    <h2 className="text-2xl font-bold">Hybrid Execution Engine</h2>
                    <p>The service (`HealthService.ts`) executes a merged registry of checks:</p>
                    <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
                        <li><strong>Static Tests:</strong> Defined in `src/health/registry.ts`. Critical for code-level integrity (bindings, env vars).</li>
                        <li><strong>Dynamic Tests:</strong> Loaded from `HealthTestDefinition` in D1. Perfect for testing external APIs and internal routes.</li>
                    </ul>
                </TabsContent>

                <TabsContent value="ai-healing" className="space-y-4 mt-4">
                    <h2 className="text-2xl font-bold">Automated Root Cause Analysis</h2>
                    <p>When a test fails, the agent captures logs and feeds them into Llama-3 (via Workers AI) to generate a fix.</p>

                    <Card className="border-red-900/50 bg-red-950/10">
                        <CardHeader>
                            <CardTitle className="text-red-500">Example Failure Analysis</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-2 font-mono text-sm">
                            <div className="font-bold text-red-400">Error: 503 Service Unavailable</div>
                            <div className="p-3 bg-black/50 rounded border border-border">
                                <span className="text-blue-400">AI Analysis:</span><br />
                                "The upstream service API Gateway is rejecting connections.
                                Likely due to rate limiting.
                                <br /><br />
                                <strong>Remediation:</strong> Check `gateway-rl` logs and implement exponential backoff."
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>

                <TabsContent value="retrofit" className="space-y-4 mt-4">
                    <h2 className="text-2xl font-bold">Retrofit Existing Projects</h2>
                    <p>Use this prompt to inject the health engine into any legacy Cloudflare Worker project.</p>

                    <div className="relative">
                        <CodeBlock className="my-2 relative group">
                            <CodeBlockCode
                                code={`# Retrofit Request: Health Service Injection
I have an existing Cloudflare Worker project. Please inject the "Core Health Service" into it:
1.  Add \`HealthTestDefinition\` & \`HealthTestResult\` to my \`schema.prisma\`.
2.  Copy \`backend/src/health/\` service logic, adapting imports to my structure.
3.  Create an \`env.AI\` binding if missing.
4.  Generate a basic "Database Connectivity" check to start.`}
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
                </TabsContent>
            </Tabs>
        </div>
    );
}

