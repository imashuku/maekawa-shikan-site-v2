import assert from "node:assert/strict";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";

const bundle = await build({
  stdin: { contents: 'export * from "./src/lib/public-events.ts"; export * from "./src/lib/stories.ts";', resolveDir: fileURLToPath(new URL("../", import.meta.url)) },
  bundle: true, platform: "node", format: "esm", write: false,
});
const { publicEvents, isEventBookingOpen, stories } = await import(`data:text/javascript;base64,${Buffer.from(bundle.outputFiles[0].text).toString("base64")}`);

test("終了時刻には予約を閉じ、日付別のページ情報は残す", () => {
  const event = publicEvents.find((item) => item.slug === "real-2026-11-26");
  assert.ok(event);
  assert.equal(isEventBookingOpen(event, new Date("2026-11-26T20:59:59+09:00")), true);
  assert.equal(isEventBookingOpen(event, new Date("2026-11-26T21:00:00+09:00")), false);
  assert.equal(isEventBookingOpen(event, new Date("2026-11-27T00:00:00+09:00")), false);
  assert.equal(publicEvents.find((item) => item.slug === event.slug), event);
});

test("公開講座は重複しないURLと、表示できる会場・料金・時刻を持つ", () => {
  assert.equal(new Set(publicEvents.map((item) => item.slug)).size, publicEvents.length);
  for (const event of publicEvents) {
    assert.ok(event.venue.name && event.venue.addressLocality && event.venue.streetAddress);
    assert.ok(event.feeYen >= 0);
    assert.ok(new Date(`${event.isoDate}T${event.endTime}:00+09:00`) > new Date(`${event.isoDate}T${event.startTime}:00+09:00`));
  }
});

test("記事の出典参照は実際に表示される資料へ解決し、解釈とは分かれている", () => {
  for (const story of stories) {
    const ids = new Set(story.sources.map((source) => source.id));
    assert.equal(ids.size, story.sources.length);
    assert.ok(story.sections.some((section) => section.kind === "読み解く視点"));
    for (const section of story.sections) {
      for (const id of section.sourceIds) assert.ok(ids.has(id), `${story.slug}: unknown source ${id}`);
      if (section.kind !== "読み解く視点") assert.ok(section.sourceIds.length > 0);
    }
  }
});

test("記事の更新日時はタイムゾーンを含むISO 8601形式である", () => {
  for (const story of stories) {
    assert.match(story.updatedAt, /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(Z|[+-]\d{2}:\d{2})$/);
    assert.ok(Number.isFinite(Date.parse(story.updatedAt)));
  }
});
