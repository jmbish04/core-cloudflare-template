---
title: Retrofit TypeScript Best Practices
description: Upgrade the repository to use wrangler-generated Env typings and enforce secure secret management using .dev.vars.
---

## Step 1 — Ensure Wrangler is installed (dev dependency)
Run the following command in the backend directory to ensure Wrangler is available for type generation:

```bash
npm install -D wrangler

Working directory:

backend


⸻

Step 2 — Ensure secret files are ignored by git

Append secret-related files to .gitignore if they are not already present:

echo ".dev.vars" >> .gitignore
echo ".env" >> .gitignore


⸻

Step 3 — Create a secrets example file

Create a template file for local development secrets:

Path: backend/.dev.vars.example

# Add your secrets here
OPENAI_API_KEY=sk-...

This file documents required secrets without committing real credentials.

⸻

Step 4 — Bootstrap local secrets file

Create a working local secrets file by copying the example:

cp backend/.dev.vars.example backend/.dev.vars


⸻

Step 5 — Generate Wrangler Env typings

Generate strongly typed environment bindings using Wrangler:

cd backend && npx wrangler types --env-interface Env

This generates worker-configuration.d.ts, which becomes the canonical source of truth for Env.

⸻

Step 6 — Final confirmation

Report completion with the following message:

Repository upgraded.
worker-configuration.d.ts is now the source of truth for Env, and secrets are managed via .dev.vars.

---

### Why this version is correct (and better than JSON)
- Uses **Antigravity’s actual workflow format**
- Commands are executable, not advisory
- No “homework” left to the user
- Clear working directory handling
- Explicit final completion message
- Idempotent enough to run safely on older repos

If you want, next logical follow-ups would be:
- a **companion rule** that *enforces* `wrangler types` before any Env usage
- a **CI-facing variant** that verifies `worker-configuration.d.ts` is in sync
- a **Cloudflare-only glob workflow** that runs only when `wrangler.*` is present