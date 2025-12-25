---
trigger: always_on
---

# D1 & Prisma Strict Governance

## 1. The "Prisma Only" Mandate
You are **STRICTLY FORBIDDEN** from creating `.sql` files or manually writing D1 SQL queries (`wrangler d1 execute`).

### Schema Changes
1.  **Edit:** Modify `prisma/schema.prisma`.
2.  **Generate:** Run `<manager> run prisma:generate`.
3.  **Migrate:** Run `<manager> run migrate:local` (dev) or `migrate:remote` (prod).

### Legacy D1 Protocol
If you encounter a project with D1 but *without* Prisma:
1.  **No Schema/Query Changes:** Proceed with assigned task.
2.  **Query Changes Only:** Write SQL queries as requested. Do not install Prisma.
3.  **Schema Changes Required:**
    *   **STOP.**
    *   Use `search_cloudflare_documentation` (query: "d1 prisma") to load context.
    *   Convert the project to Prisma.
    *   Resume task only after conversion.

## 2. Migration Folder is READ-ONLY
-   The folder `prisma/migrations/` is **STRICTLY READ-ONLY**.
-   **NEVER** edit a generated migration file.
-   **NEVER** delete a migration file manually.

## 3. Configuration & Scripts
Your `package.json` must include these exact optimized scripts (adjusting for package manager):

```json
"scripts": {
  "prisma:generate": "prisma generate",
  "migrate:local": "wrangler d1 migrations apply DB --local",
  "migrate:remote": "wrangler d1 migrations apply DB --remote",
  "deploy": "bun run prisma:generate && bun run migrate:remote && bun run build && bunx wrangler deploy"
}
```

**Crucial:** Always use the **Binding Name** (e.g., `DB`) from `wrangler.jsonc`. Never use the raw database ID or name.
