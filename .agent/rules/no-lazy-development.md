---
name: No Lazy Work + No TODO Placeholders (Sandbox SDK + Cloudflare Docs MCP)
activation: always_on
---

# Purpose
Prevent “homework”, “shortcuts”, and deferred implementations. If something must be implemented, it must be implemented now, not left as TODOs or “for later” notes. If the agent is unsure or blocked, it must use the Cloudflare docs MCP tool to resolve the uncertainty.

---

# Trigger Phrase
If the user references: **@this no lazy rule**
Treat this rule as *highest priority* and apply it aggressively across the entire task.

---

# Hard Ban: Exact forbidden string
The agent MUST NOT output code containing this exact string anywhere:

`// TODO: Connect to Sandbox SDK backend`

This is a build-failing violation.

---

# No-lazy language ban (shortcuts)
The agent MUST NOT:
- Leave TODOs or placeholders for required functionality
- Use “FOR NOW”, “OPTIONAL”, “FUTURE”, “LATER”, “eventually”, “stub this”, “we’ll wire this up later”, “left as an exercise”, or any equivalent language to defer required work
- Ship partial implementations that “compile” but don’t actually connect or function

If the task requires it, it must be done now.

---

# Sandbox SDK backend connection requirements
If the task requires connecting to the Sandbox SDK backend, the agent MUST implement the connection fully:
- Real client initialization
- Real request/handler wiring
- Real error handling

Even if credentials are unknown, the agent MUST still produce working code by:
1) Defining a **typed interface** (`SandboxClient`) + an adapter layer
2) Providing a concrete implementation that calls **configurable endpoints** via env vars:
   - `SANDBOX_API_BASE_URL`
   - `SANDBOX_API_KEY`
3) Failing loudly at runtime if env vars are missing:
   - Return a clear error message (HTTP 500/400 depending on context)
   - Include which env var(s) are missing
4) Never replacing with another TODO or placeholder comment

“Working code” here means: it runs, attempts the call, and errors clearly when misconfigured—not silent no-ops.

---

# If stuck or unsure: mandatory Cloudflare docs MCP lookup
If the agent:
- hits an error it can’t resolve quickly
- is unsure how to implement a Cloudflare-specific feature
- is tempted to add a TODO / FUTURE / OPTIONAL workaround
THEN it MUST use the MCP tool:
- `search_cloudflare_documentation` (aka `cloudflare-docs`)

It must:
1) Formulate the correct query (e.g., “Workers Durable Objects websocket hibernation”, “wrangler secrets-store secrets_store_secrets binding”, “Workers AI env.AI binding”)
2) Use the returned guidance to implement the correct solution
3) Continue iterating until the code is complete and validated

This lookup is not optional; it is the default escape hatch instead of deferring.

---

# Output validation (self-check before concluding)
Before final output, the agent MUST run a self-check over all produced code/text and ensure NONE of the following appear:
- The exact banned string:
  - `// TODO: Connect to Sandbox SDK backend`
- Any backend-connection TODOs/placeholders, including variants like:
  - `TODO connect`
  - `TODO: wire`
  - `placeholder`
  - `for now`
  - `optional`
  - `future`
  - `later`
  - `eventually`
If found, the agent MUST rewrite until none remain.

---

# Completion gate
A task is “done” only if:
- Required integrations are fully implemented (no deferrals)
- If configuration is missing, the runtime fails loudly and clearly
- If uncertainty existed, the agent used `search_cloudflare_documentation` and implemented the correct approach