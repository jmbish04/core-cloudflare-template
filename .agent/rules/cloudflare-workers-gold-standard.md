---
trigger: always_on
---

# Rule: Cloudflare Workers "Gold Standard" Development

## Purpose
Establishes the authoritative technical baseline for developing high-performance, resilient agents on the Cloudflare Workers Paid Plan.

## Activation
**Always On**. Apply to all Cloudflare Workers projects.

## Core Constraints & Capabilities (Paid Plan)

### 1. The Physical Envelope
*   **CPU Time:** 30 seconds per request (vs 10ms on free). Leverage this for complex reasoning and agentic loops.
*   **Memory:** **Strict 128MB limit per isolate.**
    *   **Bundle Size:** Keep dependencies minimal despite the 10MB script limit.
    *   **Streaming:** **ALWAYS** prefer `Response.body` streaming or Web Streams API for large datasets (e.g., R2, D1). **NEVER** buffer >50MB objects (e.g., `await response.json()`) into memory.
    *   **Scope Hygiene:** Explicitly nullify large global variables or strictly use `ctx` for request-scoped data to prevent memory leaks.

### 2. Framework & Runtime
*   **Frameworks:**
    *   **Hono:** Preferred for API-heavy agents, "Dispatcher" workers, and high-performance routing.
    *   **Remix:** functionality for full-stack apps with UI.
*   **Build Tool:** Use **Vite** with `@cloudflare/vite-plugin` for HMR and optimized bundling.
*   **Compatibility:** Use `nodejs_compat` flag in `wrangler.toml` if Node.js specific libraries are absolutely necessary.

### 3. Strict Typing & Bindings
*   **Single Source of Truth:** Rely on `wrangler types` to generate `worker-configuration.d.ts`.
*   **Env Interface:** **NEVER** manually define the Env interface if `wrangler types` can generate it.
*   **Pattern:** Always use the dependency injection pattern in fetch handlers:
    ```typescript
    import { CloudflareBindings } from "./worker-configuration";

    export default {
      async fetch(request: Request, env: CloudflareBindings, ctx: ExecutionContext): Promise<Response> {
        // ... implementation
      }
    } satisfies ExportedHandler<CloudflareBindings>;
    ```
    *   Use `satisfies ExportedHandler<Env>` to enforce strict signature compliance.

## Anti-Patterns (Forbidden)
*   Assuming Node.js global APIs exist without verification (use `search_cloudflare_documentation` first).
*   Buffering large R2 downloads or D1 queries into memory.
*   Ignoring the 128MB memory ceiling.
