/**
 * @file Cloudflare D1 Multi-Schema Migration Manager (Prisma v7)
 * @description
 * AUTOMATION-OPTIMIZED SCRIPT.
 * This script automates database migrations for Cloudflare D1 when using Prisma v7+
 * in a multi-database environment. It dynamically synchronizes configuration files
 * and manages local tracking databases to ensure schema drift is detected and applied correctly.
 *
 * @capabilities
 * - Multi-Database Support: Iterates through all `d1_databases` defined in `wrangler.jsonc`.
 * - Dynamic Configuration: Automatically updates `migrations_dir` in `wrangler.jsonc` and `migrations.path` in `prisma.config.ts` for the active DB context.
 * - Local Drift Tracking: Maintains a local SQLite `dev.db` for each D1 database to track schema state (shadow database).
 * - Schema Diffing: Uses `prisma migrate diff` to generate SQL migration files based on schema changes.
 * - Migration Logging: Generates timestamped SQL migration files with metadata headers.
 * - Client Generation: Automatically runs `prisma generate` after migration creation.
 *
 * @configuration
 * - Root Path: `BACKEND_ROOT` (parent directory of this script).
 * - Wrangler Config: `wrangler.jsonc` in `BACKEND_ROOT`.
 * - Prisma Config: `prisma.config.ts` in `BACKEND_ROOT`.
 * - Schema Location Strategy:
 * 1. `prisma/<db_name>/schema.prisma` (Priority)
 * 2. `prisma/schema.prisma` (Fallback)
 * - Migration Output Strategy:
 * 1. `prisma/<db_name>/migrations`
 * 2. `prisma/migrations`
 *
 * @dependencies
 * - `prisma` (v7+)
 * - `wrangler`
 * - `colorette` (logging)
 * - `dotenv`
 *
 * @usage
 * Run via tsx or node:
 * `npx tsx scripts/create-migration.ts`
 *
 * @notes
 * - The script overrides `DATABASE_URL` in `process.env` during execution to point to the local `dev.db`.
 * - Ensure `prisma.config.ts` uses `env('DATABASE_URL')` for this override to work.
 * - Safe for CI/CD pipelines; checks for existence before creating files/directories.
 */
import 'dotenv/config';
import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { bold, green, red, yellow, cyan, gray } from 'colorette';

/**
 * @file Cloudflare D1 Multi-Schema Migration Manager (Prisma v7)
 * @description Automates D1 migrations. Strictly enforces migration paths at 'prisma/migrations/{dbName}'.
 */

// --- Configuration ---
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const BACKEND_ROOT = path.resolve(__dirname, '..');
const WRANGLER_JSONC = path.join(BACKEND_ROOT, 'wrangler.jsonc');
const CONFIG_PATH = path.join(BACKEND_ROOT, 'prisma.config.ts');
const GENERATOR_SCRIPT_PATH = 'scripts/create-migration.ts';

// --- Helpers ---
function run(command: string, cwd: string = BACKEND_ROOT, env?: NodeJS.ProcessEnv): string {
    try {
        return execSync(command, {
            cwd,
            env: env || process.env,
            encoding: 'utf-8',
            stdio: 'pipe'
        }).toString().trim();
    } catch (e: any) {
        throw new Error(e.stderr || e.stdout || e.message);
    }
}

