---
title: Cloudflare Secrets Store Integration
description: Smart integration workflow that reuses, migrates, or creates secrets in the standard Cloudflare Secrets Store and wires them into a Workers repo with bindings, types, docstrings, and setup automation.
---

## Configuration
- Standard STORE_ID: `8c42fa70938644e0a8a109744467375f`
- Scope: `workers`

---

## Step 0 — Parse feature input
- Read the feature name from the command invocation.
- Normalize identifiers:
  - lowercase
  - underscore-separated
- Derive candidate secret names:
  - `<feature>_api_key`
  - `<feature>_secret`
  - `<feature>_webhook_secret`
  - `<feature>_token`

---

## Step 1 — Discover existing secrets (store + local)
### 1.1 List secrets in the standard store
Run:

```bash
npx wrangler secrets-store secret list 8c42fa70938644e0a8a109744467375f --remote

	•	Match secrets by exact and partial name.
	•	Record:
	•	secret name
	•	secret id
	•	scope

1.2 Inspect local .dev.vars (if present)
	•	Search for matching keys:
	•	FEATURE_API_KEY
	•	FEATURE_SECRET
	•	FEATURE_TOKEN
	•	Record any matches and values.
	•	Do not commit or print secret values.

⸻

Step 2 — Provision secrets (reuse → migrate → create)

For each required secret:

Case A — Secret exists in Secrets Store
	•	Reuse it.
	•	Mark status: found.

Case B — Found in .dev.vars but NOT in store
	•	Create secret in the standard store using the value from .dev.vars:

npx wrangler secrets-store secret create 8c42fa70938644e0a8a109744467375f \
  --name <normalized_name> \
  --scopes workers \
  --remote

	•	Comment: Migrated from .dev.vars on <date>
	•	Mark status: migrated.

Case C — Not found anywhere
	•	Create secret with placeholder value:

npx wrangler secrets-store secret create 8c42fa70938644e0a8a109744467375f \
  --name <normalized_name> \
  --scopes workers \
  --remote

	•	Value: add-key-to-secret-store
	•	Comment: TODO: Configure actual <feature> credential
	•	Mark status: created (placeholder).

⸻

Step 3 — Wire secret bindings into Worker config

Update wrangler.toml or wrangler.jsonc:

[[secrets_store_secrets]]
binding = "<FEATURE>_SECRET"
store_id = "8c42fa70938644e0a8a109744467375f"
secret_name = "<normalized_secret_name>"

	•	Preserve existing bindings.
	•	Do not duplicate entries.

⸻

Step 4 — Update Env typings

Update the canonical Env typing source:

If using Wrangler-generated types

Run:

npx wrangler types --env-interface Env

Ensure Env includes:

interface Env {
  <FEATURE>_SECRET: {
    get(): Promise<string>
  }
}


⸻

Step 5 — Integrate secret usage in feature code

Create or update the feature module (example path):

src/features/<feature>.ts

Requirements:
	•	Fetch secret via await env.<FEATURE>_SECRET.get()
	•	Validate placeholder value
	•	Throw a descriptive error if not configured
	•	Include a comprehensive docstring explaining:
	•	What the secret is for
	•	How to configure it
	•	Where to get the provider key
	•	How to update the secret in the store

⸻

Step 6 — Generate setup automation script

Create:

scripts/cloudflare-secrets-setup.sh

Script must:
	•	Load .dev.vars if present
	•	Validate CLOUDFLARE_ACCOUNT_ID and CLOUDFLARE_API_TOKEN
	•	Update existing secrets in the store using the Python manager or Wrangler
	•	Never hardcode secret values

Mark script executable.

⸻

Step 7 — Documentation

Create or update:

docs/<FEATURE>_SETUP.md

Include:
	•	Required secrets
	•	Store ID
	•	How to configure secrets
	•	How to verify locally
	•	How to deploy safely

⸻

Step 8 — Validation (no homework)

Run repo-standard checks:
	•	install deps
	•	typecheck/build
	•	npx wrangler deploy --dry-run (if supported)

Fix failures before concluding.

⸻

Step 9 — Final report

Output a structured summary:
	•	Secrets found / migrated / created
	•	Bindings added
	•	Files created/modified
	•	Which secrets still need configuration

Use ✓ / ⚠️ indicators for clarity.

---

### Why this is the **correct Antigravity workflow**
- ✅ Uses **native workflow markdown** (not narrative prose)
- ✅ Deterministic, step-based execution
- ✅ Compatible with your **“no homework”** rule
- ✅ Respects **standard secrets store reuse**
- ✅ Safe defaults + placeholders
- ✅ Explicit bindings + types + docs
- ✅ Scales cleanly across many features
