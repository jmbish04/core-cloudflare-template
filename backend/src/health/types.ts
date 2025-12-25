import { Env } from '../types';
import { Logger } from '../lib/logger';
import { HealthTestDefinition as PrismaTestDefinition } from '../generated/prisma';

export type HealthStatus = 'pass' | 'fail' | 'warn';
export type HealthCriticallity = 'low' | 'medium' | 'high' | 'critical';

export interface CodeHealthTest {
  id: string;
  name: string;
  module: string; // e.g., 'core', 'ai', 'database'
  fn: (env: Env, logger: Logger) => Promise<HealthTestResult>;
  description?: string;
  filepath?: string;
  expected_result?: string;
  error_map?: any[];
}

export interface HealthTestResult {
  status: HealthStatus;
  latency_ms: number;
  error?: any;
  logs: string[];
}

export interface AIAnalysisResult {
  summary: string;
  fix_prompt: string;
}

export type AnyHealthTest =
  | { type: 'CODE'; data: CodeHealthTest }
  | { type: 'DB'; data: PrismaTestDefinition };
