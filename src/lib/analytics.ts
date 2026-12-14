export const GA4_MEASUREMENT_ID = "G-CVC1KY99H8";

const PUBLIC_PATHS = new Set([
  "/", "/online", "/real", "/profile", "/publication", "/activities",
  "/tarobo", "/notogawa", "/contact", "/apply",
]);
const CAMPAIGN_PARAMS = ["utm_source", "utm_medium", "utm_campaign", "utm_id", "utm_content", "utm_term"];

export function isPublicAnalyticsPath(path: string): boolean {
  return PUBLIC_PATHS.has(path) || path.startsWith("/story/");
}

export function analyticsPageUrl(rawUrl: string): string {
  const url = new URL(rawUrl);
  const clean = new URL(url.origin + url.pathname);
  for (const key of CAMPAIGN_PARAMS) {
    const value = url.searchParams.get(key);
    if (value) clean.searchParams.set(key, value);
  }
  return clean.toString();
}

export function outboundEvent(url: URL): string | null {
  if (url.hostname === "lin.ee" || url.hostname === "line.me") return "click_line";
  if (url.hostname === "docs.google.com" && url.pathname.startsWith("/forms/")) return "click_reservation";
  if (["yoor.jp", "buy.stripe.com", "checkout.stripe.com"].includes(url.hostname)) return "click_checkout";
  return null;
}
