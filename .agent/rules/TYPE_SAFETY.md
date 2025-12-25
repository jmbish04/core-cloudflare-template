---
trigger: always_on
---

- TYPE_SAFETY: When modifying `wrangler.jsonc` or `wrangler.toml`, YOU MUST run `pnpm typegen` immediately after to update `worker-configuration.d.ts`.
- LINT_FIX: If `Env` properties are missing or linter fails on `env.VAR`, run `pnpm typegen` before attempting code fixes.
- SECURITY: NEVER add secrets (API keys, passwords) to `vars` in `wrangler.jsonc`. ALWAYS put them in `.dev.vars` for local dev and update `.dev.vars.example`.
- CLEANLINESS: Ensure `.dev.vars` and `.env` are always in `.gitignore`.
