import { Env } from "../../../../types";

export async function checkHealth(env: Env) {
    if (!env.CLOUDFLARE_BROWSER_RENDER_TOKEN) {
        return { status: 'FAILURE', message: 'CLOUDFLARE_BROWSER_RENDER_TOKEN is missing' };
    }
    return { status: 'OK' };
}
