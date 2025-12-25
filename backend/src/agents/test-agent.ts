import { BaseAgent } from './base/agent';


export class TestAgent extends BaseAgent {
    // Demo capability: Respond to "ping" with "pong" and log it
    // Using the 'onRequest' or 'onConnect' patterns from standard DO or Agents SDK

    // The Agents SDK might have specific handlers like `onMessage` for WebSocket
    // or `onRequest` for HTTP.

    // For now, let's assume standard DO fetch for testing via generic `fetch`
    async fetch(request: Request): Promise<Response> {
        await this.log("INFO", "Received fetch request", { url: request.url });

        const url = new URL(request.url);
        if (url.pathname.endsWith("/test-ai")) {
            const prompt = url.searchParams.get("prompt") || "Hello AI";
            const response = await this.generateText(prompt);
            await this.log("INFO", "Generated AI response", { prompt, response });
            return new Response(JSON.stringify({ response }), { headers: { "Content-Type": "application/json" } });
        }

        return new Response("TestAgent is alive");
    }
}
