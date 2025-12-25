import { CodeHealthTest } from '../../health/types';
import { Env } from '../../types';
import { Logger } from '../../lib/logger';

export const health: CodeHealthTest[] = [
  {
    id: 'openai-connection',
    module: 'openai-proxy',
    name: 'OpenAI API Connectivity',
    description: 'Verifies we can reach the OpenAI API and authenticate.',
    filepath: 'backend/src/lib/ai-provider.ts',
    expected_result: "A 200 OK response from the /v1/models endpoint.",
    error_map: [
      {
        error_text_keywords: ["401", "Invalid Authentication"],
        error_explanation: "The OpenAI API Key provided is invalid or has expired.",
        ai_diagnostic_context: "This usually happens when the OPENAI_API_KEY secret is missing, incorrect, or has been rotated.",
        troubleshooting_tips: ["Run `npx wrangler secret put OPENAI_API_KEY` to set the secret.", "Verify the key in the Cloudflare dashboard."]
      },
      {
        error_text_keywords: ["ENOTFOUND", "EAI_AGAIN", "getaddrinfo"],
        error_explanation: "DNS lookup for api.openai.com failed. This indicates a network connectivity issue.",
        ai_diagnostic_context: "The worker is unable to resolve the OpenAI domain. This is rare and could point to a wider Cloudflare network issue.",
        troubleshooting_tips: ["Check Cloudflare status page.", "Verify DNS settings if using a custom resolver."]
      }
    ],
    fn: async (env: Env, logger: Logger) => {
      const start = Date.now();
      try {
        logger.log('INFO', 'Attempting to fetch OpenAI models...');
        const response = await fetch('https://api.openai.com/v1/models', {
          headers: {
            'Authorization': `Bearer ${env.OPENAI_API_KEY}`,
          },
        });

        logger.log('INFO', 'Received response from OpenAI API.', { status: response.status });

        if (!response.ok) {
          const errorText = await response.text();
          throw new Error(`OpenAI API returned status ${response.status}: ${errorText}`);
        }

        return { status: 'pass', latency_ms: Date.now() - start, logs: [] };
      } catch (e: any) {
        logger.log('ERROR', `OpenAI connectivity check failed: ${e.message}`, e);
        return { status: 'fail', latency_ms: Date.now() - start, error: e, logs: [] };
      }
    }
  }
];
