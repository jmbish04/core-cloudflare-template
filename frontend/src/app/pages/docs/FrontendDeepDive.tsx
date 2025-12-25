import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { CodeBlock, CodeBlockCode } from "@/components/ui/code-block";

export default function FrontendDeepDive() {
    return (
        <div className="space-y-6 container mx-auto py-10 max-w-4xl">
            <div className="space-y-2">
                <h1 className="text-4xl font-extrabold tracking-tight">Frontend Architecture</h1>
                <p className="text-xl text-muted-foreground">
                    A deep dive into the React/Vite/Shadcn structure.
                </p>
            </div>

            <div className="space-y-4">
                <h2 className="text-2xl font-bold">Directory Structure</h2>
                <Card>
                    <CardContent className="p-6 text-sm leading-relaxed">
                        <ul className="space-y-6">
                            <li>
                                <div className="font-mono text-primary font-bold border-b border-border pb-1 mb-1">src/app/router.tsx</div>
                                <div className="text-muted-foreground">Centralized route definitions. All top-level layouts and protected routes are defined here.</div>
                            </li>
                            <li>
                                <div className="font-mono text-primary font-bold border-b border-border pb-1 mb-1">src/app/api/client.ts</div>
                                <div className="text-muted-foreground">Typed fetch wrapper for the Hono backend. Handles authentication injection and standard error parsing.</div>
                            </li>
                            <li>
                                <div className="font-mono text-primary font-bold border-b border-border pb-1 mb-1">src/components/ui</div>
                                <div className="text-muted-foreground">Shadcn primitives (Button, Card, Input). Do not modify these directly unless applying global theme fixes; wrap them instead.</div>
                            </li>
                            <li>
                                <div className="font-mono text-primary font-bold border-b border-border pb-1 mb-1">src/app/pages</div>
                                <div className="text-muted-foreground">Feature-specific views (e.g., Dashboard, Chat, Settings). Organized by domain.</div>
                            </li>
                        </ul>
                    </CardContent>
                </Card>
            </div>

            <div className="space-y-4">
                <h2 className="text-2xl font-bold">"True Dark" Theming</h2>
                <p className="text-muted-foreground">
                    The application uses the <code className="bg-muted px-1 rounded">OKLCH</code> color space for perceptually uniform brightness, specifically tuned for OLED/Pure Black environments.
                </p>

                <Card>
                    <CardHeader>
                        <CardTitle>Theme Strategy</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <p>
                            Our <code>globals.css</code> avoids gray-washing. Backgrounds are pure black (<code>0 0 0</code>), and borders act as the primary separator since shadows are invisible on black.
                        </p>
                        <CodeBlock>
                            <CodeBlockCode
                                code={`/* globals.css sample */
@layer base {
  :root {
    --background: 0 0% 0%;       /* Pure Black */
    --foreground: 0 0% 98%;      /* White */
    --card: 0 0% 3%;             /* Slightly lifted */
    --popover: 0 0% 3%;
    --primary: 262.1 83.3% 57.8%; /* Brand Color */
    --border: 0 0% 12%;          /* Visible borders */
  }
}`}
                                language="css"
                                theme="github-dark"
                            />
                        </CodeBlock>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
