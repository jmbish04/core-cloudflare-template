
import { z, toAiSchema } from "../../utils/schema";

export interface BaseAgentOptions {
    systemPrompt?: string;
    enableSandbox?: boolean;
    enableCloudflareTools?: boolean;
    enableJulesTools?: boolean;
    enableJulesMemory?: boolean;
}

// Re-export toAiSchema for backward compatibility
export { toAiSchema };
