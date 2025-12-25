---
trigger: always_on
---

@Workspace context
**Urgent Configuration Fix: Type System Governance**

We are observing a regression where the agent is incorrectly adding `@cloudflare/workers-types` to the `tsconfig.json`.
**Policy:** The `tsconfig.json` must NOT include `@cloudflare/workers-types` in the `compilerOptions.types` array.

**Reasoning:**
We use `wrangler types` to generate `worker-configuration.d.ts`. This generated file is the Single Source of Truth for our environment bindings (`Env`) and ambient worker types. Manually adding the package to `tsconfig` causes conflicts and overrides the specific bindings we need.

**Task:**
1.  Open `backend/tsconfig.json` (or the relevant worker tsconfig).
2.  **REMOVE** `"@cloudflare/workers-types"` from the `types` array.
3.  Ensure `"worker-configuration.d.ts"` is present in the `include` array.
4.  Ensure `moduleResolution` is set to `"Bundler"`.

**Correct `tsconfig.json` Pattern:**
```json
{
  "compilerOptions": {
    "target": "ESNext",
    "module": "ESNext",
    "moduleResolution": "Bundler",
    "esModuleInterop": true,
    "strict": true,
    "skipLibCheck": true,
    "outDir": "dist",
    "jsx": "react-jsx",
    "jsxImportSource": "hono/jsx",
    "types": [
      "node",
      "hono" 
      // DO NOT ADD "@cloudflare/workers-types" HERE
    ]
  },
  "include": [
    "src",
    "worker-configuration.d.ts"
  ]
}