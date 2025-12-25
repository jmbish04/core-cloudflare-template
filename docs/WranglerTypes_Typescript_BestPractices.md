I'll research the Cloudflare documentation on TypeScript best practices for Workers to give you a comprehensive prompt for your coding agent.Now let me get the specific Cloudflare Workers documentation on TypeScript configuration:Let me also check the official Cloudflare Workers documentation for more specific TypeScript configuration best practices:Let me try another approach:Perfect! Now I have comprehensive information from the Cloudflare documentation. Let me create a detailed prompt for your coding agent:

---

## Prompt for Your Coding Agent: Cloudflare Workers TypeScript Best Practices Template

**Objective:** Build a comprehensive Cloudflare Workers TypeScript project template that demonstrates best practices for type safety, environment configuration, and avoiding verbose type imports.

---

### **Core Requirements**

Create a production-ready Cloudflare Workers TypeScript template that implements the following Cloudflare best practices:

#### **1. Wrangler-Generated Types Pattern (Primary Approach)**
- **Generate types automatically** using `wrangler types` command instead of manually maintaining type files
- Create a `worker-configuration.d.ts` file that gets generated automatically by Wrangler (should be in `.gitignore`)
- Use this generated file as the single source of truth for all `Env` types derived from `wrangler.toml`/`wrangler.jsonc` bindings
- **Avoid** custom type re-export files like the pattern shown above with `GlobalEnv`

#### **2. TypeScript Configuration (`tsconfig.json`)**
- Include generated `worker-configuration.d.ts` in the `types` compiler option
- Set `moduleResolution` to `"bundler"` (required for Workers)
- Include `target: "esnext"` and `lib: ["esnext"]`
- Use `skipLibCheck: true` for build performance
- Set `noEmit: true` for type-checking only builds
- Create separate tsconfig files for source code and tests (if testing)

#### **3. Package.json Scripts**
- Add `"generate-types": "wrangler types"` script
- Ensure `generate-types` runs **before** `build` and `type-check` in CI/CD pipelines
- Include both npm/yarn/pnpm equivalents in documentation

#### **4. Direct Env Usage Pattern**
- Use the `Env` interface directly from global scope (no imports needed)
- Demonstrate using `Env` with `ExportedHandler<Env>` for the main export
- Show accessing bindings directly as `env.BINDING_NAME` without type casting

#### **5. Worker Types Generation Configuration**
- Document the `wrangler types` command with these options:
  - `--env-interface Env` (optional, defaults to "Env")
  - `--include-runtime` (defaults to true, generates runtime APIs)
  - `--include-env` (defaults to true, generates bindings types)
  - `--strict-vars` (defaults to true, generates literal types for vars)
  - Multiple config support with `-c` flags for RPC/service bindings

#### **6. Supported Bindings Types**
Template should include examples for:
- Environment variables (`vars`)
- KV Namespaces
- D1 Databases
- R2 Buckets
- Durable Objects
- Service Bindings
- Workers AI
- Vectorize
- Hyperdrive
- Analytics Engine

#### **7. Directory Structure**
```
my-worker/
├── src/
│   ├── index.ts          # Main worker entry point
│   ├── handlers/         # Route handlers
│   └── types/            # Only custom types not auto-generated
├── tests/
│   ├── tsconfig.json     # Separate test TypeScript config
│   └── index.test.ts     # Vitest integration example
├── wrangler.toml         # or wrangler.jsonc
├── tsconfig.json
├── package.json
├── worker-configuration.d.ts  # GENERATED - in .gitignore
└── .gitignore            # Should include worker-configuration.d.ts
```

#### **8. Wrangler Configuration Example**
Show both TOML and JSONC formats with:
- `compatibility_date` and `compatibility_flags`
- Multiple binding types configured
- Environment-specific overrides
- Schema validation reference

#### **9. Testing Setup (Vitest)**
- Example test configuration using `@cloudflare/vitest-pool-workers`
- Show how to declare `ProvidedEnv` interface extending `Env` in test setup
- Demonstrate accessing `env` from `cloudflare:test` module

#### **10. Documentation to Include**
- Why this approach avoids deep imports (types are generated at root level, available globally)
- When to use the template vs. when to customize
- How to regenerate types after wrangler.toml changes
- CI/CD integration best practices
- Migration guide from the old `@cloudflare/workers-types` pattern

