---
trigger: always_on
---

# Rule: Cloudflare Agent Deployment & Ops

## Purpose
Standardizes the deployment pipeline, configuration, and observability for agentic systems using Cloudflare Dash CI/CD.

## Deployment Pipeline
*   **Source of Truth:** `package.json` > `npm run build`.
    *   Ensure strict mapping to `wrangler deploy` or custom build scripts.
*   **Dash CI/CD:** Prefer native Cloudflare Workers Builds over external GitHub Actions.
    *   Configure `build.watch_dir` in `wrangler.toml` for correct local dev mirror.

## Configuration (`wrangler.toml`)
*   **Structure:** Use environment-aware configuration (`[env.production]`, `[env.staging]`).
*   **Explicit Bindings:**
    *   Assets: `[assets]` for serving UI/static files.
    *   Durable Objects: Named classes (e.g., `AGENT_STATE`).
    *   Vectorize: Explicit index binding.
*   **Secrets:**
    *   **Local:** `.dev.vars` (gitignored).
    *   **Production:** `wrangler secret put` or Dashboard.
    *   **Build-Time:** Dashboard "Variables and Secrets" (e.g., NPM_TOKEN). **NEVER** access build secrets in runtime code.

## Observability
*   **Format:** **Structured JSON Logs** only.
    *   Include `traceId`, `input`, `decision`, `execution`, `synthesis` fields.
*   **Configuration:**
    ```toml
    [observability]
    enabled = true
    head_sampling_rate = 1 # 100% sampling for dev/debug
    ```
