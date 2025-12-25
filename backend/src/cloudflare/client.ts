import { Env } from '../types';

export const getCloudflareConfig = (env: Env) => {
    return {
        accountId: env.CLOUDFLARE_ACCOUNT_ID,
        apiToken: env.CLOUDFLARE_WORKER_ADMIN_TOKEN, // or proper token
    };
};

export const fetchCloudflare = async (path: string, options: RequestInit & { env?: Env }) => {
    const { env, ...init } = options;
    if (!env) throw new Error("Env is required for fetchCloudflare");

    const config = getCloudflareConfig(env);
    const url = `https://api.cloudflare.com/client/v4${path}`;

    const response = await fetch(url, {
        ...init,
        headers: {
            "Authorization": `Bearer ${config.apiToken}`,
            "Content-Type": "application/json",
            ...init.headers
        }
    });

    if (!response.ok) {
        throw new Error(`Cloudflare API Error: ${response.status} ${response.statusText}`);
    }

    return response.json();
};
