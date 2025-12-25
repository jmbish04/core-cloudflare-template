# Role: Expert Full-Stack Architect (Cloudflare/React)

Context: GOLD_STANDARDS.md

**Objective:**
Build a production-ready **Monorepo Template** (`colby-starter-template`) that I can clone to start serious AI applications. This must be a fully functional "showcase" with a `frontend` (Vite/React) and `backend` (Cloudflare Workers) wired together, including your specific "Antigravity" agentic configuration files.

---

## 1. Hard Constraints & Tech Stack

- **Monorepo:** Use `pnpm` workspaces.
- **Language:** TypeScript strict mode everywhere.
- **Frontend:**
    - **Framework:** Vite + React 18+.
    - **Styling:** Tailwind CSS + `shadcn/ui` + `kibo-ui`.
    - **AI UI:** `assistant-ui` (for chat), `ai-elements` (for generative UI components).
    - **Theme:** "True Dark" (Pure Black `#000000` background) by default.
- **Backend:**
    - **Runtime:** Cloudflare Workers (Paid Plan assumptions).
    - **Framework:** Hono.
    - **Database:** Cloudflare D1 + **Prisma ORM** (Strict Requirement).
    - **Deployment:** Cloudflare Dash CI/CD (No GitHub Actions).
- **Agentic Config:** Must include the full `.agent` directory structure, `AGENTS.md`, and exclusion files.

---

## 2. Repo Structure

Generate this exact file tree:

```text
/ (root)
  pnpm-workspace.yaml
  package.json (scripts: "dev", "deploy", "lint")
  README.md (Setup, Env Vars, Architecture)
  .gitignore
  .aiexclude (Standard exclusions)
  .geminiignore (Gemini specific exclusions)
  AGENTS.md (Master Instruction File)

  /.agent (The Antigravity Config)
    /rules
      PACKAGE_MANAGEMENT.md
      BACKEND_DATABASE.md
      BACKEND_STRUCTURE.md
      FRONTEND_SHADCN.md
      DEPLOYMENT_CICD.md
    /workflows
      create-feature.md
      convert-to-prisma.md
      deploy.md

  /frontend
    vite.config.ts (with manualChunks optimization)
    tailwind.config.ts (with "True Dark" colors)
    src/
      main.tsx
      app/
        router.tsx
        api/ (client.ts, types.ts)
        pages/
          Landing.tsx (Hero, Features, Live Demo)
          Dashboard.tsx (Recharts, Stats)
          Chat.tsx (assistant-ui, ai-elements, streaming)
          Config.tsx (Form with Zod)
        components/
          ui/ (shadcn primitives)
          layout/ (Sidebar, Header)
          ai/ (ChatInterface, ReasoningPanel)

  /backend
    wrangler.jsonc
    package.json (Dash CI/CD scripts)
    prisma/
      schema.prisma
      migrations/ (Empty, Read-Only)
    src/
      index.ts (Hono entry)
      routes/
        health.ts
        chat.ts
        config.ts
      lib/
        prisma.ts (Singleton pattern)
        ai-provider.ts (Streaming logic)

```

---

## 3. Implementation Details

### 3.1 Backend (Cloudflare Worker)

* **Prisma Setup:**
* Create a `User` and `Config` model in `schema.prisma`.
* Include the standard `package.json` scripts:
```json
"prisma:generate": "prisma generate",
"migrate:local": "wrangler d1 migrations apply DB --local",
"migrate:remote": "wrangler d1 migrations apply DB --remote",
"deploy": "bun run prisma:generate && bun run migrate:remote && bun run build && bunx wrangler deploy"

```




* **Endpoints (Hono):**
* `POST /api/chat`: Supports streaming response. Accepts `{ messages, config }`. Simulates tool calls (e.g., `get_server_time`, `save_config`).
* `GET /api/config`: Fetches from D1.
* `POST /api/config`: Upserts to D1 using Prisma.


* **Worker Configuration:**
* `wrangler.jsonc` must define `[[d1_databases]]` binding named `DB`.



### 3.2 Frontend (Vite + React)

