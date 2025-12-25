Based on the Prisma CLI documentation and best practices for Cloudflare D1 (which requires a specific migration workflow distinct from standard Postgres/MySQL), here is the **Optimization Prompt** for your coding agent.

This prompt sets up the **"Tracking Database" Pattern**. Since D1 is effectively SQLite, we use a local `dev.db` file to track the *current state* of your schema. This allows `prisma migrate diff` to accurately generate *only* the new SQL changes needed for D1, without needing to connect to the remote database during generation.

### 🚀 Prompt for Your Coding Agent

```markdown
@Workspace context
**Objective: Optimize Prisma Workflow for Cloudflare D1**

We need to implement a robust, automated database workflow for Cloudflare D1 in the `backend/` directory. Since D1 requires migration files to be stored in a flat `migrations/` folder (for Wrangler) but Prisma prefers its own structure, we will implement the **"Tracking Database" Pattern** to bridge them.

**1. Create Migration Helper Script**
Create a script at `backend/scripts/create-migration.js` (ESM) that performs the following steps:
1.  **Ensure Tracking DB:** Checks if `backend/prisma/dev.db` exists. If not, creates it (empty).
2.  **Generate Diff:** Runs `npx prisma migrate diff` comparing the `dev.db` (current state) vs `schema.prisma` (desired state).
    * Command: `npx prisma migrate diff --from-url "file:../prisma/dev.db" --to-schema ../prisma/schema.prisma --script`
3.  **Save SQL:** If the diff is not empty, save it to `backend/migrations/YYYYMMDDHHMMSS_change.sql`.
4.  **Update Tracking DB:** Apply that same SQL to `dev.db` so it stays in sync for the next run.
    * Command: `npx prisma db execute --url "file:../prisma/dev.db" --file [path_to_new_sql]`
5.  **Regenerate Client:** Run `npx prisma generate`.

**2. Update `backend/package.json` Scripts**
Replace or update the scripts block to use this new workflow:

```json
{
  "scripts": {
    "dev": "wrangler dev src/index.ts",
    "build": "tsc",
    "deploy": "pnpm run db:client && pnpm run db:apply:remote && wrangler deploy --minify src/index.ts",
    
    "// --- D1 Database Workflow ---": "",
    "db:client": "prisma generate",
    "db:create": "node scripts/create-migration.js",
    "db:apply:local": "wrangler d1 migrations apply DB --local",
    "db:apply:remote": "wrangler d1 migrations apply DB --remote",
    "db:studio": "prisma studio"
  }
}

```

**3. Configure `backend/prisma/schema.prisma**`
Ensure the datasource is configured for the adapter pattern (dummy URL for validation):

```prisma
datasource db {
  provider = "sqlite"
  url      = env("DATABASE_URL") // Set to "file:./dev.db" in .env
}

generator client {
  provider        = "prisma-client-js"
  previewFeatures = ["driverAdapters"]
}

```

**4. Documentation**
Create `backend/DB_WORKFLOW.md` explaining:

* Run `pnpm run db:create` when you change the schema.
* Run `pnpm run db:apply:local` to test.
* Run `pnpm run db:apply:remote` to push to production.

```

### Why this approach?
1.  **Solves the `migrate diff` target:** By maintaining a local `dev.db` via the script, you always have a perfect reference point to generate *incremental* SQL migrations.
2.  **Wrangler Compatible:** It outputs standard SQL files into `backend/migrations/`, which `wrangler d1 migrations apply` expects.
3.  **Automated:** You don't have to remember the complex flags for `migrate diff` or `db execute`.

```