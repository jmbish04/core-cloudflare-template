---
trigger: always_on
---

Rule file: .agent/rules/package-json-standard-scripts.md
Activation: always_on

---
name: Package.json Standard Scripts (Wrangler + D1 + Installer-Aware)
activation: always_on
---

# Objective
Every Cloudflare Worker repository MUST have a `package.json` (create one if missing) with a standardized scripts block for deploy, tailing logs, Prisma, and D1 migrations.

# Wrangler rule (non-negotiable)
- All Wrangler invocations MUST be `npx wrangler ...` (never `wrangler ...` directly).

# D1 migrations rule (non-negotiable)
- For D1 migrations, ALWAYS target the **binding** name `DB`:
  - ✅ `npx wrangler d1 migrations apply DB --local`
  - ✅ `npx wrangler d1 migrations apply DB --remote`
- NEVER use a concrete database name (it can change over time).

# Package manager detection rule (non-negotiable)
## Detect the package manager in this order:
1) If `pnpm-lock.yaml` exists → use `pnpm`
2) Else if `bun.lockb` exists → use `bun`
3) Else if `yarn.lock` exists → use `yarn`
4) Else if `package-lock.json` exists → use `npm` (allowed only if already present)
5) Else → default to `pnpm`

## Hard constraint
- If no package manager is detected, the agent MUST NOT introduce npm. Default to `pnpm`.

# Required scripts (must exist in package.json)
The following scripts MUST be present. If the repo already has scripts, merge/add without deleting existing ones unless they conflict.

## 1) deploy with auth (credential-prefixed)
Add a credential-prefixed wrapper script that runs Wrangler with env vars set first:

- Script name: `deploy:with:auth`
- Behavior: prefixes Wrangler commands with:
  - `CLOUDFLARE_ACCOUNT_ID=$CLOUDFLARE_ACCOUNT_ID`
  - `CLOUDFLARE_API_TOKEN=$CLOUDFLARE_EDIT_WORKERS_API_TOKEN`
- Implementation must support passing through the intended Wrangler subcommand:
  - deploy, d1, kv, etc.

If package.json supports argument passthrough, implement as:
- `deploy:with:auth`: `CLOUDFLARE_ACCOUNT_ID=$CLOUDFLARE_ACCOUNT_ID CLOUDFLARE_API_TOKEN=$CLOUDFLARE_EDIT_WORKERS_API_TOKEN npx wrangler`

Then other scripts can call:
- `bun run deploy:with:auth -- deploy`
- or `pnpm run deploy:with:auth -- deploy`

(Do NOT hardcode a specific wrangler subcommand into deploy:with:auth; it should be a general wrapper.)

## 2) deploy + tail combo
- `deploy:tail`: `<pm> run deploy && <pm> run tail`

Where `<pm>` is the detected package manager.

## 3) tail logs script
- `tail`: `node scripts/wrangler-logs/tail-logs.js`

If `scripts/wrangler-logs/tail-logs.js` does not exist, create it (minimal) and ensure it uses `npx wrangler tail` under the hood.

## 4) start dev
- `start`: `npx wrangler dev`

## 5) prisma scripts
- `prisma:generate`: `prisma generate`
- `prisma:migrate:dev`: `prisma migrate dev`

## 6) d1 migration scripts (binding-based)
- `db:migrate:local`: `npx wrangler d1 migrations apply DB --local`
- `db:migrate:remote`: `npx wrangler d1 migrations apply DB --remote`

## 7) reset dependencies (installer-aware)
Add a reset script that:
- deletes node_modules and lockfiles (except those needed to detect the package manager)
- reinstalls using the detected manager
- then runs prisma generate + build (if those scripts exist)

Script name: `deps:reset`

Behavior must be implemented per detected manager:

### pnpm (default if none detected)
- Remove: `node_modules package-lock.json yarn.lock bun.lockb pnpm-lock.yaml` ONLY if you are intentionally re-locking; otherwise preserve `pnpm-lock.yaml`
- Install: `pnpm install`
- Follow-up: `pnpm run prisma:generate` (if prisma exists) and `pnpm run build` (if build exists)

### bun (only if bun.lockb exists already)
- Remove: `node_modules package-lock.json yarn.lock pnpm-lock.yaml`
- Install: `bun install`
- Follow-up: `bun run prisma:generate` and `bun run build` (if exist)

### yarn (only if yarn.lock exists already)
- Remove: `node_modules package-lock.json pnpm-lock.yaml bun.lockb`
- Install: `yarn install`
- Follow-up: `yarn prisma:generate` (or `yarn run prisma:generate`) and `yarn build` (if exist)

### npm (allowed only if package-lock.json exists already)
- Remove: `node_modules`
- Install: `npm ci` (preferred) or `npm install`
- Follow-up: `npm run prisma:generate` and `npm run build` (if exist)

Hard constraint: do not introduce npm in repos that do not already use it.

# Required script presence + merging rules
- If package.json is missing, create it.
- Add the scripts above under `"scripts"` while preserving existing scripts.
- If an existing script name conflicts, prefer the standard behavior in this rule unless the repo explicitly requires different behavior (explain why in output).

# Validation gate (no homework)
After modifying scripts/package.json:
- Run install using the detected manager.
- Run typecheck/build if defined.
- Do not ask the user to run installs or tests.