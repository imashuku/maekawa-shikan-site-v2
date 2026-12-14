import test from "node:test";
import assert from "node:assert/strict";
import { analyticsPageUrl, isPublicAnalyticsPath, outboundEvent } from "../src/lib/analytics.ts";

test("analytics retains campaign attribution without forwarding arbitrary query values", () => {
  assert.equal(analyticsPageUrl("https://maekawashikan.jp/real?email=private%40example.com&token=secret&utm_source=line#schedule"), "https://maekawashikan.jp/real?utm_source=line");
  for (const path of ["/members", "/mypage/123", "/api/apply"]) assert.equal(isPublicAnalyticsPath(path), false);
});

test("outbound CTA events identify only the actual services", () => {
  assert.equal(outboundEvent(new URL("https://line.me/R/oaMessage/@example/?message")), "click_line");
  assert.equal(outboundEvent(new URL("https://docs.google.com/forms/d/e/example/viewform")), "click_reservation");
  assert.equal(outboundEvent(new URL("https://buy.stripe.com/example")), "click_checkout");
  assert.equal(outboundEvent(new URL("https://line.me.example.com/")), null);
});
