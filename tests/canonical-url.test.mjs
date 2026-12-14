import test from "node:test";
import assert from "node:assert/strict";
import { canonicalRedirectUrl } from "../src/lib/canonical-url.ts";

test("canonical redirects retain paths and campaign parameters", () => {
  const suffix = "/real?utm_source=line&utm_content=history%20salon";
  assert.equal(canonicalRedirectUrl(`http://maekawashikan.jp${suffix}`), `https://maekawashikan.jp${suffix}`);
  assert.equal(canonicalRedirectUrl(`https://maekawa-shikan.stepout-harness.workers.dev${suffix}`), `https://maekawashikan.jp${suffix}`);
});

test("canonical HTTPS, local preview, and unrelated hosts are not redirected", () => {
  for (const url of ["https://maekawashikan.jp/", "http://localhost:8787/", "https://other.workers.dev/", "https://maekawashikan.jp.example.com/"]) {
    assert.equal(canonicalRedirectUrl(url), null);
  }
});
