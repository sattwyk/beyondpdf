import { treaty } from "@elysiajs/eden";
import { createFileRoute } from "@tanstack/react-router";
import { createIsomorphicFn } from "@tanstack/react-start";
import { Elysia } from "elysia";

import app, { type App } from "@beyondpdf/api";

// Wrap the API app with /api prefix for TanStack Start routing
const apiApp = new Elysia({ prefix: "/api" }).use(app);

// Handler for all HTTP methods
const handle = ({ request }: { request: Request }) => apiApp.fetch(request);

// Export route with server handlers
export const Route = createFileRoute("/api/$")({
  server: {
    handlers: {
      GET: handle,
      POST: handle,
      PUT: handle,
      PATCH: handle,
      DELETE: handle,
    },
  },
});

// Eden treaty for type-safe API calls
export const api = createIsomorphicFn()
  .server(() => treaty(apiApp))
  .client(() => treaty<App>("localhost:3000/api"));

export type { App };
