---
title: Retrofit Multi-Protocol Cloudflare Worker
description: Upgrade an existing Cloudflare Worker to expose REST, WebSocket, RPC, and MCP entrypoints backed by a shared command registry and dynamic OpenAPI 3.1 generation.
---

## Step 0 — Repository verification
Confirm the repo is a Cloudflare Worker:
- wrangler.json / wrangler.jsonc present
- TypeScript entrypoint exists
- No legacy Service Worker syntax

Abort if incompatible.

---

## Step 1 — Establish shared command registry
Create or update `src/rpc.ts`:
- Define a single `rpcRegistry` mapping method → handler
- Validate all inputs with Zod
- Return typed success/error envelopes
- Ensure handlers are reusable across REST, WS, RPC, and MCP

---

## Step 2 — Implement REST API (Hono)
Create or update `src/router.ts`:
- Mount routes under `/api/*`
- Map REST routes to `rpcRegistry`
- Apply CORS **only** to `/api/*`
- Use consistent error envelope

---

## Step 3 — Implement RPC HTTP surface
Add `/rpc` endpoint:
- Accept `{ method, params }`
- Dispatch via `dispatchRPC`
- Intended for testing + non-WS clients
- Preserve compatibility with service binding invocation

---

## Step 4 — Implement WebSocket via Durable Object
Create `src/do/RoomDO.ts`:
- Use **hibernatable WebSocket API**
- Accept connections via `this.ctx.acceptWebSocket`
- Broadcast messages to room participants
- Support room multiplexing via query param or header

Wire `/ws` route to DO via namespace binding.

---

## Step 5 — Implement MCP endpoints
Create `src/mcp.ts`:
- `GET /mcp/tools` → derive tools from `rpcRegistry`
- `POST /mcp/execute` → `{ tool, params }`
- Dispatch through the same registry
- Return JSON-RPC–style success/error objects

Mount MCP routes under `/mcp/*`.

---

## Step 6 — Dynamic OpenAPI 3.1 generation
Create `src/utils/openapi.ts`:
- Register all schemas with `zod-to-openapi`
- Generate OpenAPI **at request time**
- Serve:
  - `GET /openapi.json`
  - `GET /openapi.yaml`

Ensure:
- `openapi: "3.1.0"`
- Proper `jsonSchemaDialect`
- Paths reflect REST surface accurately

---

## Step 7 — Worker entrypoint wiring
Update `src/index.ts`:
- Route:
  - `/` → health
  - `/api/*` → Hono router
  - `/rpc` → RPC handler
  - `/ws` → DO fetch
  - `/mcp/*` → MCP handlers
  - `/openapi.{json|yaml}` → dynamic spec

Ensure no duplicate routing logic.

---

## Step 8 — Wrangler configuration
Update `wrangler.jsonc`:
- Enable `nodejs_compat`
- Bind Durable Object
- Add migrations for DO class
- Enable observability

Only include bindings actually used.

---

## Step 9 — Examples & verification
Create `tests/examples.md`:
- curl examples for REST + MCP
- WebSocket browser + Node example
- RPC example using service binding

Run:
- install deps
- typecheck/build
- `wrangler dev`

Fix failures before concluding.

---

## Step 10 — Completion report
Output:
- Protocols enabled (REST / WS / RPC / MCP)
- Files created/modified
- How to verify endpoints
- Confirmation OpenAPI endpoints are live
