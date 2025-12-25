import { BaseAgent } from "./base/agent";
import { Env } from "../types";
import { Tools } from "./tools";

export class RagAgent extends BaseAgent {
    constructor(state: DurableObjectState, env: Env) {
        super(state, env);
    }

    override get tools() {
        const parentTools = super.tools;
        // Add AutoRag tool
        // Ideally we pick the specific tool from Tools registry
        const ragTool = Tools.AutoRAG(this.env);
        // Need to verify if Tools.AutoRAG returns a config object or array 
        // Based on tools/index.ts, Tools.getConfigs returns an array of configs.
        // Tools.AutoRAG seems to be the getConfig function.

        return [
            ...parentTools,
            ragTool
        ];
    }
}
