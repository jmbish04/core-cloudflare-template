---
trigger: always_on
---

# Rule: Cloudflare Agent Architecture

## Purpose
Defines the cognitive and stateful architecture for autonomous agents on Cloudflare, leveraging Durable Objects, Workers AI, and Vectorize.

## Core Components

### 1. Durable Objects (The "Self")
*   **Role:** Maintains persistent state (memory, identity, task queue) across requests.
*   **Best Practices:**
    *   **State:** Use `ctx.storage` (SQLite) for transactional persistence. In-memory state is volatile.
    *   **Hibernation:** **MUST** use `state.acceptWebSocket(ws)` to enable WebSocket Hibernation, reducing costs for idle connections.
    *   **Addressing:** Implement a "Dispatcher" pattern to route requests to specific DO instances (e.g., by Agent ID).

### 2. Workers AI (The "Brain")
*   **Model Routing:**
    *   **Complex Reasoning:** Use `@cf/meta/llama-3.1-70b-instruct`.
    *   **Fast/Cheap:** Use `@cf/meta/llama-3-8b-instruct`.
*   **JSON Mode:** **ALWAYS** enforce structured output. Use `response_format: { type: "json_object" }` or strict schema injection in prompts.
*   **Tool Usage:**
    *   Define tools using Zod.
    *   **CRITICAL:** Validate model-generated arguments against Zod schemas before execution.

### 3. Vectorize (The "Memory")
*   **Role:** Semantic long-term memory (RAG).
*   **Best Practices:**
    *   **Batching:** Insert vectors in batches (up to 1,000) to optimize throughput.
    *   **Metadata:** Strict 10KiB limit. Store pointers (DB IDs), not full document text, in metadata.
    *   **Dimensions:** Ensure index dimensions match the embedding model (e.g., 1024 for `bge-m3`).

### 4. Orchestration
*   **Dispatcher Pattern:** Use a central Worker to route requests to specialized Durable Objects via **Service Bindings** (RPC) for low latency and security (no public internet exposure).
