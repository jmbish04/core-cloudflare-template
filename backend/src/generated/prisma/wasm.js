
Object.defineProperty(exports, "__esModule", { value: true });

const {
  PrismaClientKnownRequestError,
  PrismaClientUnknownRequestError,
  PrismaClientRustPanicError,
  PrismaClientInitializationError,
  PrismaClientValidationError,
  NotFoundError,
  getPrismaClient,
  sqltag,
  empty,
  join,
  raw,
  skip,
  Decimal,
  Debug,
  objectEnumValues,
  makeStrictEnum,
  Extensions,
  warnOnce,
  defineDmmfProperty,
  Public,
  getRuntime
} = require('./runtime/wasm.js')


const Prisma = {}

exports.Prisma = Prisma
exports.$Enums = {}

/**
 * Prisma Client JS version: 5.22.0
 * Query Engine version: 605197351a3c8bdd595af2d2a9bc3025bca48ea2
 */
Prisma.prismaVersion = {
  client: "5.22.0",
  engine: "605197351a3c8bdd595af2d2a9bc3025bca48ea2"
}

Prisma.PrismaClientKnownRequestError = PrismaClientKnownRequestError;
Prisma.PrismaClientUnknownRequestError = PrismaClientUnknownRequestError
Prisma.PrismaClientRustPanicError = PrismaClientRustPanicError
Prisma.PrismaClientInitializationError = PrismaClientInitializationError
Prisma.PrismaClientValidationError = PrismaClientValidationError
Prisma.NotFoundError = NotFoundError
Prisma.Decimal = Decimal

/**
 * Re-export of sql-template-tag
 */
Prisma.sql = sqltag
Prisma.empty = empty
Prisma.join = join
Prisma.raw = raw
Prisma.validator = Public.validator

/**
* Extensions
*/
Prisma.getExtensionContext = Extensions.getExtensionContext
Prisma.defineExtension = Extensions.defineExtension

/**
 * Shorthand utilities for JSON filtering
 */
Prisma.DbNull = objectEnumValues.instances.DbNull
Prisma.JsonNull = objectEnumValues.instances.JsonNull
Prisma.AnyNull = objectEnumValues.instances.AnyNull

Prisma.NullTypes = {
  DbNull: objectEnumValues.classes.DbNull,
  JsonNull: objectEnumValues.classes.JsonNull,
  AnyNull: objectEnumValues.classes.AnyNull
}





/**
 * Enums
 */
exports.Prisma.TransactionIsolationLevel = makeStrictEnum({
  Serializable: 'Serializable'
});

exports.Prisma.UserScalarFieldEnum = {
  id: 'id',
  name: 'name',
  email: 'email',
  createdAt: 'createdAt'
};

exports.Prisma.ConfigScalarFieldEnum = {
  id: 'id',
  key: 'key',
  value: 'value',
  createdAt: 'createdAt',
  updatedAt: 'updatedAt'
};

exports.Prisma.HealthTestDefinitionScalarFieldEnum = {
  id: 'id',
  name: 'name',
  target_url: 'target_url',
  method: 'method',
  expected_status: 'expected_status',
  frequency_cron: 'frequency_cron',
  critical_level: 'critical_level',
  is_active: 'is_active',
  created_at: 'created_at',
  updated_at: 'updated_at'
};

exports.Prisma.HealthTestResultScalarFieldEnum = {
  id: 'id',
  test_def_id: 'test_def_id',
  timestamp: 'timestamp',
  status: 'status',
  latency_ms: 'latency_ms',
  error_message: 'error_message',
  ai_analysis: 'ai_analysis',
  logs: 'logs',
  run_id: 'run_id'
};

exports.Prisma.HealthIncidentScalarFieldEnum = {
  id: 'id',
  test_def_id: 'test_def_id',
  status: 'status',
  severity: 'severity',
  started_at: 'started_at',
  resolved_at: 'resolved_at',
  summary: 'summary'
};

exports.Prisma.HealthCheckRunScalarFieldEnum = {
  id: 'id',
  timestamp: 'timestamp',
  trigger_type: 'trigger_type',
  overall_status: 'overall_status',
  duration_ms: 'duration_ms',
  meta: 'meta'
};

