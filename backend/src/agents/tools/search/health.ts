import { Env } from "../../../types";
import { getVectorizeBinding } from "./utils";
import { insertVectors, queryVectorize, deleteVectors } from "./index";
import { SearchHealthResult } from "./types";

export class SearchHealthService {
    private env: Env;

    constructor(env: Env) {
        this.env = env;
    }

    async checkHealth(): Promise<SearchHealthResult> {
        const result: SearchHealthResult = {
            status: "healthy",
            details: {
                bindings: {
                    vectorize_content: false,
                    vectorize_github: false,
                    db: false,
                    ai: false
                },
                operations: {
                    query_content: false,
                    query_github: false,
                    insert_content: false,
                    insert_cleanup: false
                },
                errors: []
            },
            timestamp: new Date().toISOString()
        };

        // 1. Check Bindings
        try {
            if (this.env.VECTORIZE_SCRAPE_CONTENT) result.details.bindings.vectorize_content = true;
            else result.details.errors?.push("Missing VECTORIZE_SCRAPE_CONTENT binding");

            if (this.env.VECTORIZE_GITHUB_CODE) result.details.bindings.vectorize_github = true;
            else result.details.errors?.push("Missing VECTORIZE_GITHUB_CODE binding");

            if (this.env.DB) result.details.bindings.db = true;
            else result.details.errors?.push("Missing DB binding");

            if (this.env.AI) result.details.bindings.ai = true;
            else result.details.errors?.push("Missing AI binding");

        } catch (e: any) {
            result.details.errors?.push(`Binding check failed: ${e.message} `);
        }

        // Only proceed to operations if bindings are present
        if (result.details.bindings.vectorize_content) {
            // 2. Test Insert (Content)
            const contentIndexName = (this.env.CLOUDFLARE_VECTORIZE_SCRAPE_CONTENT_INDEX_NAME as string) || "shell-ask-scrape-content";
            const probeId = "health-check-probe";
            try {
                // Insert a dummy vector
                await insertVectors(contentIndexName, [{
                    id: probeId,
                    values: new Array(1024).fill(0.1), // Distinct non-zero vector
                    metadata: { type: "health-check", timestamp: Date.now() }
                }], this.env);
                result.details.operations.insert_content = true;

                // 3. Test Query (Verify Insertion)
                try {
                    // We query using the same vector we inserted to maximize match chance
                    const probeVector = new Array(1024).fill(0.1);
                    // Allow a short delay for indexing if needed? 
                    // Vectorize is usually fast but eventually consistent.
                    // We'll just try immediately.
                    const searchRes = await queryVectorize(contentIndexName, probeVector, { topK: 1 }, this.env);
                    if (searchRes.matches && searchRes.matches.length > 0) {
                        // Strictly we should check if the ID matches, but just getting a result is a good sign.
                        // The user asked "at least 1 result is returned".
                        result.details.operations.query_content = true;
                    } else {
                        result.details.errors?.push(`Content Query returned 0 results after insert.`);
                    }
                } catch (e: any) {
                    result.details.errors?.push(`Content Query failed: ${e.message}`);
                }

                // 4. Cleanup (Delete)
                try {
                    await deleteVectors(contentIndexName, [probeId], this.env);
                    result.details.operations.insert_cleanup = true;
                } catch (e: any) {
                    result.details.errors?.push(`Cleanup (Delete) failed: ${e.message}`);
                }

            } catch (e: any) {
                result.details.errors?.push(`Content Insert failed: ${e.message}`);
            }
        }

        if (result.details.bindings.vectorize_github) {
            // 5. Test Query (GitHub)
            try {
                const zeroVector = new Array(1024).fill(0);
                const githubIndexName = (this.env.CLOUDFLARE_VECTORIZE_GH_TEMPLATES_INDEX_NAME as string) || "shell-ask-github-code";
                await queryVectorize(githubIndexName, zeroVector, { topK: 1 }, this.env);
                result.details.operations.query_github = true;
            } catch (e: any) {
                result.details.errors?.push(`GitHub Query failed: ${e.message} `);
            }
        }

        // Determine final status
        const bindingSuccess = Object.values(result.details.bindings).every(b => b);
        const operationSuccess = Object.values(result.details.operations).every(b => b);

        if (!bindingSuccess || !operationSuccess) {
            result.status = "unhealthy";
        }

        // If some operations succeeded but not all, maybe degraded?
        // keeping simple: unhealthy if any failure.

        return result;
    }
}

export const testDefinitions = [
    {
        name: "Vectorize Bindings & Operations",
        description: "Verifies D1, AI, and Vectorize bindings, and performs insert/query/delete cycle to ensure vector database is operational.",
        error_codes: [
            { error: "Missing.*binding", description: "Critical binding is missing from environment variables." },
            { error: "Insert failed", description: "Failed to insert test vector into Vectorize index." },
            { error: "Query failed", description: "Failed to query Vectorize index." },
            { error: "returned 0 results", description: "Query returned no results, indicating insertion might have failed or index is empty." },
            { error: "Cleanup.*failed", description: "Failed to delete test vector. Index may contain stale test data." }
        ]
    }
];
