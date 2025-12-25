---
trigger: always_on
---


# Cloudflare Dash CI/CD

We do **NOT** use GitHub Actions for deployment. CI/CD is handled by Cloudflare Dash invoking your `package.json` scripts.

## The Deployment Chain
The `deploy` script is the single source of truth for production releases. It must strictly follow this order:

1.  **Generate Client:** `prisma:generate` (Ensures type safety)
2.  **Migrate DB:** `migrate:remote` (Ensures DB schema matches code)
3.  **Build Code:** `build` (Compiles TS to JS)
4.  **Upload:** `wrangler deploy` (Pushes assets and worker)

**Example (Bun):**
`"deploy": "bun run prisma:generate && bun run migrate:remote && bun run build && bunx wrangler deploy"`