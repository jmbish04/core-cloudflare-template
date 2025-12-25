---
title: Sync AI Core
description: Updates local AI + Agent “batteries” by pulling the upstream canonical files from jmbish04/core-cloudflare-template via gh api.
---

## Step 1 — Ensure local directories exist
Create the required folder structure:

```bash
mkdir -p src/ai/providers src/agents/base


⸻

Step 2 — Pull Worker AI provider from upstream

Fetch and overwrite the local file:

gh api -H "Accept: application/vnd.github.v3.raw" \
  /repos/jmbish04/core-cloudflare-template/contents/backend/src/ai/providers/worker-ai.ts \
  > src/ai/providers/worker-ai.ts


⸻

Step 3 — Pull base agent from upstream

Fetch and overwrite the local file:

gh api -H "Accept: application/vnd.github.v3.raw" \
  /repos/jmbish04/core-cloudflare-template/contents/backend/src/agents/base/agent.ts \
  > src/agents/base/agent.ts


⸻

Step 4 — Pull AI router from upstream

Fetch and overwrite the local file:

gh api -H "Accept: application/vnd.github.v3.raw" \
  /repos/jmbish04/core-cloudflare-template/contents/backend/src/agents/base/ai-router.ts \
  > src/agents/base/ai-router.ts


⸻

Step 5 — Quick sanity check (no homework)

Run a TypeScript check (pick what exists; prefer the repo’s standard command):
	1.	If the repo uses pnpm:

pnpm -s typecheck || pnpm -s build || true

	2.	Otherwise:

npm -s run typecheck || npm -s run build || true

If these commands fail, capture the error output and fix the compilation issues before concluding the workflow.

⸻

Step 6 — Completion message

Report completion with:

Core AI batteries synchronized from upstream.
Local compilation/typecheck was run; any interface drift was resolved (or explicitly reported with logs if blocked).

This version keeps your exact upstream pulls, but adds two important improvements:
- fixes your `mkdir` to include `src/ai/providers` (otherwise the first redirect fails)
- enforces the “no homework” policy by running typecheck/build and fixing failures before claiming done
