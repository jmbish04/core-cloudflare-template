---
title: No-Lazy TODO Sweep (Cloudflare Docs Mandatory)
description: Scan the repo for TODO/FUTURE/OPTIONAL/lazy placeholders, and for each one, mandatory use the Cloudflare docs MCP tool to implement the missing work (no deferrals).
---

## Step 0 — Define banned patterns
Treat the following as “lazy placeholders” that must be eliminated from code (not docs unless explicitly requested):
- `TODO`
- `FIXME`
- `HACK`
- `WORKAROUND`
- `TEMP`
- `TEMPORARY`
- `FOR NOW`
- `LATER`
- `FUTURE`
- `OPTIONAL`
- `TBD`
- `WIP`
- `stub`
- `placeholder`

Also treat any variation of:
- “left as an exercise”
- “we’ll wire this up later”
- “not implemented yet”

as a violation.

---

## Step 1 — Repo-wide scan (code-first)
Run a repo-wide scan to collect matches with file + line numbers.

Preferred (ripgrep):
```bash
rg -n -S "(TODO|FIXME|HACK|WORKAROUND|TEMP|TEMPORARY|FOR NOW|LATER|FUTURE|OPTIONAL|TBD|WIP|stub|placeholder)" .

Fallback (grep):

grep -RInE "(TODO|FIXME|HACK|WORKAROUND|TEMP|TEMPORARY|FOR NOW|LATER|FUTURE|OPTIONAL|TBD|WIP|stub|placeholder)" .

Create an internal list of findings:
	•	file path
	•	line number
	•	matched text
	•	quick categorization:
	•	Cloudflare-specific
	•	Sandbox SDK-specific
	•	General code debt

⸻

Step 2 — Prioritize (must fix all, but order matters)

Fix in this order:
	1.	Anything related to Sandbox SDK backend connection
	2.	Anything related to Cloudflare runtime behavior (Workers, DO, D1, Queues, Workflows, Assets, AI, Auth)
	3.	Anything related to security / secrets
	4.	Everything else

⸻

Step 3 — Mandatory Cloudflare Docs MCP query per item

For EACH finding (every TODO/lazy placeholder), do the following:
	1.	Identify the implementation question implied by the placeholder.
	2.	Run the MCP tool:
	•	search_cloudflare_documentation (aka cloudflare-docs)
	3.	Use the returned guidance to implement the missing code properly.

Hard requirement:
	•	The workflow MUST NOT “batch” doc lookups.
	•	It MUST perform at least one Cloudflare docs MCP lookup per finding.
	•	If multiple findings are the same root issue, still do individual lookups but reuse the implementation consistently.

⸻

Step 4 — Implement (no deferrals)

Replace the placeholder with real implementation:
	•	No new TODOs.
	•	No “for now”.
	•	If config is missing, fail loudly at runtime with clear messages.
	•	If the placeholder concerns a Cloudflare feature, implement it using Cloudflare-recommended patterns from docs.

For Sandbox SDK backend:
	•	Implement real client init + real request wiring
	•	Use env vars:
	•	SANDBOX_API_BASE_URL
	•	SANDBOX_API_KEY
	•	Throw/return clear errors when unset

⸻

Step 5 — Re-scan until clean

Re-run the scan from Step 1 and repeat Steps 3–4 until:
	•	No matches remain in code.

If the repo intentionally includes TODOs in docs:
	•	Leave docs untouched unless explicitly requested
	•	But remove TODOs from executable code paths (src/, backend/, workers/, etc.)

⸻

Step 6 — Validation (no homework)

Run repo-standard checks:
	•	install deps (detected manager)
	•	typecheck/build
	•	tests if present

Fix failures before concluding.

⸻

Step 7 — Final report

Output:
	•	Count of findings fixed
	•	Files modified
	•	For each fix: short note of what was implemented (no long essays)
	•	Confirmation that rescan returned zero matches