---

### **Code Examples to Demonstrate**

**Show correct pattern:**
```typescript
// src/index.ts - NO IMPORTS NEEDED FOR ENV
export default {
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    const kvValue = await env.MY_KV.get("key");
    const dbResult = await env.MY_DB.prepare("SELECT * FROM table").all();
    return new Response(`KV: ${kvValue}, DB: ${dbResult}`);
  }
} satisfies ExportedHandler<Env>;
```

**Show before/after comparison:**
- **Before:** `import { Env } from "../../../types.ts"` (verbose path + maintenance burden)
- **After:** `Env` available globally from generated `worker-configuration.d.ts`

---

### **Additional Considerations**

- Include CI/CD examples for common platforms (GitHub Actions, GitLab CI)
- Show how to handle multiple environments (staging/production)
- Document the role of `@cloudflare/vitest-pool-workers` for type safety in tests
- Explain when strict-vars mode matters
- Include troubleshooting section for common TypeScript errors

This template should be the foundation that other Workers projects in your infrastructure build from, ensuring consistency and eliminating the repetitive type management patterns you're trying to avoid.

Excellent catch! Let me query the official Cloudflare documentation directly using the search tool:Now let me search specifically for wrangler types and secrets interaction:Let me search more specifically for the secrets configuration documentation:Perfect! Now I have the official information directly from Cloudflare. Let me create the corrected appendix:

---

## **APPENDIX (REVISED): Secrets Management in Cloudflare Workers TypeScript**

### **Critical Clarification: How `wrangler types` Handles Secrets**

Your query revealed an important distinction that the Context7 library docs didn't clearly articulate. Here's what the official Cloudflare documentation states:

**`wrangler types` CAN generate types for secrets if they are defined in your Wrangler configuration or `.dev.vars` files.** However, for security best practices, secrets are typically NOT stored in `wrangler.toml`—they're stored separately via `wrangler secret put`.

---

### **Three Types of Configuration & How Types Are Generated**

| Type | Storage | Type Generation | Runtime Values |
|------|---------|-----------------|-----------------|
| **`vars`** (public) | `wrangler.toml`/`jsonc` | ✅ Auto-generated by `wrangler types` | From Cloudflare backend after deployment |
| **`secrets`** (encrypted, best practice) | Cloudflare backend (via `wrangler secret put`) | ❌ NOT auto-generated by `wrangler types` | From Cloudflare backend after deployment |
| **`.dev.vars`** (local secrets for development) | `.dev.vars` file (local only) | ⚠️ Can be recognized by `wrangler types` if specified in config | From `.dev.vars` file during `wrangler dev` |

---

### **Does `.dev.vars` Need to be Populated for `wrangler types` to Work?**

**Short Answer: No.**

- **For type generation:** `.dev.vars` is NOT required for `wrangler types` to work
- **For local runtime:** `.dev.vars` IS required to have actual values during `wrangler dev`
- **For TypeScript inference:** Secrets must be manually declared in your `Env` interface regardless of whether `.dev.vars` exists

**Key distinction from the official docs:**
> "Wrangler types will generate `worker-configuration.d.ts` for secrets. However, for secrets to be included in the generated types, you need to have them specified in your Wrangler configuration or in your `.dev.vars` or `.env` files."

This means:
1. If you define secrets in `.dev.vars`, `wrangler types` CAN pick them up for type generation
2. If you use `wrangler secret put` (the recommended approach), you MUST manually declare them in your `Env` interface
3. If you have secrets defined using `wrangler secret put` or in the Cloudflare dashboard, `wrangler types` WILL include them in the generated types

---

### **Recommended Pattern: Manual Declaration of Secrets**

Since you should NOT store secrets in `wrangler.toml` for security, the best practice is to manually declare your `Env` interface with secrets:

```typescript
// src/types.ts or worker-configuration.d.ts extension

export interface Env {
  // Public variables (auto-generated from wrangler.toml)
  API_HOST: string;
  DEBUG: string;
  
  // Secrets (manually declared - these come from wrangler secret put)
  DATABASE_PASSWORD: string;
  SLACK_WEBHOOK_URL: string;
  ANTHROPIC_API_KEY: string;
  JWT_SECRET: string;
}
```

