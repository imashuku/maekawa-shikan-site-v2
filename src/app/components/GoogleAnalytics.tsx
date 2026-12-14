"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { analyticsPageUrl, GA4_MEASUREMENT_ID, isPublicAnalyticsPath, outboundEvent } from "@/lib/analytics";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    maekawaAnalyticsConfigured?: boolean;
  }
}

// Enhanced measurement is disabled in this stream: route views are sent here once.
export default function GoogleAnalytics() {
  const pathname = usePathname();
  const previousPage = useRef<string | null>(null);

  useEffect(() => {
    if (!isPublicAnalyticsPath(window.location.pathname)) return;
    if (!window.maekawaAnalyticsConfigured) {
      window.dataLayer = window.dataLayer || [];
      // gtag's documented queue format uses the Arguments object.
      // eslint-disable-next-line prefer-rest-params
      window.gtag = window.gtag || function () { window.dataLayer!.push(arguments); };
      window.gtag("js", new Date());
      window.gtag("config", GA4_MEASUREMENT_ID, {
        send_page_view: false,
        page_location: analyticsPageUrl(window.location.href),
        page_referrer: document.referrer ? analyticsPageUrl(document.referrer) : "",
        allow_google_signals: false,
        allow_ad_personalization_signals: false,
        ...(new URLSearchParams(window.location.search).get("analytics_debug") === "1" ? { debug_mode: true } : {}),
      });
      window.maekawaAnalyticsConfigured = true;
    }

    function trackClick(event: MouseEvent) {
      if (!isPublicAnalyticsPath(window.location.pathname)) return;
      const anchor = event.target instanceof Element ? event.target.closest("a[href]") : null;
      if (!(anchor instanceof HTMLAnchorElement)) return;
      const destination = new URL(anchor.href);
      const name = outboundEvent(destination);
      if (!name) return;
      window.gtag?.("event", name, {
        page_location: analyticsPageUrl(window.location.href),
        page_path: window.location.pathname,
        link_url: destination.origin + destination.pathname,
        link_text: anchor.innerText.trim().slice(0, 100),
        transport_type: "beacon",
      });
    }
    document.addEventListener("click", trackClick);
    return () => document.removeEventListener("click", trackClick);
  }, [pathname]);

  useEffect(() => {
    if (!isPublicAnalyticsPath(pathname)) return;
    const frame = requestAnimationFrame(() => {
      const location = analyticsPageUrl(window.location.href);
      if (previousPage.current === location) return;
      window.gtag?.("event", "page_view", {
        page_location: location,
        page_referrer: previousPage.current || (document.referrer ? analyticsPageUrl(document.referrer) : ""),
        page_title: document.title,
      });
      previousPage.current = location;
    });
    return () => cancelAnimationFrame(frame);
  }, [pathname]);

  if (!isPublicAnalyticsPath(pathname)) return null;
  return <Script id="maekawa-ga4" src={`https://www.googletagmanager.com/gtag/js?id=${GA4_MEASUREMENT_ID}`} strategy="afterInteractive" />;
}
