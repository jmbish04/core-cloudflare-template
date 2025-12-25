import { BaseAgent } from "./base/agent";
import { Env } from "../types";
import { Tools } from "./tools";

export class ScraperAgent extends BaseAgent {
    constructor(state: DurableObjectState, env: Env) {
        super(state, env);
    }

    override get tools() {
        const parentTools = super.tools;
        // Add Browser tool
        const browserTool = Tools.Browser(this.env);

        return [
            ...parentTools,
            browserTool
        ];
    }
}
