---
trigger: always_on
---

---
name: Cloudflare Worker API Contract Standard (Hono + Zod OpenAPI)
activation: always_on
---

# Objective
For any Cloudflare Workers service that exposes an API (REST, WebSocket, RPC, or any combination), the repository MUST implement a standardized API surface using:
- **Hono**
- **@hono/zod-openapi** (OpenAPI 3.1)
- **Swagger UI** route
- **Dynamic** `/openapi.json` and `/openapi.yaml`
- Frontend must **host/serve** the Swagger UI route and include **navigation links** to `/swagger`, `/openapi.json`, `/openapi.yaml`.

This is the default standard for **all Cloudflare Worker deployments** in this workspace unless the user explicitly opts out.

# Non-negotiable Requirements
## 1) Entry points
The project MUST provide these API entrypoints (even if some are initially “minimal scaffolds”):
1) **REST API** entrypoint (Hono routes)
2) **WebSocket API** entrypoint (Hono upgrade or Durable Object WS pattern—choose what fits the repo)
3) **RPC entrypoint** (define a typed RPC interface; can be Hono route-based RPC, JSON-RPC, tRPC-like minimal contract, or internal “/rpc” dispatcher—pick one consistent approach)

If a repo already has one of these, keep it and integrate the others without breaking existing behavior.

## 2) OpenAPI + Swagger routes (dynamic)
The Worker MUST expose:
- `GET /openapi.json` (OpenAPI 3.1 JSON, generated dynamically from route definitions)
- `GET /openapi.yaml` (same spec rendered as YAML dynamically)
- `GET /swagger` (Swagger UI powered by `/openapi.json`)

Rules:
- Do NOT commit static OpenAPI artifacts as the “source of truth”.
- The live endpoints are the source of truth.
- If the repo uses `OpenAPIHono`, generate the document via `app.getOpenAPI31Document(...)` (or equivalent) and return JSON/YAML from that.

## 3) Zod-first contract
- Define request/response validation using **Zod schemas**.
- Every REST route should be defined via `@hono/zod-openapi` so it contributes to OpenAPI automatically.
- Prefer explicit response schemas (including error schemas) where practical.

## 4) Frontend integration
If the repo has a frontend (Workers Assets, Cloudflare Pages, or Vite app served via Workers):
- The frontend must include navigation links to:
  - `/swagger`
  - `/openapi.json`
  - `/openapi.yaml`
- The frontend should “host” Swagger by exposing `/swagger` as a first-class route. (If the UI is served by the Worker route, link to it from frontend navigation; if separate frontend exists, link to the Worker base URL swagger route.)

## 5) Routing + deployment assumptions
- This standard must work when deployed behind a Cloudflare Worker route, custom domain, or Pages + Functions style setup.
- Avoid hardcoding absolute origins; use relative paths for swagger config (`url: '/openapi.json'`).

# Implementation Guidance (preferred patterns)
## Preferred library set
- `hono`
- `@hono/zod-openapi`
- `@hono/swagger-ui`
- `yaml` (for YAML serialization) OR equivalent safe YAML serializer

## Preferred shape
- `src/app.ts` exports configured `OpenAPIHono` app
- `src/index.ts` (or `src/worker.ts`) exports the fetch handler
- `src/routes/*` contains REST + OpenAPI route modules
- `src/ws/*` contains WebSocket implementation
- `src/rpc/*` contains RPC dispatcher/types

# Behavioral constraints for the Agent
- If asked to “create an API”, “add endpoints”, “add websocket”, “add rpc”, or “deploy worker”, you MUST ensure this standard is present.
- If the repo is missing these endpoints, scaffold them.
- If the repo already has OpenAPI, update it to match this dynamic hosting contract and ensure `/swagger` exists.
- Do not remove existing endpoints; integrate and keep backward compatibility unless instructed otherwise.
- If you add a new dependency (yaml, swagger-ui, etc.), also update docs/README briefly if present.

# Quick acceptance checklist (must satisfy)
- [ ] `GET /openapi.json` returns OpenAPI 3.1 JSON dynamically
- [ ] `GET /openapi.yaml` returns YAML dynamically
- [ ] `GET /swagger` loads Swagger UI successfully
- [ ] REST routes defined via zod-openapi and appear in spec
- [ ] WebSocket entrypoint exists (implemented or minimally scaffolded)
- [ ] RPC entrypoint exists (implemented or minimally scaffolded)
- [ ] Frontend navigation links exist for swagger + specs