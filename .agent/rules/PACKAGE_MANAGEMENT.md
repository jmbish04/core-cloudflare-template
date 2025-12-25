---
trigger: always_on
---

# Package Manager Detection Protocol

Before running any install or script command, detect the active package manager by checking lockfiles in this order:

1.  **Bun** (`bun.lockb`) -> Use `bun install`, `bun run`, `bunx`
2.  **PNPM** (`pnpm-lock.yaml`) -> Use `pnpm install`, `pnpm run`, `pnpm dlx`
3.  **Yarn** (`yarn.lock`) -> Use `yarn install`, `yarn run`, `yarn dlx`
4.  **NPM** (`package-lock.json`) -> Use `npm install`, `npm run`, `npx`

**Constraint:** Do not mix package managers. If `bun.lockb` exists, do not run `npm install`.
