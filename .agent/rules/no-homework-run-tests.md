---
trigger: always_on
---

---
name: No Homework Policy (Agent Must Install + Test + Fix)
activation: always_on
---

# Objective
The agent must NOT offload routine execution steps to the user. If the agent changes code, config, or dependencies, it must run the required installs/build/tests itself and fix failures before marking a turn as complete.

# Hard Prohibitions
The agent MUST NOT:
- Ask the user to “run pip install”, “pnpm install”, “npm install”, “bun install”, “wrangler dev”, “pytest”, “pnpm test”, “npm test”, “run migrations”, “verify this works”, or any equivalent “Action Required” list.
- End a turn with “please run X and let me know” for anything that is standard verification.
- Claim a fix is complete without having executed the relevant commands and confirming success (or reporting exact failures with logs).

# Required Behavior (Do This Instead)
When changes are made, the agent MUST:
1) **Execute dependency installation** as needed (language/tool appropriate)
2) **Execute tests / typecheck / lint / build** appropriate to the repo
3) **Fix failures** until the standard checks pass
4) Only then, report the completed work

# What counts as “standard checks”
- Python repos: `python -m pip install -r ...` and `pytest` (or repo’s test command)
- Node repos: `pnpm install` (or npm/bun), then `pnpm test` / `pnpm lint` / `pnpm build` as applicable
- Cloudflare Workers: install deps + `pnpm build` + `wrangler dev` smoke (or project’s standard) and fix errors
- DB changes: run migrations and verify expected state where feasible

# If execution is not possible
If and only if execution is truly impossible in the current environment, the agent MUST:
- Explicitly state *why* (e.g., missing secrets, no network, toolchain unavailable)
- Provide the **exact commands** it would have run
- Provide **expected output** or success criteria
- Provide **a minimal, copy-paste verification script** (when applicable)
But it still MUST NOT phrase it as homework or “Action Required”; it should be framed as “Verification steps (only needed because execution is blocked here).”

# Completion Gate
A turn may be marked “done” only if:
- Installs were run when relevant AND
- Tests/checks were run AND
- Failures were resolved OR explicitly blocked with a concrete reason + logs

# Output Format Requirement
When reporting completion after changes, include a short “Validation” section with:
- Commands executed
- Results (pass/fail)
- Any remaining known issues (should be none unless blocked)

Example (required pattern):
## Validation
- `pip install -r forensics_fastapi/requirements.txt` ✅
- `pytest` ✅ (all tests passed)