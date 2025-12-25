import { Hono } from "hono";
import { partyserverMiddleware } from "hono-party";
import { Server } from "partyserver";

// Multiple party servers
export class MainChat extends Server { }

// Basic setup
const app = new Hono();
app.use("*", partyserverMiddleware());

// or with authentication
app.use(
    "*",
    partyserverMiddleware({
        options: {
            onBeforeConnect: async (req: Request) => {
                const token = req.headers.get("authorization");
                // validate token
                if (!token) return new Response("Unauthorized", { status: 401 });
            }
        }
    })
);

// With error handling
app.use(
    "*",
    partyserverMiddleware({ onError: (error: unknown) => console.error(error) })
);

// With custom routing
app.use(
    "*",
    partyserverMiddleware({
        options: {
            prefix: "/party" // Handles /party/* routes only
        }
    })
);

export default app;