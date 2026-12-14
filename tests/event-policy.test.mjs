import assert from "node:assert/strict";
import test from "node:test";
import {
  getRegistrationState,
  listFullRegistrationDates,
  listOpenRegistrationDates,
} from "../src/lib/event-policy.ts";

test("8月27日の深層編は受付期間内ならopen", () => {
  assert.equal(
    getRegistrationState(
      "2026-08-27",
      new Date("2026-07-30T12:00:00+09:00"),
    ),
    "open",
  );
});

test("受付終了時刻を過ぎたイベントはcompleted", () => {
  assert.equal(
    getRegistrationState(
      "2026-08-27",
      new Date("2026-08-27T18:31:00+09:00"),
    ),
    "completed",
  );
});

test("明示されていない日付はdraft", () => {
  assert.equal(
    getRegistrationState(
      "2026-08-28",
      new Date("2026-07-30T12:00:00+09:00"),
    ),
    "draft",
  );
});

test("満席の日付は受付中に含めず、満席一覧に返す", () => {
  assert.deepEqual(
    listOpenRegistrationDates(new Date("2026-08-28T12:00:00+09:00")),
    [],
  );
  assert.deepEqual(
    listFullRegistrationDates(new Date("2026-08-28T12:00:00+09:00")),
    ["2026-09-30"],
  );
});

test("日程告知だけの回はWeb申込を開かない", () => {
  const now = new Date("2026-10-01T00:00:00+09:00");
  for (const date of [
    "2026-10-28",
    "2026-11-26",
    "2026-12-23",
    "2027-01-28",
    "2027-02-25",
    "2027-03-25",
    "2027-04-29",
    "2027-05-27",
  ]) {
    assert.equal(getRegistrationState(date, now), "draft");
  }
  assert.deepEqual(listOpenRegistrationDates(now), []);
});
