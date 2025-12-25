---
trigger: always_on
---

# Rule: D1 Prisma Enforcement (Cloudflare Workers)

## Purpose
Enforce Prisma-first schema management for Cloudflare D1 in Workers projects, prevent unsafe SQL/migration edits, and standardize deploy/migration scripts for Cloudflare Dashboard–managed CI/CD.

## Activation
**Always On**. Apply when the project is (or appears to be) a Cloudflare Workers codebase using D1.
Signals include any of:
- `wrangler.toml` or `wrangler.jsonc`
- `d1_databases` config in Wrangler
- `wrangler d1 ...` usage
- `D1Database` types / `env.DB` bindings

---

## Core Policy
### 1) Prisma-first for D1 schema
When working with Cloudflare Workers + D1, **ALWAYS use Prisma to define and evolve the D1 schema**.

- If Prisma is already present, all schema changes must be done in `prisma/schema.prisma` only.
- If Prisma is not present, use the decision rules below to determine whether to adopt Prisma immediately.

### 2) Decision rules when D1 exists but Prisma does not
If you are asked to work on a codebase that has D1 but does not yet have Prisma:

**A. Task does NOT involve modifying D1 schema AND does NOT involve writing/modifying SQL queries**
- Proceed with the assigned task.
- **Do not** change D1 schema or SQL.
- **Do not** introduce Prisma “just because”.

**B. Task does NOT involve modifying D1 schema BUT DOES involve writing/modifying SQL queries**
- Proceed using existing SQL patterns as-is.
- Do not convert to Prisma unless explicitly asked.
- Keep SQL changes minimal and localized.

**C. Task DOES involve modifying D1 schema (tables/indexes/constraints/etc.)**
- **HARD REQUIREMENT:** Convert the entire project to Prisma-managed D1 schema first.
- Before planning/executing, **MUST** use MCP tool `search_cloudflare_documentation` with query: `d1 prisma`
  - preload technical context
  - then plan
  - then execute

---

## Prisma Installation / Setup Requirements (when Prisma is present or being added)
### Folder structure
- Ensure Prisma directory exists: `prisma/`
- Ensure migrations folder exists: `prisma/migrations/`

### Standard scripts (CI/CD via Cloudflare Dashboard)
Do **NOT** create GitHub Actions or external CI/CD pipelines.
All deployment automation must be usable via Cloudflare Dashboard by running `npm run deploy` (or `bun run deploy`).

Add/ensure these scripts in `package.json` (adapt package manager as needed):

- `"prisma:generate": "prisma generate"`

> IMPORTANT: Always use the **D1 binding name** from Wrangler config (e.g. `DB`) in migration commands.  
> Never use the database name, because it can change; binding names are more stable across code.

- `"migrate:local": "wrangler d1 migrations apply DB --local"`
- `"migrate:remote": "wrangler d1 migrations apply DB --remote"`
- `"deploy": "bun run prisma:generate && bun run migrate:remote && bun run build && bunx wrangler deploy"`

---

## Safety / Prohibitions (Non-negotiable)
### Migrations are read-only
- The `**/*migrations/` folder is **STRICTLY READ-ONLY**
- **STRICTLY FORBIDDEN:** editing any migration files, ever.

### No raw SQL file creation
- **STRICTLY FORBIDDEN:** creating any `**/*.sql` files. **HARD STOP.**

### No direct D1 execution via CLI
- **STRICTLY FORBIDDEN:** running queries directly against D1 using:
  - `wrangler d1 execute ...`

---

## Query Rules
### ORM-first
- All application queries must use the ORM (Prisma) by default.
- Exceptions are allowed only when:
  - Prisma cannot express the query, or
  - the query is truly complex and materially benefits from raw SQL.
In those rare cases:
- Keep raw SQL embedded minimally (no `.sql` files),
- Document why Prisma is insufficient,
- Keep the blast radius small.

### Schema changes only in Prisma schema
- **All** D1 schema changes are restricted to `prisma/schema.prisma` edits only.
- Migrations remain read-only; they are generated artifacts, not hand-edited source.

---

## Execution Discipline
When schema changes are required:
1) Run `search_cloudflare_documentation` with `d1 prisma` first
2) Produce a short plan
3) Implement Prisma schema changes
4) Generate migrations via Prisma tooling (never hand-write SQL)
5) Apply migrations via the approved scripts only (never `wrangler d1 execute`)
