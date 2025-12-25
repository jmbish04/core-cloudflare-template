# Colby Starter Template

This is a production-ready monorepo template for building serious AI applications with Cloudflare Workers and React.

## Setup

1.  Install dependencies: `pnpm install`
2.  Set up environment variables by copying `.env.example` to `.env` in the `backend` package.
3.  Start the development servers: `pnpm dev`

## Environment Variables

The backend requires the following environment variables:

-   `DATABASE_URL`: Connection string for your D1 database.
-   `OPENAI_API_KEY`: Your OpenAI API key.

## Architecture

This template uses a pnpm workspace for monorepo management.

-   `frontend`: A Vite + React application with Tailwind CSS and shadcn/ui.
-   `backend`: A Cloudflare Worker with Hono and Prisma.
