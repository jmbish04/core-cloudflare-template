---
title: Retrofit Health Service Best Practices
description: Retrofit an existing Cloudflare Worker repo with a best-in-class hybrid (code + DB) HealthService, execution history, incident tracking, AI remediation hints, governance rule, and a run-health-suite workflow—without breaking existing test-agent behavior.
---

## Step 0 — Preconditions + repo discovery
1) Confirm this is a Cloudflare Worker repo (wrangler.* present).
2) Confirm presence (or absence) of:
   - Prisma + D1 usage (prisma/schema.prisma, migrations, D1 binding)
   - Hono routing structure (src/routes, app.ts, index.ts)
   - AI provider / workers-ai (env.AI or equivalent)
   - Existing health service and/or test agent (e.g., test-agent.ts)

Do not proceed with destructive refactors. Preserve existing routing patterns.

---

## Step 1 — Database schema evolution (Hybrid data-driven checks)
### 1.1 Update Prisma schema
Edit `backend/prisma/schema.prisma` (or the repo-equivalent prisma schema path) to add models:

- `HealthTestDefinition` (dynamic test configuration)
- `HealthTestResult` (execution logs + AI analysis)
- `HealthIncident` (unresolved failures / alerting primitive)

Minimum required fields (adapt naming to repo conventions):
- HealthTestDefinition:
  - id (string/uuid or cuid)
  - name (unique)
  - target (URL or service identifier)
  - method (GET/POST/etc)
  - expectedStatus (int)
  - frequencySeconds (int)
  - criticality (enum/string)
  - enabled (bool)
  - createdAt/updatedAt
- HealthTestResult:
  - id
  - definitionId (nullable for code-based tests)
  - name (string, for code tests)
  - ok (bool)
  - statusCode (int nullable)
  - latencyMs (int)
  - error (string nullable)
  - aiSuggestion (string nullable)
  - createdAt
- HealthIncident:
  - id
  - definitionId or name
  - openedAt
  - resolvedAt (nullable)
  - lastError (string nullable)
  - count (int)
  - active (bool)

### 1.2 Generate and apply migrations
- Generate migration(s) using the repo’s existing Prisma migration workflow.
- Apply migrations to local dev D1 (or whichever environment the repo supports).

Do not modify or remove existing models used by test-agent.ts.

---

## Step 2 — Upgrade HealthService core logic (Hybrid Registry)
Create or update:
- `backend/src/health/service.ts`
- `backend/src/health/registry.ts` (code-based checks)
- Any necessary types/helpers under `backend/src/health/*`

### 2.1 Code-based checks (registry)
Implement a registry of hardcoded integrity checks (minimum):
- Database connectivity check (Prisma query)
- Binding existence checks (KV/DO/Queue bindings as relevant)
Rules:
- These are always present even if DB-driven checks are empty.
- Must verify *functionality*, not just existence (e.g., DB check must execute a real query).

### 2.2 Dynamic tests (DB-driven)
Fetch enabled `HealthTestDefinition` records via Prisma from D1.
Execute tests using fetch with:
- method
- target
- expectedStatus
- latency measurement
Run all tests (code + dynamic) in parallel with concurrency safety.

### 2.3 Result persistence
Persist every test execution as `HealthTestResult`.
If a test fails:
- Open/update a `HealthIncident` record
If it succeeds:
- Optionally resolve incidents for that test

### 2.4 AI remediation (self-healing analysis)
If a test fails and `env.AI` is available:
- Invoke the existing workers-ai provider used in the repo (or add it if missing).
- Prompt: “Analyze this error log: [LOG]. Suggest a fix or remediation step.”
- Store suggestion in `HealthTestResult.aiSuggestion`

If `env.AI` is missing:
- Do not crash health execution; store a clear placeholder like “AI binding not configured”.

---

## Step 3 — Expand Health API routes (Zod validation required)
Create or update: `backend/src/routes/health.ts` (or repo equivalent)

