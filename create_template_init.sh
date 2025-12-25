#!/bin/bash

# ==============================================================================
# COLBY MONOREPO INITIALIZER (Corrected)
# ==============================================================================
# Structure:
#   / (Root) -> Agent Rules, Workspace Config
#   /backend -> Cloudflare Worker, Prisma, D1
#   /frontend -> Vite, React, Shadcn, Assistant-UI
# ==============================================================================

echo "🚀 Initializing Colby Monorepo Structure..."

# 1. Root & Agent Configuration
# ==============================================================================
echo "📂 Creating Root & Agent Config..."

# Create Root Agent Directories
mkdir -p .agent/rules
mkdir -p .agent/workflows

# Root Files
touch pnpm-workspace.yaml

# pnpm-workspace.yaml
cat << 'EOF' > pnpm-workspace.yaml
packages:
  - "backend"
  - "frontend"
EOF

# Root package.json
cat << 'EOF' > package.json
{
  "name": "colby-monorepo",
  "private": true,
  "scripts": {
    "dev": "pnpm --filter \"*\" dev",
    "build": "pnpm --filter \"*\" build",
    "deploy": "pnpm --filter backend deploy"
  },
  "devDependencies": {
    "concurrently": "^8.0.0"
  }
}
EOF

# AGENTS.md (Master Instructions)
cat << 'EOF' > AGENTS.md
# Agent Instructions for Colby Ecosystem

## System Context
You are an expert full-stack agent building the "Colby" ecosystem. This is a Monorepo with a Cloudflare Worker backend and a Vite+React frontend.

## Core Mandates
1.  **Monorepo Structure:**
    - `backend/`: Cloudflare Worker, Prisma, D1, Hono.
    - `frontend/`: Vite, React, Shadcn/UI, Assistant-UI.
2.  **Strict Prisma Policy (Backend):**
    - Edit `backend/prisma/schema.prisma` only.
    - NEVER edit `backend/prisma/migrations/`.
    - NO raw SQL.
3.  **True Dark UI (Frontend):**
    - Background: `#000000`. Borders: `oklch(0.20 0 0)`.
4.  **Package Manager:** Use `pnpm` for all commands.

## Tech Stack
- **Backend:** Cloudflare Workers, Hono, D1, Prisma, Workers AI.
- **Frontend:** React 19, Tailwind, Shadcn, Assistant-UI.
- **Ops:** Cloudflare Dash CI/CD (No GitHub Actions).
EOF

# .aiexclude (Root)
cat << 'EOF' > .aiexclude
node_modules/
dist/
build/
.wrangler/
.dev.vars
.env
coverage/
pnpm-lock.yaml
*.sqlite
*.db
EOF

# .geminiignore (Root)
cat << 'EOF' > .geminiignore
.git/
.agent/rules/.gemini-cache/
**/*.map
**/*.png
**/*.mp4
EOF

# Rules: BACKEND_STRUCTURE.md
cat << 'EOF' > .agent/rules/BACKEND_STRUCTURE.md
# Backend File Structure
/backend
├── prisma/
│   ├── migrations/         # READ-ONLY
│   └── schema.prisma
├── src/
│   ├── agents/             # Agentic Logic
│   ├── routes/             # Hono Routes
│   ├── lib/                # Shared Utilities
│   └── index.ts            # Entry Point
├── wrangler.jsonc
└── package.json
EOF

# Rules: BACKEND_DATABASE.md (Strict Prisma)
cat << 'EOF' > .agent/rules/BACKEND_DATABASE.md
# Prisma Strict Governance
- **Schema:** `backend/prisma/schema.prisma`
- **Migrations:** READ-ONLY. Generated via `pnpm prisma:generate`.
- **Scripts:** Use `pnpm deploy` in backend which runs the Dash-optimized chain.
EOF

# 2. Backend Setup (Cloudflare Worker)
# ==============================================================================
echo "⚙️  Scaffolding Backend (Cloudflare Worker)..."

mkdir -p backend/src/agents/base
mkdir -p backend/src/agents/tools
mkdir -p backend/src/routes
mkdir -p backend/src/lib
mkdir -p backend/prisma/migrations

# Backend package.json (Dash CI/CD Optimized)
cat << 'EOF' > backend/package.json
{
  "name": "$(basename "$PWD")",
  "version": "0.0.1",
  "private": true,
  "scripts": {
    "dev": "wrangler dev",
    "build": "tsc",
    "prisma:generate": "prisma generate",
    "migrate:local": "wrangler d1 migrations apply DB --local",
    "migrate:remote": "wrangler d1 migrations apply DB --remote",
    "deploy": "pnpm run prisma:generate && pnpm run migrate:remote && pnpm run build && pnpm exec wrangler deploy",
    "cf-typegen": "wrangler types"
  },
  "dependencies": {
    "hono": "^4.0.0",
    "@prisma/client": "^5.0.0",
    "@prisma/adapter-d1": "^5.0.0"
  },
  "devDependencies": {
    "@cloudflare/workers-types": "^4.20240923.0",
    "prisma": "^5.0.0",
    "typescript": "^5.0.0",
    "wrangler": "^3.0.0"
  }
}
EOF

# Backend wrangler.jsonc
cat << 'EOF' > backend/wrangler.jsonc
{
  "$schema": "../node_modules/wrangler/config-schema.json",
  "name": "$(basename "$PWD")",
  "main": "src/index.ts",
  "compatibility_date": "2024-09-23",
  "compatibility_flags": ["nodejs_compat"],
  "observability":{
    "enabled": true
  }
  "d1_databases": [
    {
      "binding": "DB",
      "database_name": "$(basename "$PWD")",
      "database_id": "REPLACE_WITH_ID"
    }
  ],
  "ai": {
    "binding": "AI",
    "remote": true
  }
}
EOF

# Backend tsconfig.json
cat << 'EOF' > backend/tsconfig.json
{
  "compilerOptions": {
    "target": "esnext",
    "module": "esnext",
    "moduleResolution": "bundler",
    "types": ["@cloudflare/workers-types", "node"],
    "strict": true,
    "skipLibCheck": true,
    "noEmit": true
  },
  "include": ["src/**/*.ts", "worker-configuration.d.ts"]
}
EOF

