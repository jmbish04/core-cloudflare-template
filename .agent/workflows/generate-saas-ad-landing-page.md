---
title: Generate SaaS Landing Page (ASSETS-Only)
description: Generate or upgrade a cinematic SaaS-style landing page for a Cloudflare Worker using static assets only. Inline HTML responses are forbidden.
---

## Global Constraint (Hard Rule)
🚫 **Inline HTML frontends are NOT allowed.**

All frontend content MUST be served via **Cloudflare Workers ASSETS** (static files).
- No `return new Response("<html>...")`
- No template strings
- No JSX rendered inside the Worker runtime

The Worker may only:
- route requests
- serve ASSETS
- expose APIs

---

## Step 0 — Frontend detection & classification
Inspect the repository and classify the current frontend state into **exactly one** of the following:

### Case A — Existing static frontend via ASSETS
Indicators:
- `assets/`, `public/`, or `frontend/dist/` referenced in `wrangler.jsonc`
- `assets = { directory = ... }` or equivalent
- No inline HTML responses

### Case B — Inline frontend (forbidden pattern)
Indicators:
- `return new Response("<!DOCTYPE html>...")`
- HTML embedded in Worker routes
- JSX/HTML strings in `index.ts`

### Case C — No frontend present
Indicators:
- API-only Worker
- No ASSETS config
- No HTML responses

Proceed based on the detected case.

---

## Step 1 — Case A: Upgrade existing ASSETS frontend
If a static ASSETS frontend already exists:

1) **Respect the existing stack**
   - Do NOT change frameworks unless required
   - Do NOT convert static HTML → React unless explicitly instructed
   - Preserve routing conventions

2) **Extract existing landing-page content**
   - Headline
   - Value propositions
   - CTA links
   - Any domain-specific copy

3) **Replace the landing page UX**
   - Rewrite the landing page using the **cinematic SaaS style**
   - Preserve meaning, not layout
   - Existing content is *input*, not the output

4) **Do NOT remove other existing static pages**
   - Only replace the landing page
   - Leave docs, admin, or other static routes intact

---

## Step 2 — Case B: Inline frontend → migrate to ASSETS (mandatory)
If inline HTML frontend is detected:

1) **Extract inline pages**
   - Capture all inline HTML routes
   - Identify unique pages (landing, docs, etc.)

2) **Install ASSETS frontend**
   - Create a static frontend directory
   - Configure `wrangler.jsonc` to serve ASSETS
   - Remove inline HTML responses from Worker

3) **Migrate content**
   - Convert inline landing page → new SaaS-style landing page
   - Convert any *additional* inline pages into static assets
   - Preserve routes and URLs

4) **Worker responsibility after migration**
   - API routing only
   - Static serving delegated to ASSETS

Inline HTML must not remain anywhere in the Worker.

---

## Step 3 — Case C: No frontend → install standard SaaS frontend
If no frontend exists:

### Install the **standard SaaS frontend stack**
**Frontend requirements (non-negotiable):**
- React 18
- Vite 5
- Tailwind CSS
- shadcn/ui
- Lucide React
- React Router v6

**Structure (required):**

frontend/
src/
app/
router.tsx        # Centralized routing
pages/
Landing.tsx
Docs.tsx (optional)
components/
styles/
index.html
vite.config.ts

4) Configure `wrangler.jsonc`:
- Serve built assets via ASSETS
- Worker remains API-only

---

## Step 4 — Generate cinematic SaaS landing page
Regardless of path (A/B/C), the final landing page MUST:

### Content structure
1) Hero section (gradient background)
2) Problem statement
3) Solution / architecture overview
4) Feature grid (4–6 cards)
5) Metrics / impact
6) Use cases
7) Roadmap / next steps
8) CTA footer

### Style requirements
- TailwindCSS
- Indigo + Emerald palette
- Inter or Manrope font
- Section banding
- Smooth scroll
- Subtle motion (IntersectionObserver or CSS)

### Tone
- Technical confidence
- “Spec as story”
- No marketing fluff
- Clear linkage to APIs (`/swagger`, `/openapi.json`)

---

## Step 5 — Routing & navigation
- Landing page must link to:
  - `/swagger`
  - `/openapi.json`
- Use React Router v6 if React is present
- Navigation must be static-client-side only

---

## Step 6 — Validation
Before completion:

- Confirm **no inline HTML remains**
- Confirm ASSETS are configured and served
- Confirm landing page renders locally
- Confirm API routes unaffected

Fix issues before concluding.

---

## Step 7 — Completion report
Provide:
- Frontend case detected (A / B / C)
- Files created / modified
- ASSETS directory used
- Any content migrated
- Confirmation inline HTML was eliminated