Add endpoints (names must match exactly):
1) `POST /api/health/run`
   - Triggers an immediate run of all tests (code + DB)
   - Returns an execution summary (counts + job/runId if you add it)
2) `GET /api/health/history`
   - Returns recent results (include aiSuggestion)
   - Support query params like `limit`, `onlyFailures`, `since` if easy
3) `POST /api/health/tests`
   - Registers a new `HealthTestDefinition` (dynamic test)
   - Validate input with Zod (name, target, method, expectedStatus, frequencySeconds, criticality, enabled)

Wire the routes into the existing Hono app/router without breaking current endpoints.

---

## Step 4 — Do not break test-agent.ts
If the repo has `test-agent.ts` (or an equivalent test runner):
- Do not delete it.
- Do not change its public behavior.
- If it references prior HealthService behavior, add compatibility shims rather than removing old exports.

---

## Step 5 — Add governance rule (Always On)
Create: `.agent/rules/HEALTH_GOVERNANCE.md`

Content must be exactly:

```md
# Health Governance Protocol
**Activation:** Always On

1.  **Definition of Done:** No feature is complete without a corresponding Health Check.
2.  **Comprehensive Validation:** Checks must verify *functionality*, not just existence.
    - ❌ Bad: "Is Token Null?"
    - ✅ Good: "Validate Token with Provider & Check Scopes".
3.  **Self-Correction:** If you modify a schema or route, you MUST update the corresponding `HealthTestDefinition` or code check immediately.
4.  **Registry:** All new checks must be registered in `backend/src/health/registry.ts` or added as a seed in `backend/prisma/seed.ts`.


⸻

Step 6 — Add run-health-suite workflow

Create: .agent/workflows/run-health-suite.md

Workflow steps:
	1.	Trigger POST /api/health/run
	2.	Poll for completion (if synchronous, skip poll; if async, poll /history by runId)
	3.	Fetch results via GET /api/health/history
	4.	If failures exist:
	•	Summarize failed tests
	•	Summarize AI remediation suggestions
	5.	If success:
	•	Output: “All Systems Nominal”

Ensure the workflow performs the calls (curl/node script) and does not ask the user to do it.

⸻

Step 7 — Update AGENTS.md (Reliability section)

Append a section titled “Reliability” to AGENTS.md that references:
	•	@HEALTH_GOVERNANCE
	•	/run-health-suite

Do not rewrite the whole file—append only.

⸻

Step 8 — Frontend documentation & tooling (conditional)

If frontend/ exists:
	•	Create: frontend/src/app/pages/docs/backend/HealthService.tsx
	•	Document:
	•	Hybrid (Code + DB) architecture
	•	AI healing concept with an example UI card next to failed test
	•	Use Oklch colors for new UI components in the examples
	•	Add a “Retrofit Existing Worker” card containing this exact prompt:

# Retrofit Request: Health Service Injection
I have an existing Cloudflare Worker project. Please inject the "Core Health Service" into it:
1.  Add `HealthTestDefinition` & `HealthTestResult` to my `schema.prisma`.
2.  Copy `backend/src/health/` service logic, adapting imports to my structure.
3.  Create an `env.AI` binding if missing.
4.  Generate a basic "Database Connectivity" check to start.

If no frontend exists:
	•	Do not create one in this workflow (leave frontend creation to the repo’s existing standards).

⸻

Step 9 — Validation gate (no homework)

Run:
	•	Install deps (repo standard)
	•	Prisma generate + migrations
	•	Typecheck/build
	•	Any test suite present

Fix failures before reporting completion.

⸻

Step 10 — Completion report

Provide:
	•	List of files created/modified
	•	How to run /run-health-suite
	•	Any remaining follow-ups (should be minimal)
	•	Confirm test-agent.ts behavior preserved

This is the workflow file only. If you want, I can also generate the companion `.agent/workflows/run-health-suite.md` content as an actual runnable workflow (with concrete curl commands), but the above already instructs the agent to create it as part of the retrofit.
