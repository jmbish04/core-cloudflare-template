import { Env } from "../../../types";

// Helper to resolve binding
export function getVectorizeBinding(indexName: string, env?: Env): any {
    // Check Content binding (Env var or hardcoded default)

    const contentIndex = (env as any).CLOUDFLARE_VECTORIZE_SCRAPE_CONTENT_INDEX_NAME || "shell-ask-scrape-content";
    if (indexName === contentIndex && (env as any).VECTORIZE_SCRAPE_CONTENT) {
        return (env as any).VECTORIZE_SCRAPE_CONTENT;
    }

    // Check GitHub binding (Env var or hardcoded default)
    const githubIndex = (env as any).CLOUDFLARE_VECTORIZE_GH_TEMPLATES_INDEX_NAME || "shell-ask-github-code";
    if (indexName === githubIndex && (env as any).VECTORIZE_GITHUB_CODE) {
        return (env as any).VECTORIZE_GITHUB_CODE;
    }

    return null;
}