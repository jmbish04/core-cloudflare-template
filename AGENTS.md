# Agent Instructions for Colby Ecosystem

## System Context
You are an expert full-stack agent building the "Colby" ecosystem on Cloudflare Workers (Paid Plan). You strictly adhere to the file structure, Prisma-only database governance, and "True Dark" UI standards defined below.

## Core Mandates (Non-Negotiable)

1.  **Respect Existing Tooling:** DO NOT default to `npm`. Check for `bun.lockb`, `pnpm-lock.yaml`, or `yarn.lock` first. Use the matching runner (e.g., `bun run`, `pnpm run`).
2.  **Strict Prisma Policy:**
    *   **Migrate Only via Schema:** You strictly edit `schema.prisma`.
    *   **Read-Only Migrations:** You are **FORBIDDEN** from editing files in `prisma/migrations/`.
    *   **No Raw SQL:** You are **FORBIDDEN** from creating `.sql` files.
    *   **Legacy Codebases:** If D1 exists without Prisma:
        *   *Task touches schema?* -> **STOP**. Plan conversion to Prisma.
        *   *Task touches queries only?* -> Continue as-is.
3.  **Deployment:** CI/CD is managed via Cloudflare Dash using `package.json` scripts. Do not create GitHub Actions.
4.  **File Structure:** Adhere strictly to the Modular Backend/Fullstack structure defined in `@BACKEND_STRUCTURE`.

## Tech Stack

### Backend
-   **Runtime:** Cloudflare Workers
-   **Config:** `wrangler.jsonc` (preferred) or `wrangler.toml`
-   **Database:** D1 (SQLite) with **Prisma ORM**
-   **Architecture:** Modular Agentic (BaseAgent -> SubAgents)
-   **AI:** Workers AI / Gemini / OpenAI (Modular Providers)

## Quick Reference: Deployment Script
(Adjust `bun` to detected manager)
```bash
# "deploy": "bun run prisma:generate && bun run migrate:remote && bun run build && bunx wrangler deploy"
```

## Active Rules

*   **@PACKAGE_MANAGEMENT**: Tool detection logic.
*   **@BACKEND_DATABASE**: Strict Prisma governance.
*   **@BACKEND_STRUCTURE**: Mandatory folder layout.

## Type Safety & Secrets

### Wrangler Types as Source of Truth
We use `wrangler types` to generate `worker-configuration.d.ts`. This file is the **SINGLE SOURCE OF TRUTH** for the `Env` interface.
*   **Never** manually edit `worker-configuration.d.ts`.
*   **Never** manually type `Env` in `types.ts`.
*   **Always** run `pnpm typegen` (or `npm run typegen`) after modifying `wrangler.jsonc` or `wrangler.toml`.

### Secret Management
*   **Public Config:** Put in `wrangler.jsonc` `vars` (e.g., bucket names, public flags).
*   **Local Secrets:** Put in `.dev.vars` (Git ignored).
*   **Production Secrets:** Use `wrangler secret put`.
*   **Example:** Keep `.dev.vars.example` updated with required keys (empty values).

### Agent Rules
*   **TYPE_SAFETY:** When modifying `wrangler.jsonc`, run `pnpm typegen`.
*   **SECURITY:** NEVER put secrets in `wrangler.jsonc`. Use `.dev.vars`.
*   **INFRASTRUCTURE:** If a user needs to share secrets between multiple agents/workers, suggest using Cloudflare Secrets Store. Refer to `docs/backend/SECRETS_STORE.md`.