exports.Prisma.ThreadScalarFieldEnum = {
  id: 'id',
  title: 'title',
  agentId: 'agentId',
  createdAt: 'createdAt',
  updatedAt: 'updatedAt'
};

exports.Prisma.MessageScalarFieldEnum = {
  id: 'id',
  threadId: 'threadId',
  role: 'role',
  content: 'content',
  metadata: 'metadata',
  createdAt: 'createdAt'
};

exports.Prisma.AgentLogScalarFieldEnum = {
  id: 'id',
  agentName: 'agentName',
  level: 'level',
  action: 'action',
  content: 'content',
  traceId: 'traceId',
  createdAt: 'createdAt'
};

exports.Prisma.MemoryScalarFieldEnum = {
  id: 'id',
  agentId: 'agentId',
  key: 'key',
  value: 'value',
  embedding: 'embedding',
  createdAt: 'createdAt',
  updatedAt: 'updatedAt'
};

exports.Prisma.TemplateProjectScalarFieldEnum = {
  id: 'id',
  name: 'name',
  repo_url: 'repo_url',
  repo_full_name: 'repo_full_name',
  root_dir: 'root_dir',
  frontend_type: 'frontend_type',
  css_tooling: 'css_tooling',
  build_tool: 'build_tool',
  ai_summary: 'ai_summary',
  ai_tags_json: 'ai_tags_json',
  updated_at: 'updated_at'
};

exports.Prisma.AnalyzerRunScalarFieldEnum = {
  id: 'id',
  project_id: 'project_id',
  status: 'status',
  model_name: 'model_name',
  started_at: 'started_at',
  completed_at: 'completed_at'
};

exports.Prisma.DetectionScalarFieldEnum = {
  id: 'id',
  run_id: 'run_id',
  type: 'type',
  name: 'name',
  confidence: 'confidence'
};

exports.Prisma.RepoInstructionScalarFieldEnum = {
  id: 'id',
  project_id: 'project_id',
  content: 'content',
  source_file: 'source_file',
  category: 'category',
  title: 'title',
  created_at: 'created_at'
};

exports.Prisma.SortOrder = {
  asc: 'asc',
  desc: 'desc'
};

exports.Prisma.NullsOrder = {
  first: 'first',
  last: 'last'
};


exports.Prisma.ModelName = {
  User: 'User',
  Config: 'Config',
  HealthTestDefinition: 'HealthTestDefinition',
  HealthTestResult: 'HealthTestResult',
  HealthIncident: 'HealthIncident',
  HealthCheckRun: 'HealthCheckRun',
  Thread: 'Thread',
  Message: 'Message',
  AgentLog: 'AgentLog',
  Memory: 'Memory',
  TemplateProject: 'TemplateProject',
  AnalyzerRun: 'AnalyzerRun',
  Detection: 'Detection',
  RepoInstruction: 'RepoInstruction'
};
/**
 * Create the Client
 */
