import { CodeHealthTest } from './types';
import { health as openaiHealth } from './modules/openai';
import { health as d1Health } from './modules/d1';

// Simplify existing tests to match the interface if needed, or update modules. 
// Assuming current modules export arrays of tests compatible with the old interface.
// We might need to adapter them.

export const STATIC_REGISTRY: CodeHealthTest[] = [
    ...openaiHealth.map(t => ({
        id: t.id,
        name: t.name,
        module: t.module,
        fn: t.fn
    })),
    ...d1Health.map(t => ({
        id: t.id,
        name: t.name,
        module: t.module,
        fn: t.fn
    }))
];
