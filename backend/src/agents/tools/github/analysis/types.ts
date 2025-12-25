export const RepoStructureSchema = {
    type: "object",
    properties: {
        root_type: { type: "string", enum: ["monorepo", "single_project", "docs_only", "other"] },
        demo_path: { type: "string", description: "Path to the main demo or sample application code" },
        backend_path: { type: "string", description: "Path to backend/worker code" },
        frontend_path: { type: "string", description: "Path to frontend code" },
        is_official_template: { type: "boolean" }
    },
    required: ["root_type", "demo_path"]
}

export const CodeAnalysisSchema = {
    type: "object",
    properties: {
        summary: { type: "string", description: "High level summary of what this code does" },
        tags: { type: "array", items: { type: "string" } },
        bindings: {
            type: "array",
            items: {
                type: "object",
                properties: {
                    type: { type: "string", enum: ["kv", "d1", "r2", "do", "service", "queue", "ai", "browser", "vectorize"] },
                    name: { type: "string" }
                },
                required: ["type", "name"]
            }
        },
        frameworks: { type: "array", items: { type: "string" } },
        frontend_meta: {
            type: "object",
            properties: {
                type: { type: "string" },
                build_tool: { type: "string" },
                css: { type: "string" }
            }
        },
        wrangler_types_handling: { type: "string", description: "How env types are generated/used (e.g. cf-typegen)" },
        ci_cd_tips: { type: "string", description: "Notable CI/CD patterns or tips found" }
    },
    required: ["summary", "bindings"]
}

export const AgentsMdSchema = {
    type: "object",
    properties: {
        has_agents_md: { type: "boolean" },
        instructions: {
            type: "array",
            items: {
                type: "object",
                properties: {
                    title: { type: "string" },
                    content: { type: "string" },
                    category: { type: "string" }
                },
                required: ["title", "content"]
            }
        }
    },
    required: ["has_agents_md", "instructions"]
}