const config = {
  "generator": {
    "name": "client",
    "provider": {
      "fromEnvVar": null,
      "value": "prisma-client-js"
    },
    "output": {
      "value": "/Volumes/Projects/workers/core-cloudflare-template/backend/src/generated/prisma",
      "fromEnvVar": null
    },
    "config": {
      "engineType": "library"
    },
    "binaryTargets": [
      {
        "fromEnvVar": null,
        "value": "darwin-arm64",
        "native": true
      }
    ],
    "previewFeatures": [
      "driverAdapters"
    ],
    "sourceFilePath": "/Volumes/Projects/workers/core-cloudflare-template/backend/prisma/schema.prisma",
    "isCustomOutput": true
  },
  "relativeEnvPaths": {
    "rootEnvPath": null,
    "schemaEnvPath": "../../../.env"
  },
  "relativePath": "../../../prisma",
  "clientVersion": "5.22.0",
  "engineVersion": "605197351a3c8bdd595af2d2a9bc3025bca48ea2",
  "datasourceNames": [
    "db"
  ],
  "activeProvider": "sqlite",
  "postinstall": false,
  "inlineDatasources": {
    "db": {
      "url": {
        "fromEnvVar": "DATABASE_URL",
        "value": null
      }
    }
  },
  "inlineSchema": "datasource db {\n  provider = \"sqlite\"\n  url      = env(\"DATABASE_URL\")\n}\n\ngenerator client {\n  provider        = \"prisma-client-js\"\n  previewFeatures = [\"driverAdapters\"]\n  output          = \"../src/generated/prisma\"\n}\n\nmodel User {\n  id        String   @id @default(cuid())\n  name      String\n  email     String   @unique\n  createdAt DateTime @default(now())\n}\n\nmodel Config {\n  id        String   @id @default(cuid())\n  key       String   @unique\n  value     String\n  createdAt DateTime @default(now())\n  updatedAt DateTime @updatedAt\n}\n\n// Phase 2: Dynamic Health Engine\n\nmodel HealthTestDefinition {\n  id              String   @id @default(uuid())\n  name            String\n  target_url      String? // Optional target for HTTP checks\n  method          String   @default(\"GET\")\n  expected_status Int      @default(200)\n  frequency_cron  String? // e.g. \"*/5 * * * *\"\n  critical_level  String   @default(\"high\") // \"low\", \"medium\", \"high\", \"critical\"\n  is_active       Boolean  @default(true)\n  created_at      DateTime @default(now())\n  updated_at      DateTime @updatedAt\n\n  results HealthTestResult[]\n\n  @@map(\"health_test_definitions\")\n}\n\nmodel HealthTestResult {\n  id            String                @id @default(uuid())\n  test_def_id   String?\n  test_def      HealthTestDefinition? @relation(fields: [test_def_id], references: [id])\n  timestamp     DateTime              @default(now())\n  status        String // \"pass\", \"fail\", \"warn\"\n  latency_ms    Int\n  error_message String?\n  ai_analysis   String? // JSON: { summary: string, fix_prompt: string }\n  logs          String? // JSON string of logs\n\n  // Backwards compatibility / Ad-hoc runs\n  run_id String?\n  run    HealthCheckRun? @relation(fields: [run_id], references: [id])\n\n  @@index([test_def_id])\n  @@index([timestamp])\n  @@map(\"health_test_results\")\n}\n\nmodel HealthIncident {\n  id          String    @id @default(uuid())\n  test_def_id String\n  status      String // \"open\", \"investigating\", \"resolved\"\n  severity    String\n  started_at  DateTime  @default(now())\n  resolved_at DateTime?\n  summary     String?\n\n  @@map(\"health_incidents\")\n}\n\n// Legacy / Aggregate Run tracking\nmodel HealthCheckRun {\n  id             String             @id\n  timestamp      DateTime\n  trigger_type   String // 'cron' | 'manual'\n  overall_status String // 'healthy' | 'unhealthy' | 'degraded'\n  duration_ms    Int\n  meta           String? // JSON string\n  results        HealthTestResult[]\n}\n\n// Phase 1: Long-term Memory & Agent State\n\nmodel Thread {\n  id        String    @id @default(uuid())\n  title     String?\n  agentId   String    @map(\"agent_id\")\n  createdAt DateTime  @default(now()) @map(\"created_at\")\n  updatedAt DateTime  @updatedAt @map(\"updated_at\")\n  messages  Message[]\n\n  @@index([agentId])\n  @@map(\"threads\")\n}\n\nmodel Message {\n  id        String   @id @default(uuid())\n  threadId  String   @map(\"thread_id\")\n  thread    Thread   @relation(fields: [threadId], references: [id], onDelete: Cascade)\n  role      String // 'user' | 'assistant' | 'system'\n  content   String\n  metadata  String? // JSON\n  createdAt DateTime @default(now()) @map(\"created_at\")\n\n  @@index([threadId])\n  @@map(\"messages\")\n}\n\nmodel AgentLog {\n  id        String   @id @default(uuid())\n  agentName String   @map(\"agent_name\")\n  level     String // 'INFO' | 'ERROR' | 'WARN' | 'DEBUG'\n  action    String // 'THOUGHT' | 'TOOL' | 'RESULT'\n  content   String\n  traceId   String?  @map(\"trace_id\")\n  createdAt DateTime @default(now()) @map(\"created_at\")\n\n  @@index([agentName])\n  @@index([traceId])\n  @@map(\"agent_logs\")\n}\n\nmodel Memory {\n  id        String   @id @default(uuid())\n  agentId   String   @map(\"agent_id\")\n  key       String\n  value     String // JSON\n  embedding String? // Vector string if strictly KV, but typically D1 doesn't support vector types natively without extensions. \n  // prompt says \"embedding (if using vector storage here, otherwise strictly kv)\". \n  // We will store as string for now or omit if we rely on Vectorize separately. \n  // Given \"otherwise strictly kv\", and we have Vectorize for RAG, this might be a KV store for simple memories.\n  // Let's keep it as string (JSON) or Bytes? String is safer for broad compatibility.\n  createdAt DateTime @default(now()) @map(\"created_at\")\n  updatedAt DateTime @updatedAt @map(\"updated_at\")\n\n  @@unique([agentId, key])\n  @@map(\"memories\")\n}\n\nmodel TemplateProject {\n  id             String   @id @default(uuid())\n  name           String\n  repo_url       String\n  repo_full_name String?\n  root_dir       String?\n  frontend_type  String?\n  css_tooling    String?\n  build_tool     String?\n  ai_summary     String?\n  ai_tags_json   String?\n  updated_at     DateTime @updatedAt\n\n  @@map(\"template_projects\")\n}\n\nmodel AnalyzerRun {\n  id           String    @id @default(uuid())\n  project_id   String\n  status       String\n  model_name   String?\n  started_at   DateTime\n  completed_at DateTime?\n\n  @@map(\"analyzer_runs\")\n}\n\nmodel Detection {\n  id         String @id @default(uuid())\n  run_id     String\n  type       String\n  name       String\n  confidence Float\n\n  @@map(\"detections\")\n}\n\nmodel RepoInstruction {\n  id          String   @id @default(uuid())\n  project_id  String\n  content     String\n  source_file String\n  category    String\n  title       String\n  created_at  DateTime @default(now())\n\n  @@map(\"repo_instructions\")\n}\n",
  "inlineSchemaHash": "1e5cfab0697aed0ba64ed9f04dcd3054ec8c45b05612b8d876a4c99d76cce752",
  "copyEngine": true
}
config.dirname = '/'

