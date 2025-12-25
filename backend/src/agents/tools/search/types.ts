export interface VectorizeVector {
    id: string;
    values: number[];
    metadata?: Record<string, any>;
    namespace?: string;
}

export interface VectorizeInsertResult {
    mutationId: string;
    count: number;
    ids?: string[];
}

export interface VectorizeDeleteResult {
    mutationId: string;
    count: number;
    ids?: string[];
}

export interface VectorizeQueryOptions {
    topK?: number;
    returnValues?: boolean;
    returnMetadata?: boolean;
    namespace?: string;
    filter?: any;
}

export interface SearchHealthResult {
    status: "healthy" | "unhealthy" | "degraded";
    details: {
        bindings: {
            vectorize_content: boolean;
            vectorize_github: boolean;
            db: boolean;
            ai: boolean;
        };
        operations: {
            query_content: boolean;
            query_github: boolean;
            insert_content: boolean;
            insert_cleanup: boolean;
        };
        errors?: string[];
    };
    timestamp: string;
}