---
trigger: always_on
---


# Modular File Structure Standard

## Top Level
- **Fullstack:** `frontend/`, `backend/`
- **Worker-only:** `src/` (or entry point defined in config)

## Backend / Src Layout
```text
/
├── .vscode/
│   └── settings.json       # Optimized for Cloudflare TS
├── docs/
├── scripts/
│   ├── github_ops/
│   │   ├── create_pr.sh
│   │   └── get_pr_comments.sh
│   └── wrangler_ops/
│       ├── tail-logs.js
│       └── logs/
├── prisma/
│   ├── migrations/         # READ-ONLY
│   └── schema.prisma
├── src/
│   ├── agents/
│   │   ├── base/
│   │   │   ├── agent.ts    # BaseAgent class
│   │   │   ├── health.ts
│   │   │   ├── types.ts
│   │   │   └── utils.ts
│   │   ├── tools/
│   │   │   ├── cloudflare-mcp/
│   │   │   └── index.ts
│   │   ├── index.ts        # Agents entry point
│   │   └── health.ts       # Unified health service
│   ├── ai/
│   │   ├── providers/
│   │   │   ├── worker-ai.ts
│   │   │   ├── gemini.ts
│   │   │   └── openai.ts
│   │   ├── utils/          # sanitizer, streaming, json-schema
│   │   └── index.ts
│   ├── index.ts            # Worker Entry Point
│   └── types.ts            # Env Interface (extends worker-configuration.d.ts)
├── wrangler.jsonc
├── package.json
├── tsconfig.json
├── worker-configuration.d.ts
├── AGENTS.md
├── .aiexclude
├── .geminiignore
└── .dev.vars

```
