const CANONICAL_HOST = "maekawashikan.jp";
const WORKERS_HOST = "maekawa-shikan.stepout-harness.workers.dev";

export function canonicalRedirectUrl(requestUrl: string): string | null {
  const url = new URL(requestUrl);
  if (
    url.hostname === WORKERS_HOST ||
    (url.hostname === CANONICAL_HOST && url.protocol === "http:")
  ) {
    url.protocol = "https:";
    url.host = CANONICAL_HOST;
    return url.toString();
  }
  return null;
}
