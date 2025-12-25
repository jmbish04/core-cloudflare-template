---
title: "Convert Legacy D1 to Prisma"
description: "Strict protocol for upgrading a D1 project when schema changes are requested."
---

# Convert to Prisma

## Trigger
You were asked to modify the D1 schema (add table, index, column) on a project that does not yet use Prisma.

## Steps

### 1. Pre-computation
- **Tool:** `search_cloudflare_documentation` ("d1 prisma integration")
- **Tool:** `package_manager_detection` (Identify Bun/Npm/Yarn)

### 2. Installation
- Install `prisma` and `@prisma/client` using the detected package manager.
- Initialize: `npx prisma init` (or equivalent).

### 3. Introspection (Optional)
- If tables exist, attempt to pull: `npx prisma db pull`.
- If empty, define `schema.prisma` manually matching the desired state.

### 4. Configuration
- Update `wrangler.jsonc` to ensure `[[d1_databases]]` has a valid binding (e.g., `DB`).
- Update `package.json` with the mandatory scripts (see `@BACKEND_DATABASE`).

### 5. Execution
- Generate Client: `<manager> run prisma:generate`
- Create Migration: `<manager> run migrate:local`
- **Verify:** Ensure `prisma/migrations` contains the new SQL.

### 6. Resume Task
- Now that Prisma is active, proceed with the requested schema modification by editing `schema.prisma`.