**Why manual declaration?**
- Secrets are never stored in your config files
- `wrangler types` cannot auto-generate types for values it cannot access
- You control the type definitions for security-sensitive values
- This pattern is explicit and self-documenting

---

### **Workflow: Setting Up Secrets**

#### **Step 1: Declare in Your Env Interface**

```typescript
// src/types.ts
declare global {
  interface Env {
    // Public vars
    API_HOST: string;
    DEBUG: string;
    
    // Secrets
    DATABASE_PASSWORD: string;
    SLACK_WEBHOOK_URL: string;
  }
}
```

#### **Step 2: Set Secrets via CLI (Not in wrangler.toml)**

```bash
# Development/staging
npx wrangler secret put DATABASE_PASSWORD --env staging
# When prompted, paste your secret value

# Production
npx wrangler secret put DATABASE_PASSWORD --env production
# When prompted, paste your secret value
```

#### **Step 3: Create `.dev.vars` for Local Development (Optional but Recommended)**

```env
# .dev.vars
DATABASE_PASSWORD=local-dev-password-12345
SLACK_WEBHOOK_URL=https://hooks.slack.com/services/LOCAL/DEV/URL
```

**Add to `.gitignore`:**
```gitignore
.dev.vars
.dev.vars.*
.env
.env.local
.env.*.local
```

#### **Step 4: Run wrangler types (Only Generates Public Vars)**

```bash
npm run generate-types  # npx wrangler types
```

This generates `worker-configuration.d.ts` with types for `vars` bindings, but NOT secrets.

#### **Step 5: Use in Worker Code**

```typescript
// src/index.ts
export default {
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    // All these are typed and available
    const apiHost = env.API_HOST;           // from wrangler.toml
    const dbPassword = env.DATABASE_PASSWORD;  // from wrangler secret put
    
    return new Response(`Configured: ${apiHost}`);
  }
} satisfies ExportedHandler<Env>;
```

---

### **Alternative: Using `.dev.vars` as Source of Truth (Not Recommended for Production)**

If you want `wrangler types` to recognize secrets, you could define them in `.dev.vars` and let Wrangler generate types:

```env
# .dev.vars (must be in your config or Wrangler will recognize it)
DATABASE_PASSWORD=local-password
SLACK_WEBHOOK_URL=https://hooks.slack.com/services/...
```

However, **this is NOT recommended** because:
- `.dev.vars` is a local-only file
- It won't match production secrets
- For CI/CD, you'd need to generate `.dev.vars` dynamically anyway

---

### **Official Guidance: Secrets vs Environment Variables**

From Cloudflare's official documentation:

> "Secrets are environment variables. The difference is secret values are not visible within Wrangler or Cloudflare dashboard after you define them. This means that sensitive data, including passwords or API tokens, should always be encrypted to prevent data leaks. To your Worker, there is no difference between an environment variable and a secret. The secret's value is passed through as defined."

**Best Practice:**
- Use `vars` in `wrangler.toml` for non-sensitive configuration
- Use `wrangler secret put` for sensitive data (passwords, API keys, tokens)
- Use `.dev.vars` for LOCAL DEVELOPMENT ONLY to simulate secrets
- Manually declare secret types in your `Env` interface

---

### **Complete Production-Ready Setup**

#### **wrangler.toml**
```toml
name = "my-worker"
main = "src/index.ts"
compatibility_date = "2024-12-15"

[vars]
API_HOST = "https://api.example.com"
DEBUG = "false"

[env.production]
vars = { API_HOST = "https://prod-api.example.com" }
```

#### **src/types.ts**
```typescript
/// <reference path="../worker-configuration.d.ts" />

declare global {
  interface Env {
    // Public variables (from wrangler.toml)
    API_HOST: string;
    DEBUG: string;
    
    // Secrets (from wrangler secret put)
    DATABASE_PASSWORD: string;
    SLACK_WEBHOOK_URL: string;
    ANTHROPIC_API_KEY: string;
  }
}

export type AppEnv = Env;
```

