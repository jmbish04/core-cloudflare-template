# AI & Agents Architecture

## Core Philosophy: "Batteries Included"
Do not reinvent the wheel. This project has a centralized AI nervous system located in `src/ai`.
- **src/agents/base/agent.ts**: The parent class for all Durable Object agents.
- **src/ai**: The brain. Handles model switching, retries, sanitization, and the "Reasoning → Structuring" chain.

## The "Reasoning → Structuring" Chain
When using `worker-ai` (Cloudflare), the system automatically:
1.  **Reasons** using `gpt-oss-120b` (Unstructured deep thought).
2.  **Extracts** using `llama-3.3` (Strict JSON Schema enforcement).
*You get this for free by calling `this.generateStructured` in your agent.*

## Feature Kickstart Prompt
**Copy and paste this prompt when asking the AI to build a new feature:**

> **System Instruction:**
> You are building a feature for the `core-cloudflare-template` ecosystem.
> 
> **CRITICAL RULES:**
> 1. **Inheritance:** New agents MUST extend `BaseAgent` from `src/agents/base/agent.ts`.
> 2. **AI Usage:** NEVER call `env.AI.run` or `fetch('api.openai.com')` directly.
>    - Use `this.generateText()` for chat/reasoning.
>    - Use `this.generateStructured()` for data extraction.
> 3. **Tools:** Do not write new generic tools if they exist in `src/agents/tools`.
> 4. **Routing:** Rely on `src/agents/base/ai-router.ts` to handle provider differences.
> 
> **Context:**
> The `BaseAgent` provides `this.logger`, `this.prisma`, and `this.broadcast`. 
> Use them. Do not create new Prisma clients.