function extractTables(sql: string): string[] {
    const tableRegex = /\b(?:CREATE|ALTER|DROP)\s+TABLE\s+(?:IF\s+EXISTS\s+)?["'`]?([A-Za-z0-9_]+)["'`]?/gi;
    const tables = new Set<string>();
    let match: RegExpExecArray | null;
    while ((match = tableRegex.exec(sql)) !== null) {
        tables.add(match[1]);
    }
    return Array.from(tables).sort();
}

function parseJSONC(content: string): any {
    const cleaned = content
        .replace(/\/\/.*$/gm, '')
        .replace(/\/\*[\s\S]*?\*\//g, '');
    return JSON.parse(cleaned);
}

/**
 * Updates prisma.config.ts to set the correct migrations.path for the current DB.
 */
function updatePrismaConfig(filePath: string, migrationPath: string) {
    if (!fs.existsSync(filePath)) return;

    let content = fs.readFileSync(filePath, 'utf-8');
    const regex = /(migrations:\s*\{\s*path:\s*)['"`](.*?)['"`]/;

    const match = content.match(regex);
    if (match) {
        const currentPath = match[2];
        if (currentPath !== migrationPath) {
            console.log(yellow(`   ⚙️  Updating prisma.config.ts migrations path to: ${migrationPath}`));
            const newContent = content.replace(regex, `$1'${migrationPath}'`);
            fs.writeFileSync(filePath, newContent);
        }
    } else {
        console.warn(yellow(`   ⚠️  Could not locate 'migrations: { path: ... }' in prisma.config.ts to update.`));
    }
}

/**
 * Robustly updates wrangler.jsonc for a specific database.
 * - If migrations_dir exists: Overwrites it.
 * - If missing: Inserts it at the top of the object to avoid comma errors.
 */
function updateWranglerConfig(filePath: string, dbName: string, migrationPath: string) {
    let content = fs.readFileSync(filePath, 'utf-8');

    const dbNameRegex = new RegExp(`["']database_name["']\\s*:\\s*["']${dbName}["']`);
    const match = content.match(dbNameRegex);

    if (!match) return;

    // Find the OPENING brace '{' for this specific block (scan backwards)
    let openBraceIdx = -1;
    let balance = 0;
    for (let i = match.index!; i >= 0; i--) {
        if (content[i] === '}') balance++;
        if (content[i] === '{') {
            if (balance === 0) {
                openBraceIdx = i;
                break;
            }
            balance--;
        }
    }

    if (openBraceIdx === -1) return;

    // Find the CLOSING brace '}' for this specific block (scan forwards)
    let closeBraceIdx = -1;
    balance = 0;
    for (let i = match.index!; i < content.length; i++) {
        if (content[i] === '{') balance++;
        if (content[i] === '}') {
            if (balance === 0) {
                closeBraceIdx = i;
                break;
            }
            balance--;
        }
    }

    if (closeBraceIdx === -1) return;

    const originalBlock = content.substring(openBraceIdx, closeBraceIdx + 1);
    let newBlock = originalBlock;

    const keyRegex = /("migrations_dir"\s*:\s*)(["'][^"']*["'])/;

    if (keyRegex.test(newBlock)) {
        // UPDATE EXISTING
        const currentVal = newBlock.match(keyRegex)![2];
        if (currentVal.replace(/['"]/g, '') !== migrationPath) {
            console.log(yellow(`   ⚙️  Updating migrations_dir for ${dbName} in wrangler.jsonc...`));
            newBlock = newBlock.replace(keyRegex, `$1"${migrationPath}"`);
        }
    } else {
        // INSERT NEW (Safely at top)
        console.log(yellow(`   ⚙️  Adding migrations_dir for ${dbName} in wrangler.jsonc...`));
        const insertion = `\n      "migrations_dir": "${migrationPath}",`;
        newBlock = newBlock.replace('{', `{${insertion}`);
    }

    if (newBlock !== originalBlock) {
        const newFileContent = content.substring(0, openBraceIdx) + newBlock + content.substring(closeBraceIdx + 1);
        fs.writeFileSync(filePath, newFileContent);
    }
}

async function main() {
    console.log(bold(cyan("\n📦 Cloudflare D1 Multi-Schema Migration Manager (Prisma v7)\n")));

    if (!fs.existsSync(WRANGLER_JSONC)) {
        console.error(red("❌ wrangler.jsonc not found."));
        process.exit(1);
    }

    const wranglerConfig = parseJSONC(fs.readFileSync(WRANGLER_JSONC, 'utf-8'));
    const databases = wranglerConfig.d1_databases || [];

    if (databases.length === 0) {
        console.warn(yellow("⚠️  No D1 databases defined in wrangler.jsonc"));
        process.exit(0);
    }

    for (const db of databases) {
        const dbName = db.database_name;
        if (!dbName) continue;

        console.log(bold(`\n🔹 Processing Database: ${cyan(dbName)}`));

        // -- Determine Paths --
        // 1. Schema: Try prisma/<dbName>/schema.prisma -> Fallback to prisma/schema.prisma
        let schemaPath = path.join(BACKEND_ROOT, 'prisma', dbName, 'schema.prisma');

        if (!fs.existsSync(schemaPath)) {
            schemaPath = path.join(BACKEND_ROOT, 'prisma', 'schema.prisma');
            if (!fs.existsSync(schemaPath)) {
                console.error(red(`   ❌ No schema found.`));
                continue;
            }
        }

        // 2. Migrations Dir: STRICTLY prisma/migrations/<dbName>
        const migrationsDirName = path.join('prisma', 'migrations', dbName);
        const absMigrationPath = path.join(BACKEND_ROOT, migrationsDirName);

        // 3. Tracking DB: prisma/<dbName>/dev.db or prisma/dev.db (kept flexible for temp storage)
        const trackingDbName = path.join('prisma', dbName, 'dev.db');
        const absTrackingDbPath = path.join(BACKEND_ROOT, trackingDbName);

        console.log(gray(`   Schema:      ${path.relative(BACKEND_ROOT, schemaPath)}`));
        console.log(gray(`   Migrations:  ${migrationsDirName}`));
        console.log(gray(`   Tracking DB: ${path.relative(BACKEND_ROOT, absTrackingDbPath)}`));

        // -- Setup Environment --
        if (!fs.existsSync(absMigrationPath)) fs.mkdirSync(absMigrationPath, { recursive: true });
        if (!fs.existsSync(path.dirname(absTrackingDbPath))) fs.mkdirSync(path.dirname(absTrackingDbPath), { recursive: true });

        if (!fs.existsSync(absTrackingDbPath)) {
            console.log(yellow("   ⚠️  Creating tracking database..."));
            fs.writeFileSync(absTrackingDbPath, '');
        }

        // -- Sync Configs --
        updateWranglerConfig(WRANGLER_JSONC, dbName, migrationsDirName);
        updatePrismaConfig(CONFIG_PATH, migrationsDirName);

        try {
            console.log(bold("   🔍 Diffing schema..."));

            const env = { ...process.env, DATABASE_URL: `file:${absTrackingDbPath}` };
            const diffCommand = `npx prisma migrate diff --from-config-datasource --to-schema "${schemaPath}" --config "${CONFIG_PATH}" --script`;

            const sql = run(diffCommand, BACKEND_ROOT, env);
            const effectiveSql = sql.replace(/--.*$/gm, '').trim();

            if (!effectiveSql) {
                console.log(green("   ✅ Schema in sync."));
            } else {
                const timestamp = new Date().toISOString().replace(/[-:T.Z]/g, '').slice(0, 14);
                const migrationName = `${timestamp}_update.sql`;
                const migrationFile = path.join(absMigrationPath, migrationName);

                const tables = extractTables(effectiveSql);
                const tablesLine = tables.length ? tables.join(', ') : '—';

                const header = [
                    `-- ==================================================================`,
                    `-- Migration Name : ${migrationName}`,
                    `-- Tables Involved: ${tablesLine}`,
                    `-- Generated By   : ${GENERATOR_SCRIPT_PATH}`,
                    `-- ==================================================================`,
                    '',
                ].join('\n');

                fs.writeFileSync(migrationFile, `${header}${sql}`);
                console.log(yellow(`   📝 New migration: ${migrationName}`));

                console.log(gray("   🔄 Updating tracking DB..."));
                const execCommand = `npx prisma db execute --config "${CONFIG_PATH}" --file "${migrationFile}"`;
                run(execCommand, BACKEND_ROOT, env);
            }

            console.log(bold("   🔌 Generating Client..."));
            execSync(`npx prisma generate --schema "${schemaPath}"`, { cwd: BACKEND_ROOT, env: process.env, stdio: 'inherit' });

        } catch (e: any) {
            console.error(red(`   ❌ Error processing ${dbName}:`));
            console.error(e.message || e.stdout || e.stderr);
        }
    }

    console.log(green("\n✅ Workflow complete."));
}

main();