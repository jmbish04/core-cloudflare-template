# D1 Database Workflow

This project uses the **"Tracking Database" Pattern** to bridge Prisma's schema management with Cloudflare D1's migration system.

## Workflow Commands

| Command | Description | When to use |
| :--- | :--- | :--- |
| `pnpm run db:create` | Generates a new SQL migration based on schema changes. | After editing `schema.prisma`. |
| `pnpm run db:apply:local` | Applies migrations to the local D1 instance. | To test changes locally. |
| `pnpm run db:apply:remote` | Applies migrations to the production D1 database. | To deploy changes to production. |
| `pnpm run db:client` | Regenerates the Prisma Client. | If you manually change types or just need to refresh. |
| `pnpm run db:studio` | Opens Prisma Studio. | To view/edit data. |

## How it Works

1.  **Schema Source of Truth:** You edit `backend/prisma/schema.prisma`.
2.  **Tracking DB:** The script maintains a minimal local SQLite database (`backend/prisma/dev.db`) that represents the *current* state of your schema.
3.  **Diffing:** When you run `db:create`, it compares your `schema.prisma` against `dev.db`.
4.  **Migration Generation:** Any differences are saved as standard SQL files in `backend/migrations/`.
5.  **Sync:** The script effectively "applies" these changes to `dev.db` so it's ready for the next time.

## Deployment

The `deploy` script is configured to automatically:
1.  Generate the client (`db:client`)
2.  Apply migrations to remote (`db:apply:remote`)
3.  Build the project
4.  Deploy the Worker

```bash
pnpm run deploy
```
