import { BaseAgent } from "./base/agent";
import { Env } from "../types";
import { Tools } from "./tools";

export class SandboxAgent extends BaseAgent {
    constructor(state: DurableObjectState, env: Env) {
        super(state, env);
    }

    override get tools() {
        const parentTools = super.tools;
        // Add Containers tool
        const containerTool = Tools.Containers(this.env);

        return [
            ...parentTools,
            containerTool
        ];
    }
}