* **"True Dark" Theme:**
* Configure `globals.css` to use Oklch color space.
* Background: `oklch(0 0 0)`.
* Borders: `oklch(0.20 0 0)` (Critical for visibility).


* **Chat Page (`assistant-ui`):**
* Implement a sophisticated split-pane interface.
* **Left:** Chat stream (using `assistant-ui` components).
* **Right:** "Generative UI" panel. If the AI returns a specific tool result (e.g., "analyzed_data"), render a Recharts graph here using `ai-elements` concepts.
* **Features:** Streaming support, Tool call visualization, Reasoning toggle.


* **Config Page:**
* Use `react-hook-form` + `zod` to edit the settings stored in the backend D1 database.



### 3.3 Agentic Configuration (The ".agent" folder)

* **Populate `AGENTS.md**` with the standard "Colby Ecosystem" prompt (System Context, Tech Stack, Core Mandates).
* **Populate `.agent/rules/BACKEND_DATABASE.md**` with the strict "No Raw SQL / Prisma Only" rules.
* **Populate `.agent/rules/PACKAGE_MANAGEMENT.md**` with the Bun/Pnpm/Yarn detection logic.
* **Populate `.agent/workflows/deploy.md**` documenting the Dash-based deployment.

---

## 4. Quality & Deliverables

1. **Run Locally:** The repo must run with a single command (e.g., `pnpm dev` running concurrently).
2. **No TODOs:** All "Config" and "Chat" features must work end-to-end (Frontend <-> Backend <-> D1).
3. **Type Safety:** Generate `worker-configuration.d.ts` using `wrangler types` and ensure the frontend API client is typed.
4. **Output:** Provide the full file contents for every file listed in the tree above.


### **Directory Structure Overview**

```text
.
├── AGENTS.md                   # Master Instruction File (Updated)
├── .aiexclude                  # General exclusions
├── .geminiignore               # Gemini-specific exclusions
└── .agent/
    ├── rules/
    │   ├── PACKAGE_MANAGEMENT.md  # [NEW] Bun/Yarn/PNPM detection logic
    │   ├── BACKEND_DATABASE.md    # [UPDATED] Strict Prisma & Anti-SQL rules
    │   ├── BACKEND_STRUCTURE.md   # [NEW] Mandatory modular folder layout
    │   ├── FRONTEND_SHADCN.md     # (Retained from previous research)
    │   └── DEPLOYMENT_CICD.md     # [UPDATED] Dash-managed deployment scripts
    └── workflows/
        ├── convert-to-prisma.md   # [NEW] Protocol for legacy D1 conversion
        ├── create-feature.md      # (Updated for Prisma)
        └── deploy.md              # (Updated for Dash-only flow)

```

---

### **1. Master Instruction File**

#### `AGENTS.md`

```markdown
# Agent Instructions for Colby Ecosystem

## System Context
You are an expert full-stack agent building the "Colby" ecosystem on Cloudflare Workers (Paid Plan). You strictly adhere to the file structure, Prisma-only database governance, and "True Dark" UI standards defined below.

## Core Mandates (Non-Negotiable)

1.  **Respect Existing Tooling:** DO NOT default to `npm`. Check for `bun.lockb`, `pnpm-lock.yaml`, or `yarn.lock` first. Use the matching runner (e.g., `bun run`, `pnpm run`).
2.  **Strict Prisma Policy:**
    * **Migrate Only via Schema:** You strictly edit `schema.prisma`.
    * **Read-Only Migrations:** You are **FORBIDDEN** from editing files in `prisma/migrations/`.
    * **No Raw SQL:** You are **FORBIDDEN** from creating `.sql` files.
    * **Legacy Codebases:** If D1 exists without Prisma:
        * *Task touches schema?* -> **STOP**. Plan conversion to Prisma.
        * *Task touches queries only?* -> Continue as-is.
3.  **Deployment:** CI/CD is managed via Cloudflare Dash using `package.json` scripts. Do not create GitHub Actions.
4.  **File Structure:** Adhere strictly to the Modular Backend/Fullstack structure defined in `@BACKEND_STRUCTURE`.

## Tech Stack

### Backend
- **Runtime:** Cloudflare Workers
- **Config:** `wrangler.jsonc` (preferred) or `wrangler.toml`
- **Database:** D1 (SQLite) with **Prisma ORM**
- **Architecture:** Modular Agentic (BaseAgent -> SubAgents)
- **AI:** Workers AI / Gemini / OpenAI (Modular Providers)

## Quick Reference: Deployment Script
(Adjust `bun` to detected manager)
```bash
# "deploy": "bun run prisma:generate && bun run migrate:remote && bun run build && bunx wrangler deploy"

