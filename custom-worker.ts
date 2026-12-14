// eslint-disable-next-line @typescript-eslint/ban-ts-comment -- Absent on clean checkout, present after OpenNext builds.
// @ts-ignore OpenNext generates this module at build time.
import handler from "./.open-next/worker.js";
import { canonicalRedirectUrl } from "./src/lib/canonical-url";

const worker = {
  fetch(request: Request, env: CloudflareEnv & { LOCAL_PREVIEW?: string }, ctx: Parameters<typeof handler.fetch>[2]) {
    // Wrangler maps the custom domain to localhost; only its explicit preview override skips redirects.
    const destination = env.LOCAL_PREVIEW === "true" ? null : canonicalRedirectUrl(request.url);
    if (destination) return Response.redirect(destination, 308);
    return handler.fetch(request, env, ctx);
  },
};

export default worker;

// Keep the adapter's named exports when wrapping its fetch handler.
// eslint-disable-next-line @typescript-eslint/ban-ts-comment -- Absent on clean checkout, present after OpenNext builds.
// @ts-ignore OpenNext generates this module at build time.
export { DOQueueHandler, DOShardedTagCache, BucketCachePurge } from "./.open-next/worker.js";