config.runtimeDataModel = JSON.parse("{\"models\":{\"User\":{\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"name\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"email\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"createdAt\",\"kind\":\"scalar\",\"type\":\"DateTime\"}],\"dbName\":null},\"Config\":{\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"key\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"value\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"createdAt\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"updatedAt\",\"kind\":\"scalar\",\"type\":\"DateTime\"}],\"dbName\":null},\"HealthTestDefinition\":{\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"name\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"target_url\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"method\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"expected_status\",\"kind\":\"scalar\",\"type\":\"Int\"},{\"name\":\"frequency_cron\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"critical_level\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"is_active\",\"kind\":\"scalar\",\"type\":\"Boolean\"},{\"name\":\"created_at\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"updated_at\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"results\",\"kind\":\"object\",\"type\":\"HealthTestResult\",\"relationName\":\"HealthTestDefinitionToHealthTestResult\"}],\"dbName\":\"health_test_definitions\"},\"HealthTestResult\":{\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"test_def_id\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"test_def\",\"kind\":\"object\",\"type\":\"HealthTestDefinition\",\"relationName\":\"HealthTestDefinitionToHealthTestResult\"},{\"name\":\"timestamp\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"status\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"latency_ms\",\"kind\":\"scalar\",\"type\":\"Int\"},{\"name\":\"error_message\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"ai_analysis\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"logs\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"run_id\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"run\",\"kind\":\"object\",\"type\":\"HealthCheckRun\",\"relationName\":\"HealthCheckRunToHealthTestResult\"}],\"dbName\":\"health_test_results\"},\"HealthIncident\":{\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"test_def_id\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"status\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"severity\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"started_at\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"resolved_at\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"summary\",\"kind\":\"scalar\",\"type\":\"String\"}],\"dbName\":\"health_incidents\"},\"HealthCheckRun\":{\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"timestamp\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"trigger_type\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"overall_status\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"duration_ms\",\"kind\":\"scalar\",\"type\":\"Int\"},{\"name\":\"meta\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"results\",\"kind\":\"object\",\"type\":\"HealthTestResult\",\"relationName\":\"HealthCheckRunToHealthTestResult\"}],\"dbName\":null},\"Thread\":{\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"title\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"agentId\",\"kind\":\"scalar\",\"type\":\"String\",\"dbName\":\"agent_id\"},{\"name\":\"createdAt\",\"kind\":\"scalar\",\"type\":\"DateTime\",\"dbName\":\"created_at\"},{\"name\":\"updatedAt\",\"kind\":\"scalar\",\"type\":\"DateTime\",\"dbName\":\"updated_at\"},{\"name\":\"messages\",\"kind\":\"object\",\"type\":\"Message\",\"relationName\":\"MessageToThread\"}],\"dbName\":\"threads\"},\"Message\":{\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"threadId\",\"kind\":\"scalar\",\"type\":\"String\",\"dbName\":\"thread_id\"},{\"name\":\"thread\",\"kind\":\"object\",\"type\":\"Thread\",\"relationName\":\"MessageToThread\"},{\"name\":\"role\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"content\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"metadata\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"createdAt\",\"kind\":\"scalar\",\"type\":\"DateTime\",\"dbName\":\"created_at\"}],\"dbName\":\"messages\"},\"AgentLog\":{\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"agentName\",\"kind\":\"scalar\",\"type\":\"String\",\"dbName\":\"agent_name\"},{\"name\":\"level\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"action\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"content\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"traceId\",\"kind\":\"scalar\",\"type\":\"String\",\"dbName\":\"trace_id\"},{\"name\":\"createdAt\",\"kind\":\"scalar\",\"type\":\"DateTime\",\"dbName\":\"created_at\"}],\"dbName\":\"agent_logs\"},\"Memory\":{\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"agentId\",\"kind\":\"scalar\",\"type\":\"String\",\"dbName\":\"agent_id\"},{\"name\":\"key\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"value\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"embedding\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"createdAt\",\"kind\":\"scalar\",\"type\":\"DateTime\",\"dbName\":\"created_at\"},{\"name\":\"updatedAt\",\"kind\":\"scalar\",\"type\":\"DateTime\",\"dbName\":\"updated_at\"}],\"dbName\":\"memories\"},\"TemplateProject\":{\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"name\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"repo_url\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"repo_full_name\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"root_dir\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"frontend_type\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"css_tooling\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"build_tool\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"ai_summary\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"ai_tags_json\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"updated_at\",\"kind\":\"scalar\",\"type\":\"DateTime\"}],\"dbName\":\"template_projects\"},\"AnalyzerRun\":{\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"project_id\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"status\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"model_name\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"started_at\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"completed_at\",\"kind\":\"scalar\",\"type\":\"DateTime\"}],\"dbName\":\"analyzer_runs\"},\"Detection\":{\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"run_id\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"type\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"name\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"confidence\",\"kind\":\"scalar\",\"type\":\"Float\"}],\"dbName\":\"detections\"},\"RepoInstruction\":{\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"project_id\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"content\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"source_file\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"category\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"title\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"created_at\",\"kind\":\"scalar\",\"type\":\"DateTime\"}],\"dbName\":\"repo_instructions\"}},\"enums\":{},\"types\":{}}")
defineDmmfProperty(exports.Prisma, config.runtimeDataModel)
config.engineWasm = {
  getRuntime: () => require('./query_engine_bg.js'),
  getQueryEngineWasmModule: async () => {
    const loader = (await import('#wasm-engine-loader')).default
    const engine = (await loader).default
    return engine 
  }
}

config.injectableEdgeEnv = () => ({
  parsed: {
    DATABASE_URL: typeof globalThis !== 'undefined' && globalThis['DATABASE_URL'] || typeof process !== 'undefined' && process.env && process.env.DATABASE_URL || undefined
  }
})

if (typeof globalThis !== 'undefined' && globalThis['DEBUG'] || typeof process !== 'undefined' && process.env && process.env.DEBUG || undefined) {
  Debug.enable(typeof globalThis !== 'undefined' && globalThis['DEBUG'] || typeof process !== 'undefined' && process.env && process.env.DEBUG || undefined)
}

const PrismaClient = getPrismaClient(config)
exports.PrismaClient = PrismaClient
Object.assign(exports, Prisma)

