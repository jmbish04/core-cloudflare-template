import { z } from "zod";
export { z, ZodType } from "zod";

// Stub or re-export the conversion function
// Assuming we want to use the one from ai/utils/json-schema if available,
// or just a stub if we can't find it.
// Given the grep search will tell us, but I'll prepare this file content dynamically.
// For now, I'll export a simple identity or wrapper if not found.
// Actually, based on previous context, it likely wraps zodToJsonSchema.

import { convertHonoZodToAiJsonSchema } from "../ai/utils/json-schema";

export const toAiSchema = convertHonoZodToAiJsonSchema;
