
import { Env } from "../../types";
import { BaseAgentOptions } from "./types";
import { loadSandboxTools } from "../tools/cloudflare-mcp/sandbox";
import { getBindingTools } from "../tools/cloudflare-mcp/bindings";
import { getDocsTools } from "../tools/cloudflare-mcp/docs";
// import { getBrowserTools } from "../tools/browser-render"; // Included in getCloudflareTools/Browser?
import { getGithubTools } from "../tools/github";
import { getBrowserTools } from "../tools/cloudflare-mcp/browser-render";


export function loadAgentTools(env: Env, options: BaseAgentOptions): any[] {
    const tools: any[] = [];

    if (options.enableSandbox) {
        tools.push(...loadSandboxTools(env));
    }

    if (options.enableCloudflareTools) {
        tools.push(...getBindingTools(env));
        try {
            tools.push(...getDocsTools(env));
        } catch (e) {
            console.warn("Docs tools failed to load", e);
        }
        tools.push(...getBrowserTools(env));
        tools.push(...getGithubTools(env));
    }

    return tools;
}