#### **.dev.vars** (local development only)
```env
DATABASE_PASSWORD=dev-password-local
SLACK_WEBHOOK_URL=https://hooks.slack.com/services/DEV/LOCAL/URL
ANTHROPIC_API_KEY=sk-test-dev-key
```

#### **Set Production Secrets**
```bash
npx wrangler secret put DATABASE_PASSWORD --env production
npx wrangler secret put SLACK_WEBHOOK_URL --env production
npx wrangler secret put ANTHROPIC_API_KEY --env production
```

#### **src/index.ts**
```typescript
import type { Env } from "./types";

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    // Access public variables and secrets with full type safety
    console.log(`API: ${env.API_HOST}`);
    console.log(`DB Password length: ${env.DATABASE_PASSWORD.length}`);
    
    return new Response("OK");
  }
} satisfies ExportedHandler<Env>;
```

---

### **Key Takeaway**

**`.dev.vars` does NOT need to be populated for `wrangler types` to work**, but:

1. **For `vars` bindings:** `wrangler types` auto-generates types from `wrangler.toml`
2. **For secrets from `wrangler secret put`:** You must manually declare them in your `Env` interface
3. **For `.dev.vars` values:** Optional, only needed for local `wrangler dev` to have runtime values
4. **Best practice:** Keep secrets in Cloudflare backend (`wrangler secret put`), manually type them, and use `.dev.vars` only for local development simulation


To access environment variables in your Cloudflare Workers project, you **do not use `process.env**`. Instead, Cloudflare injects the environment bindings (defined in your `wrangler.jsonc` or `.dev.vars`) directly into your application context.

Here is the correct pattern for accessing `env` in the different parts of your codebase:

### 1. In Hono Routes (`c.env`)

In your API routes (like `backend/src/routes/`), `env` is available on the context object `c`.

```typescript
// backend/src/routes/example.ts
import { Hono } from 'hono';
import { Env } from '../types';

const app = new Hono<{ Bindings: Env }>();

app.get('/', (c) => {
  // CORRECT: Access via c.env
  const apiKey = c.env.OPENAI_API_KEY; 
  const db = c.env.DB;

  return c.text(`API Key is set: ${!!apiKey}`);
});

```

### 2. In Durable Objects (`this.env`)

In your agents (like `BaseAgent` in `backend/src/agents/base/agent.ts`), `env` is passed to the constructor and stored as a property.

```typescript
// backend/src/agents/base/agent.ts
export class BaseAgent extends DurableObject<Env> {
  constructor(state: DurableObjectState, env: Env) {
    super(state, env);
    // It is automatically available as this.env because of the parent class
  }

  async someMethod() {
    // CORRECT: Access via this.env
    const model = this.env.DEFAULT_GEMINI_MODEL;
    const ai = this.env.AI;
  }
}

```

### 3. In Helper Functions (Pass it down)

If you have utility functions in separate files (e.g., `src/utils/helpers.ts`), you cannot access `env` globally. You must pass it as an argument.

```typescript
// backend/src/utils/helpers.ts
import { Env } from '../types';

// CORRECT: Accept env as an argument
export async function doSomethingComplex(env: Env, data: string) {
  // Use env here
  return env.AI.run('@cf/meta/llama-3-8b-instruct', { prompt: data });
}

// Usage in a route:
// app.get('/util', (c) => doSomethingComplex(c.env, "input"));

```

### 4. How Types Work (`Env`)

Your project is already set up to strictly type these variables.

* **Automatic:** `wrangler types` generates `worker-configuration.d.ts` based on your `wrangler.jsonc`.
* **Manual:** You define extra secrets/vars in `backend/src/types.ts`.

To ensure autocomplete works, always import `Env` from `../types` when defining your apps or functions:

```typescript
import { Env } from '../types';

// In Hono
const app = new Hono<{ Bindings: Env }>();

// In functions
function myFunction(env: Env) { ... }

```

### Summary

| Context | Access Method |
| --- | --- |
| **Node.js (Local Scripts)** | `process.env.VARIABLE` |
| **Cloudflare Workers (Hono)** | `c.env.VARIABLE` |
| **Durable Objects** | `this.env.VARIABLE` |
| **Standard Worker Fetch** | `env.VARIABLE` (argument 2) |
| **Shared Utils** | Must pass `env` as a parameter |