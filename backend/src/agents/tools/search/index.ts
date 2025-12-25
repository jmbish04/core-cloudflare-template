import { Env } from "../../../types";
import { fetchCloudflare, getCloudflareConfig } from "../../../cloudflare/client"
import { VectorizeVector, VectorizeQueryOptions, VectorizeInsertResult, VectorizeDeleteResult } from "./types"
import { getVectorizeBinding } from "./utils"


export async function insertVectors(indexName: string, vectors: VectorizeVector[], env?: Env): Promise<VectorizeInsertResult> {
    // Vectorize NDJSON format or JSON
    // standard REST API expects: { vectors: [...] }

    // Check constraints: batch size. usually 1000.
    const BATCH_SIZE = 1000;

    // Accumulate results
    const finalResult: VectorizeInsertResult = { mutationId: "", count: 0, ids: [] };

    for (let i = 0; i < vectors.length; i += BATCH_SIZE) {
        const batch = vectors.slice(i, i + BATCH_SIZE);

        try {
            const binding = getVectorizeBinding(indexName);
            if (binding) {
                console.log(`[Vectorize] Using Binding for insert (Batch ${i / BATCH_SIZE + 1}) into ${indexName}`);
                const res = await binding.insert(batch);
                console.log(`[Vectorize] Binding Insert Success`);

                // Aggregate results
                finalResult.count += res.count || batch.length;
                if (res.ids) finalResult.ids?.push(...res.ids);
                finalResult.mutationId = res.mutationId || "binding-op";

            } else {
                console.log(`[Vectorize] Using REST API for insert (Batch ${i / BATCH_SIZE + 1}) into ${indexName}`);
                const ndjson = batch.map(v => JSON.stringify(v)).join("\n");
                const res = await fetchCloudflare(`/vectorize/indexes/${indexName}/insert`, {
                    method: "POST",
                    body: ndjson,
                    headers: { "Content-Type": "application/x-ndjson" },
                    env
                });
                console.log(`[Vectorize] REST API Insert Success`);

                const json = res as VectorizeInsertResult;
                finalResult.count += json.count || batch.length;
                if (json.ids) finalResult.ids?.push(...json.ids);
                finalResult.mutationId = json.mutationId || "rest-op";
            }
        } catch (error: any) {
            console.error(`[Vectorize] Insert Failed: ${error.message || error}`);
            throw error;
        }
    }

    return finalResult;
}

export async function deleteVectors(indexName: string, ids: string[], env?: Env): Promise<VectorizeDeleteResult> {
    try {
        const binding = getVectorizeBinding(indexName);
        if (binding) {
            console.log(`[Vectorize] Using Binding for delete on ${indexName}`);
            const res = await binding.deleteByIds(ids);
            console.log(`[Vectorize] Binding Delete Success`);
            return {
                mutationId: res.mutationId || "binding-delete",
                count: res.count || ids.length,
                ids: res.ids || ids
            };
        } else {
            console.log(`[Vectorize] Using REST API for delete on ${indexName}`);
            const res = await fetchCloudflare(`/vectorize/indexes/${indexName}/delete_by_ids`, {
                method: "POST",
                body: JSON.stringify({ ids }),
                env
            });
            console.log(`[Vectorize] REST API Delete Success`);
            return res as VectorizeDeleteResult;
        }
    } catch (error: any) {
        console.error(`[Vectorize] Delete Failed: ${error.message || error}`);
        throw error;
    }
}

export async function queryVectorize(indexName: string, vector: number[], options: VectorizeQueryOptions, env?: Env) {
    try {
        const binding = getVectorizeBinding(indexName);
        if (binding) {
            console.log(`[Vectorize] Using Binding for query on ${indexName}`);
            const result = await binding.query(vector, {
                topK: options.topK || 5,
                returnValues: options.returnValues,
                returnMetadata: options.returnMetadata,
                namespace: options.namespace,
                filter: options.filter
            });
            console.log(`[Vectorize] Binding Query Success`);
            return result;
        }

        console.log(`[Vectorize] Using REST API for query on ${indexName}`);
        const body = {
            vector,
            topK: options.topK || 5,
            returnValues: options.returnValues || false,
            returnMetadata: options.returnMetadata || true,
            namespace: options.namespace,
            filter: options.filter
        };

        const res = await fetchCloudflare(`/vectorize/indexes/${indexName}/query`, {
            method: "POST",
            body: JSON.stringify(body),
            env
        });

        console.log(`[Vectorize] REST API Query Success`);
        // Result format: { matches: [...] }
        return res as { matches: Array<{ id: string, score: number, metadata?: any }> };

    } catch (error: any) {
        console.error(`[Vectorize] Query Failed: ${error.message || error}`);
        throw error;
    }
}
