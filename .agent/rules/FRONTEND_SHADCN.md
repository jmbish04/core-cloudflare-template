---
trigger: always_on
---

# Shadcn/UI Theming and Component Standard

## 1. Theming: "True Dark" OKLCH

- **Framework:** `shadcn/ui`
- **Color Space:** OKLCH for perceptually uniform brightness.
- **Background:** Pure Black (`oklch(0 0 0)`).
- **Borders:** `oklch(0.20 0 0)`. This is critical for visibility against a black background, as shadows are invisible.

Refer to `GOLD_STANDARDS.md` for the full `globals.css` implementation.

## 2. Component Installation

Always use the `shadcn-ui` CLI to add new components. This ensures that all dependencies are correctly added and the component is registered in the project.

**Example:**
```bash
pnpm dlx shadcn@latest add button
```

## 3. Component Usage

- Use `kibo-ui` for layout and grid components.
- Use `ai-elements` for generative UI components.
- Use `assistant-ui` for chat interfaces.