import { Env } from '../types';
import { PrismaClient, HealthTestDefinition } from '../generated/prisma';
import { Logger } from '../lib/logger';
import { STATIC_REGISTRY } from './registry';
import { HealthTestResult, AIAnalysisResult } from './types';

export class HealthService {
  constructor(private env: Env, private prisma: PrismaClient) { }

  async runAll(trigger: 'cron' | 'manual', ws?: any) {
    const runId = crypto.randomUUID();
    const startTime = Date.now();

    // 1. Fetch Dynamic Tests using prisma
    let dynamicTests: HealthTestDefinition[] = [];
    try {
      dynamicTests = await this.prisma.healthTestDefinition.findMany({
        where: { is_active: true }
      });
    } catch (e) {
      console.error("Failed to load dynamic tests", e);
    }

    const totalTests = STATIC_REGISTRY.length + dynamicTests.length;
    ws?.send(JSON.stringify({ type: 'START', runId, count: totalTests }));

    const results: any[] = [];
    let overallStatus: 'healthy' | 'unhealthy' | 'degraded' = 'healthy';

    // 2. Run Static Tests
    for (const test of STATIC_REGISTRY) {
      ws?.send(JSON.stringify({ type: 'TEST_START', testId: test.id, name: test.name }));
      const result = await this.executeCodeTest(test);
      await this.processResult(runId, test.id, test.module, result, results, ws);
      if (result.status === 'fail') overallStatus = 'unhealthy';
    }

    // 3. Run Dynamic Tests
    for (const test of dynamicTests) {
      ws?.send(JSON.stringify({ type: 'TEST_START', testId: test.id, name: test.name }));
      const result = await this.executeDynamicTest(test);
      await this.processResult(runId, test.id, 'dynamic-http', result, results, ws);
      if (result.status === 'fail') overallStatus = 'unhealthy';
    }

    // 4. Persist Aggregate
    const durationMs = Date.now() - startTime;
    await this.prisma.healthCheckRun.create({
      data: {
        id: runId,
        timestamp: new Date(),
        trigger_type: trigger,
        overall_status: overallStatus,
        duration_ms: durationMs,
        results: {
          create: results.map(r => ({
            module: r.module,
            check_id: r.check_id,
            status: r.status,
            latency_ms: r.latency_ms,
            error_message: r.error_message,
            ai_analysis: r.ai_analysis, // Now strictly matching schema
            logs: r.logs,
            // Link to definition if it was dynamic
            test_def_id: dynamicTests.find(d => d.id === r.check_id) ? r.check_id : undefined
          }))
        }
      }
    });

    ws?.send(JSON.stringify({ type: 'COMPLETE', runId, overallStatus }));
    return { runId, overallStatus, results };
  }

  private async executeCodeTest(test: any): Promise<HealthTestResult> {
    const logger = new Logger();
    const start = Date.now();
    try {
      return await test.fn(this.env, logger);
    } catch (e) {
      return { status: 'fail', latency_ms: Date.now() - start, error: e, logs: logger.flush() };
    }
  }

  private async executeDynamicTest(test: any): Promise<HealthTestResult> {
    const start = Date.now();
    const logs: string[] = [];
    try {
      if (!test.target_url) throw new Error("No Target URL defined");

      const res = await fetch(test.target_url, { method: test.method });
      logs.push(`Fetch ${test.method} ${test.target_url} -> ${res.status}`);

      if (res.status === test.expected_status) {
        return { status: 'pass', latency_ms: Date.now() - start, logs };
      } else {
        return { status: 'fail', latency_ms: Date.now() - start, error: `Expected ${test.expected_status}, got ${res.status}`, logs };
      }
    } catch (e) {
      return { status: 'fail', latency_ms: Date.now() - start, error: e, logs };
    }
  }

  private async processResult(runId: string, testId: string, module: string, result: HealthTestResult, results: any[], ws?: any) {
    let aiAnalysis: AIAnalysisResult | null = null;

    if (result.status === 'fail') {
      aiAnalysis = await this.analyzeFailureWithAI(testId, result, module);
    }

    const record = {
      run_id: runId, // Needed for internal array, removed before prisma create
      check_id: testId,
      module: module,
      status: result.status,
      latency_ms: result.latency_ms,
      error_message: result.error ? String(result.error) : null,
      ai_analysis: aiAnalysis ? JSON.stringify(aiAnalysis) : null,
      logs: JSON.stringify(result.logs)
    };

    results.push(record);
    ws?.send(JSON.stringify({ type: 'TEST_RESULT', testId, result: record }));
  }

  private async analyzeFailureWithAI(testId: string, result: HealthTestResult, module: string): Promise<AIAnalysisResult | null> {
    try {
      // Check if AI is available
      if (!this.env.AI) return null;

      const prompt = `
          You are a Site Reliability Engineer. A health check failed.
          Test ID: ${testId}
          Module: ${module}
          Error: ${result.error}
          Logs: ${JSON.stringify(result.logs)}
          
          1. Summarize the root cause.
          2. Provide a specific remediation step or git grep command to find the issue.
          
          Return valid JSON only: { "summary": "...", "fix_prompt": "..." }
          `;

      const response = await this.env.AI.run('@cf/meta/llama-3-8b-instruct', {
        messages: [{ role: 'system', content: 'You are a helpful SRE assistant. JSON only.' }, { role: 'user', content: prompt }],
        response_format: { type: 'json_object' }
      });

      // Helper to safely parse potentially unstructured AI output if schema enforcement isn't perfect
      if (typeof response === 'object' && response !== null && 'summary' in (response as any)) {
        return response as unknown as AIAnalysisResult;
      }
      // Fallback parsing if wrapped in object
      return JSON.parse((response as any).response || '{}');
    } catch (e) {
      console.error("AI Analysis failed", e);
      return { summary: "AI Analysis Failed", fix_prompt: "Check AI bindings." };
    }
  }
}
