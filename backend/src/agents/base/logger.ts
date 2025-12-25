import { createPrisma } from '../../lib/prisma';
import { Env } from "../../types";
import { PrismaClient } from '../../generated/prisma';

export class AgentLogger {
    private env: Env;
    private traceId: string;
    private agentName: string;
    private prisma: PrismaClient;

    constructor(env: Env, traceId: string, agentName: string = "Agent") {
        this.env = env;
        this.traceId = traceId;
        this.agentName = agentName;

        this.prisma = createPrisma(env.DB);
    }

    private getCallSite(): { filePath: string | null; lineNumber: number | null } {
        try {
            const stack = new Error().stack;
            if (!stack) return { filePath: null, lineNumber: null };

            const lines = stack.split("\n");
            // 0: Error
            // 1: getCallSite
            // 2: persistLog
            // 3: log/info/warn/etc
            // 4: Caller

            // This is a heuristic and might need tuning based on exact runtime stack format
            // We skip internal Logger frames
            for (let i = 0; i < lines.length; i++) {
                const line = lines[i];
                if (
                    !line.includes("AgentLogger.") &&
                    !line.includes("Error") &&
                    i > 2 // Skip at least getCallSite and persistLog
                ) {
                    // Extract file and line
                    // Example: "    at Object.test (file:///app/dist/worker.js:123:45)"
                    // or "    at file:///app/dist/worker.js:123:45"
                    const match = line.match(/(?:at\s+)?(?:.*?\s+\()?(.+?):(\d+):(\d+)\)?$/);
                    if (match) {
                        return {
                            filePath: match[1],
                            lineNumber: parseInt(match[2], 10)
                        };
                    }
                }
            }
        } catch (e) {
            // Ignore stack parse errors
        }
        return { filePath: null, lineNumber: null };
    }

    private async persistLog(level: string, message: string, action: string = "LOG", metadata?: any) {
        // Console logging with color and formatting
        const metaStr = metadata ? JSON.stringify(metadata) : "";

        // Determine console method
        let logFn = console.log;
        switch (level) {
            case "WARN": logFn = console.warn; break;
            case "ERROR": logFn = console.error; break;
            case "DEBUG": logFn = console.debug; break;
        }

        logFn(`[${this.agentName}] [${level}] [${action}] ${message}`, metaStr);

        try {
            // Content matches prompt requirements: just the message. 
            // If strict prompt adherence required metadata, we'd bundle it in content.
            // But for now, we'll append metadata to content if it exists to preserve it.
            const content = metadata ? `${message} | Metadata: ${metaStr}` : message;

            await this.prisma.agentLog.create({
                data: {
                    agentName: this.agentName,
                    level,
                    action,
                    content,
                    traceId: this.traceId
                }
            });
        } catch (e) {
            console.error(`[${this.agentName}] [Logger] Failed to persist log to D1 via Prisma:`, e);
        }
    }

    async log(level: "INFO" | "WARN" | "ERROR" | "DEBUG", message: string, action: string = "LOG", metadata?: any) {
        await this.persistLog(level, message, action, metadata);
    }

    async info(message: string, metadata?: any) {
        await this.log("INFO", message, "LOG", metadata);
    }

    async warn(message: string, metadata?: any) {
        await this.log("WARN", message, "LOG", metadata);
    }

    async error(message: string, metadata?: any) {
        await this.log("ERROR", message, "LOG", metadata);
    }

    async debug(message: string, metadata?: any) {
        await this.log("DEBUG", message, "LOG", metadata);
    }

    // specialized methods for Agent actions
    async thought(content: string) {
        await this.log("INFO", content, "THOUGHT");
    }

    async tool(toolName: string, input: any) {
        await this.log("INFO", `Invoking tool: ${toolName}`, "TOOL", { input });
    }

    async result(toolName: string, output: any) {
        await this.log("INFO", `Tool result: ${toolName}`, "RESULT", { output });
    }
}
