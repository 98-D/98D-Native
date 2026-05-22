import index from "./web/index.html";
import { json, methodNotAllowed, notFound } from "./server/responses";

const isProduction = Bun.env.NODE_ENV === "production";
const port = Number(Bun.env.PORT ?? Bun.env.BUN_PORT ?? 3000);

const server = Bun.serve({
  port,

  development: isProduction
    ? false
    : {
        hmr: true,
        console: true,
      },

  routes: {
    // App routes. Add new HTML-backed routes here as your project grows.
    "/": index,
    "/about": index,

    // Static route example. Bun.file lazily serves the file.
    "/favicon.svg": Bun.file(`${import.meta.dir}/web/assets/favicon.svg`),

    // API route examples. Keep these boring and explicit.
    "/api/health": {
      GET() {
        return json({
          ok: true,
          stack: "98D Native Stack",
          runtime: "Bun",
          framework: null,
          timestamp: new Date().toISOString(),
        });
      },
      POST: methodNotAllowed,
    },

    "/api/*": {
      GET: () => notFound("Unknown API route"),
      POST: () => notFound("Unknown API route"),
      PUT: () => notFound("Unknown API route"),
      PATCH: () => notFound("Unknown API route"),
      DELETE: () => notFound("Unknown API route"),
    },
  },

  fetch() {
    return notFound();
  },
});

console.log(`98D Native Starter running at ${server.url}`);
