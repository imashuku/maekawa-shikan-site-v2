import { createClient } from "@libsql/client/http";

const db = createClient({
  url: process.env.TURSO_DATABASE_URL!,
  authToken: process.env.TURSO_AUTH_TOKEN!,
  // Hrana's default cross-fetch uses Node HTTP in the server bundle.
  // Recreate its Request with native web types for both Workers and Node.
  fetch: async (request: Request) =>
    fetch(request.url, {
      method: request.method,
      headers: new Headers(Array.from(request.headers.entries())),
      body:
        request.method === "GET" || request.method === "HEAD"
          ? undefined
          : await request.arrayBuffer(),
      cache: "no-store",
    }),
});

export default db;
