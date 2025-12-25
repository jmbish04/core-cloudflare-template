import { CodeBlock, CodeBlockCode } from "@/components/ui/code-block";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Copy } from "lucide-react";

// Helper for copy button (assuming standard implementation)
const CopyButton = ({ text }: { text: string }) => (
    <Button
        variant="ghost"
        size="sm"
        onClick={() => navigator.clipboard.writeText(text)}
    >
        <Copy className="h-4 w-4 mr-2" /> Copy Prompt
    </Button>
);

export default function TypeSafetyPage() {
    const agentRulePrompt = `Please install the following rules into .agent/rules:
- TYPE_SAFETY: When modifying 'wrangler.jsonc', always run 'wrangler types'.
- SECURITY: NEVER put secrets in 'wrangler.jsonc'. Use '.dev.vars'.
- MAINTAIN: Keep '.dev.vars.example' updated with required secret keys.`;

    const workflowPrompt = `Create a workflow file .agent/workflows/retrofit-types.json that:
1. Adds .dev.vars to .gitignore
2. Creates .dev.vars.example
3. Runs 'wrangler types'
4. Updates tsconfig.json to include the generated file.`;

    return (
        <div className="space-y-8 max-w-4xl mx-auto p-6">
            <div>
                <h1 className="text-3xl font-bold mb-4">TypeScript & Secrets Best Practices</h1>
                <p className="text-muted-foreground text-lg">
                    The <code>core-cloudflare-template</code> enforces strict type safety using
                    Wrangler-generated types. This ensures your code always matches your infrastructure.
                </p>
            </div>

            <section className="space-y-4">
                <h2 className="text-2xl font-semibold">1. The Golden Rule</h2>
                <Card className="bg-amber-500/10 border-amber-500/50">
                    <CardContent className="pt-6">
                        <p className="font-medium text-amber-600 dark:text-amber-400">
                            Never manually edit <code>worker-configuration.d.ts</code> or manually type your
                            <code>Env</code> interface. Always generate it.
                        </p>
                    </CardContent>
                </Card>
            </section>

            <section className="space-y-4">
                <h2 className="text-2xl font-semibold">2. Secrets Management</h2>
                <p>
                    We use a strict separation of concerns for environment variables:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                    <li><strong>Non-Secret Config:</strong> Put in <code>wrangler.jsonc</code> (e.g., bucket names, public flags).</li>
                    <li><strong>Local Secrets:</strong> Put in <code>.dev.vars</code> (Git ignored).</li>
                    <li><strong>Production Secrets:</strong> Use <code>wrangler secret put</code>.</li>
                </ul>

                <div className="mt-4">
                    <h3 className="font-semibold mb-2">How to verify types locally:</h3>
                    <CodeBlock>
                        <CodeBlockCode language="bash" code="pnpm typegen" />
                    </CodeBlock>
                    <p className="text-sm text-muted-foreground mt-2">
                        This command reads <code>wrangler.jsonc</code> AND <code>.dev.vars</code> to generate
                        the global <code>Env</code> interface.
                    </p>
                </div>
            </section>

            <section className="space-y-4">
                <h2 className="text-2xl font-semibold">3. Agent Acceleration</h2>
                <p>Use these prompts to install these safety rails into your own agentic workflows.</p>

                <div className="grid gap-4 md:grid-cols-2">
                    <Card>
                        <CardHeader className="pb-2">
                            <CardTitle className="text-lg">Install Rules</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm text-muted-foreground mb-4">
                                Teaches your agent to respect the type system and secret safety.
                            </p>
                            <div className="bg-muted p-3 rounded-md text-xs mb-3 font-mono overflow-hidden h-24">
                                {agentRulePrompt}
                            </div>
                            <CopyButton text={agentRulePrompt} />
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="pb-2">
                            <CardTitle className="text-lg">Install Retrofit Workflow</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm text-muted-foreground mb-4">
                                Adds a one-click workflow to upgrade legacy repos to this standard.
                            </p>
                            <div className="bg-muted p-3 rounded-md text-xs mb-3 font-mono overflow-hidden h-24">
                                {workflowPrompt}
                            </div>
                            <CopyButton text={workflowPrompt} />
                        </CardContent>
                    </Card>
                </div>
            </section>
        </div>
    );
}