# Backend Prisma Schema Stub
cat << 'EOF' > backend/prisma/schema.prisma
generator client {
  provider        = "prisma-client-js"
  previewFeatures = ["driverAdapters"]
}

datasource db {
  provider = "d1"
}

model Config {
  key   String @id
  value String
}
EOF

# Backend Entry Point (Hono)
cat << 'EOF' > backend/src/index.ts
import { Hono } from 'hono';
import { cors } from 'hono/cors';

type Bindings = {
  DB: D1Database;
  AI: Ai;
};

const app = new Hono<{ Bindings: Bindings }>();

app.use('/*', cors());

app.get('/', (c) => c.json({ status: 'active', service: 'colby-backend' }));

export default app;
EOF

# 3. Frontend Setup (Vite + React)
# ==============================================================================
echo "🎨 Scaffolding Frontend (Vite + React)..."

mkdir -p frontend/src/app/api
mkdir -p frontend/src/app/pages
mkdir -p frontend/src/app/components/ui
mkdir -p frontend/src/app/components/layout
mkdir -p frontend/src/styles

# Frontend package.json
cat << 'EOF' > frontend/package.json
{
  "name": "colby-frontend",
  "version": "0.0.1",
  "private": true,
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "lint": "eslint .",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "class-variance-authority": "^0.7.0",
    "clsx": "^2.0.0",
    "tailwind-merge": "^2.0.0",
    "lucide-react": "^0.300.0"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^4.2.0",
    "autoprefixer": "^10.4.16",
    "postcss": "^8.4.31",
    "tailwindcss": "^3.4.0",
    "typescript": "^5.2.0",
    "vite": "^5.0.0"
  }
}
EOF

# Frontend vite.config.ts (Optimization Rule)
cat << 'EOF' > frontend/vite.config.ts
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: (id) => {
          if (id.includes('node_modules/react')) return 'vendor-react';
          if (id.includes('node_modules/lucide')) return 'vendor-ui';
        }
      }
    }
  }
});
EOF

# Frontend tailwind.config.ts ("True Dark" Defaults)
cat << 'EOF' > frontend/tailwind.config.ts
import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        border: "hsl(var(--border))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
      }
    }
  },
  plugins: [],
};
export default config;
EOF

# Frontend CSS (Pure Black Variables)
cat << 'EOF' > frontend/src/styles/globals.css
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  :root {
    --background: 0 0% 100%;
    --foreground: 0 0% 3.9%;
    --border: 0 0% 89.8%;
  }
  .dark {
    --background: 0 0% 0%; /* Pure Black */
    --foreground: 0 0% 98%;
    --border: 0 0% 20%; /* High contrast border */
  }
}
EOF

# Frontend Index HTML
cat << 'EOF' > frontend/index.html
<!doctype html>
<html lang="en" class="dark">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Colby AI</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
EOF

# Frontend Entry
cat << 'EOF' > frontend/src/main.tsx
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './app/router'
import '@/styles/globals.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <div className="min-h-screen bg-background text-foreground">
      <h1>Colby Frontend Initialized</h1>
    </div>
  </React.StrictMode>,
)
EOF

# Frontend Router Stub
cat << 'EOF' > frontend/src/app/router.tsx
export default function App() {
  return (
    <main className="p-10">
      <h2 className="text-2xl font-bold border-b border-border pb-4">Dashboard</h2>
      <p className="mt-4 text-muted-foreground">System active.</p>
    </main>
  )
}
EOF

# 4. Final Cleanup
# ==============================================================================

# Create .gitignore in root
cat << 'EOF' > .gitignore
node_modules/
dist/
build/
.wrangler/
.dev.vars
.env
coverage/
pnpm-lock.yaml
EOF

echo "✅ Colby Monorepo Initialized!"
echo "👉 Structure created:"
echo "   /backend  (Worker, Prisma, Hono)"
echo "   /frontend (Vite, React, Shadcn)"
echo "   /.agent   (Antigravity Rules)"
echo ""
echo "🚀 Next Steps:"
echo "   1. Run: pnpm install"
echo "   2. cd backend && pnpm cf-typegen"
echo "   3. Update database_id in backend/wrangler.jsonc"