```

## Active Rules

* **@PACKAGE_MANAGEMENT**: Tool detection logic.
* **@BACKEND_DATABASE**: Strict Prisma governance.
* **@BACKEND_STRUCTURE**: Mandatory folder layout.

```

---

### **2. Rules Configuration**

#### `.agent/rules/PACKAGE_MANAGEMENT.md`
**Activation:** Always On (Pre-computation)

```markdown
# Package Manager Detection Protocol

Before running any install or script command, detect the active package manager by checking lockfiles in this order:

1.  **Bun** (`bun.lockb`) -> Use `bun install`, `bun run`, `bunx`
2.  **PNPM** (`pnpm-lock.yaml`) -> Use `pnpm install`, `pnpm run`, `pnpm dlx`
3.  **Yarn** (`yarn.lock`) -> Use `yarn install`, `yarn run`, `yarn dlx`
4.  **NPM** (`package-lock.json`) -> Use `npm install`, `npm run`, `npx`

**Constraint:** Do not mix package managers. If `bun.lockb` exists, do not run `npm install`.

```

#### `.agent/rules/BACKEND_DATABASE.md`

**Activation:** Glob `prisma/**/*`, `src/**/*.ts`, `wrangler.jsonc`

```markdown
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
    * **STOP.**
    * Use `search_cloudflare_documentation` (query: "d1 prisma") to load context.
    * Convert the project to Prisma.
    * Resume task only after conversion.

## 2. Migration Folder is READ-ONLY
- The folder `prisma/migrations/` is **STRICTLY READ-ONLY**.
- **NEVER** edit a generated migration file.
- **NEVER** delete a migration file manually.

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

```

#### `.agent/rules/BACKEND_STRUCTURE.md`
**Activation:** Always On (File Creation/Refactoring)

```markdown
# Modular File Structure Standard

## Top Level
- **Fullstack:** `frontend/`, `backend/`
- **Worker-only:** `src/` (or entry point defined in config)

## Backend / Src Layout
```text
/
├── .vscode/
│   └── settings.json       # Optimized for Cloudflare TS
├── docs/
├── scripts/
│   ├── github_ops/
│   │   ├── create_pr.sh
│   │   └── get_pr_comments.sh
│   └── wrangler_ops/
│       ├── tail-logs.js
│       └── logs/
├── prisma/
│   ├── migrations/         # READ-ONLY
│   └── schema.prisma
├── src/
│   ├── agents/
│   │   ├── base/
│   │   │   ├── agent.ts    # BaseAgent class
│   │   │   ├── health.ts
│   │   │   ├── types.ts
│   │   │   └── utils.ts
│   │   ├── tools/
│   │   │   ├── cloudflare-mcp/
│   │   │   └── index.ts
│   │   ├── index.ts        # Agents entry point
│   │   └── health.ts       # Unified health service
│   ├── ai/
│   │   ├── providers/
│   │   │   ├── worker-ai.ts
│   │   │   ├── gemini.ts
│   │   │   └── openai.ts
│   │   ├── utils/          # sanitizer, streaming, json-schema
│   │   └── index.ts
│   ├── index.ts            # Worker Entry Point
│   └── types.ts            # Env Interface (extends worker-configuration.d.ts)
├── wrangler.jsonc
├── package.json
├── tsconfig.json
├── worker-configuration.d.ts
├── AGENTS.md
├── .aiexclude
├── .geminiignore
└── .dev.vars

```

```

#### `.agent/rules/DEPLOYMENT_CICD.md`
**Activation:** Always On

```markdown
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

```

---

### **3. Workflow Configuration**

#### `.agent/workflows/convert-to-prisma.md`

```markdown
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

```