import { CodeHealthTest } from '../../health/types';
import { createPrisma } from '../../lib/prisma';
import { Env } from '../../types';
import { Logger } from '../../lib/logger';

export const health: CodeHealthTest[] = [
  {
    id: 'd1-connectivity',
    module: 'database',
    name: 'D1 Database Connectivity',
    description: 'Verifies that the worker can connect to the D1 database and perform a simple query.',
    filepath: 'backend/src/lib/prisma.ts',
    expected_result: "Successfully queries the _prisma_migrations table.",
    error_map: [
      {
        error_text_keywords: ["D1_ERROR"],
        error_explanation: "The worker failed to connect to the D1 database.",
        ai_diagnostic_context: "This could be due to incorrect bindings in wrangler.jsonc or a misconfigured database.",
        troubleshooting_tips: ["Check the 'd1_databases' binding in wrangler.jsonc.", "Ensure the database has been created and migrations have been applied."]
      }
    ],
    fn: async (env: Env, logger: Logger) => {
      const start = Date.now();
      try {
        logger.log('INFO', 'Attempting to connect to D1...');
        const prisma = createPrisma(env.DB);
        // A simple, low-cost query to check connectivity.
        const result = await prisma.$queryRaw`SELECT 1`;
        logger.log('INFO', 'D1 connection successful.', { result });

        if (!result) {
          throw new Error('D1 query returned no result.');
        }

        return { status: 'pass', latency_ms: Date.now() - start, logs: [] };
      } catch (e: any) {
        logger.log('ERROR', `D1 connectivity check failed: ${e.message}`, e);
        return { status: 'fail', latency_ms: Date.now() - start, error: e, logs: [] };
      }
    }
  }
];
