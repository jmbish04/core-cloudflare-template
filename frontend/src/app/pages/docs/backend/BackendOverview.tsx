import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { ArrowRight, Box, Cpu, Activity } from "lucide-react";

export default function BackendOverview() {
    return (
        <div className="space-y-8 container mx-auto py-10 max-w-4xl">
            <div className="space-y-2">
                <h1 className="text-4xl font-extrabold tracking-tight">Backend Architecture</h1>
                <p className="text-xl text-muted-foreground">
                    Cloudflare Workers + Hono + Prisma + Agents.
                </p>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
                <Link to="/docs/backend/agents" className="group">
                    <Card className="h-full hover:bg-muted/50 transition-colors">
                        <CardHeader>
                            <Box className="w-8 h-8 mb-2 text-primary" />
                            <CardTitle className="group-hover:text-primary transition-colors flex items-center gap-2">
                                Agents System <ArrowRight className="w-4 h-4 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                            </CardTitle>
                            <CardDescription>Modular agent orchestration</CardDescription>
                        </CardHeader>
                    </Card>
                </Link>
                <Link to="/docs/backend/ai" className="group">
                    <Card className="h-full hover:bg-muted/50 transition-colors">
                        <CardHeader>
                            <Cpu className="w-8 h-8 mb-2 text-primary" />
                            <CardTitle className="group-hover:text-primary transition-colors flex items-center gap-2">
                                AI Configuration <ArrowRight className="w-4 h-4 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                            </CardTitle>
                            <CardDescription>Multi-provider LLM setup</CardDescription>
                        </CardHeader>
                    </Card>
                </Link>
                <Link to="/docs/backend/health" className="group">
                    <Card className="h-full hover:bg-muted/50 transition-colors">
                        <CardHeader>
                            <Activity className="w-8 h-8 mb-2 text-primary" />
                            <CardTitle className="group-hover:text-primary transition-colors flex items-center gap-2">
                                Health Service <ArrowRight className="w-4 h-4 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                            </CardTitle>
                            <CardDescription>Robust observability</CardDescription>
                        </CardHeader>
                    </Card>
                </Link>
            </div>

            <div className="space-y-6">
                <h2 className="text-3xl font-bold tracking-tight">Core Principles</h2>

                <Card>
                    <CardHeader>
                        <CardTitle>Single Source of Truth: wrangler.jsonc</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground mb-4">
                            The <code>wrangler.jsonc</code> file defines the entire infrastructure:
                        </p>
                        <ul className="list-disc pl-5 space-y-2 text-sm">
                            <li><strong>Bindings:</strong> All D1 databases, AI bindings (`AI`), and KV namespaces are defined here.</li>
                            <li><strong>Environment Variables:</strong> Secure secrets are managed via `.dev.vars` (local) and `wrangler secret put` (production).</li>
                            <li><strong>Durable Objects:</strong> Class bindings for specialized agents (e.g., `OrchestratorAgent`).</li>
                        </ul>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Entry Point & Hono</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground mb-4">
                            <code>backend/src/index.ts</code> is the worker entry point. It initializes the Hono app, registers API routes, and handles standard middleware (CORS, Auth).
                        </p>
                    </CardContent>
                </Card>

                <Card className="border-red-900/40 bg-red-950/10">
                    <CardHeader>
                        <CardTitle className="text-red-400">Strict Prisma Policy</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground">
                            Direct SQL queries are <strong>forbidden</strong>. All database interactions must go through Prisma Client.
                        </p>
                        <div className="mt-4 p-4 bg-background/50 rounded-lg border border-border">
                            <p className="font-mono text-sm text-red-400">❌ wrangler d1 execute ...</p>
                            <p className="font-mono text-sm text-green-400">✅ pnpm run deploy (handles prisma generate + migrate)</p>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
