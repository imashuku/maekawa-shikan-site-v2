import assert from "node:assert/strict";
import test from "node:test";
import { REAL_EVENT_POLICIES } from "../src/lib/event-policy.ts";
import {
  formatSessionDate,
  formatRealSessionTime,
  getNextOnlineSession,
  getNextTaroboNight,
  getUpcomingTaroboNights,
  getNextRealSession,
  getUpcomingRealSessions,
  onlineSessions,
  realSessions,
} from "../src/lib/salon-schedule.ts";

test("全10回・すべて木曜日", () => {
  assert.equal(onlineSessions.length, 10);
  for (const session of onlineSessions) {
    assert.match(
      formatSessionDate(session.isoDate),
      /（木）$/,
      `${session.isoDate} が木曜ではない`,
    );
  }
});

test("表示用の日付を isoDate から組み立てる", () => {
  assert.equal(formatSessionDate("2026-08-13"), "2026/08/13（木）");
  assert.equal(formatSessionDate("2026-09-10"), "2026/09/10（木）");
});

test("開催当日は、その回を出し続ける", () => {
  assert.equal(
    getNextOnlineSession(new Date("2026-08-13T09:00:00+09:00"))?.number,
    3,
  );
  assert.equal(
    getNextOnlineSession(new Date("2026-08-13T23:59:59+09:00"))?.number,
    3,
  );
});

test("翌日0:00（JST）に次の回へ切り替わる", () => {
  const next = getNextOnlineSession(new Date("2026-08-14T00:00:00+09:00"));
  assert.equal(next?.number, 4);
  assert.equal(next?.isoDate, "2026-09-10");
  assert.equal(next?.title, "兄と弟が、国を二つに分けた日");
});

test("開催前は第1回", () => {
  assert.equal(
    getNextOnlineSession(new Date("2026-05-01T00:00:00+09:00"))?.number,
    1,
  );
});

test("全10回が終わったら null", () => {
  assert.equal(
    getNextOnlineSession(new Date("2027-03-11T23:59:59+09:00"))?.number,
    10,
  );
  assert.equal(getNextOnlineSession(new Date("2027-03-12T00:00:00+09:00")), null);
});

test("UTCのサーバで動かしても判定がずれない", () => {
  // 2026-08-13T15:00Z = 2026-08-14T00:00 JST
  assert.equal(
    getNextOnlineSession(new Date("2026-08-13T14:59:59Z"))?.number,
    3,
  );
  assert.equal(getNextOnlineSession(new Date("2026-08-13T15:00:00Z"))?.number, 4);
});

// --- リアルサロン ---

test("リアルも開催当日はその回、翌日0:00（JST）に次の回へ", () => {
  assert.equal(
    getNextRealSession(new Date("2026-08-27T23:59:59+09:00"))?.title,
    "深層編 第1回",
  );
  assert.equal(
    getNextRealSession(new Date("2026-08-28T00:00:00+09:00"))?.title,
    "深層編 第2回",
  );
});

test("リアルは日程を使い切ると null（＝サイトは「調整中」表示になる）", () => {
  assert.equal(
    getNextRealSession(new Date("2026-09-30T23:59:59+09:00"))?.isoDate,
    "2026-09-30",
  );
  assert.equal(
    getNextRealSession(new Date("2026-12-24T00:00:00+09:00"))?.isoDate,
    "2027-01-28",
  );
  assert.equal(getNextRealSession(new Date("2027-05-28T00:00:00+09:00")), null);
});

test("開催後は次の予定に切り替わり、終了済みの日程は一覧に残らない", () => {
  for (const [now, expected] of [
    ["2026-10-01T00:00:00+09:00", "2026-10-28"],
    ["2026-10-29T00:00:00+09:00", "2026-11-26"],
    ["2026-11-27T00:00:00+09:00", "2026-12-23"],
  ]) {
    assert.equal(getNextRealSession(new Date(now))?.isoDate, expected);
    assert.equal(getUpcomingRealSessions(new Date(now))[0]?.isoDate, expected);
  }
  assert.equal(getUpcomingRealSessions(new Date("2026-09-30T15:00:00Z")).length, 8);
});

test("確認した終了時刻・参加費を次回以降の講座へ表示する", () => {
  const next = getNextRealSession(new Date("2026-10-01T00:00:00+09:00"));
  assert.equal(formatRealSessionTime(next), "18:30〜21:00");
  const november = getNextRealSession(new Date("2026-10-29T00:00:00+09:00"));
  for (const session of getUpcomingRealSessions(new Date("2026-11-07T00:00:00+09:00"))) {
    if (session.isoDate !== "2026-11-26" && session.isoDate !== "2026-12-23") {
      continue;
    }
    assert.equal(formatRealSessionTime(session), "18:30〜21:00");
    assert.equal(session.feeYen, 2000);
    assert.equal(session.title, "近江をひもとく｜深層編");
  }
  assert.equal(next.venue, "太子ホール");
  assert.equal(next.capacity, 50);
  assert.notEqual(next.registrationViaLine, true);
  assert.equal(november.venue, "SATSUKI-RO");
  assert.equal(formatRealSessionTime(realSessions[0]), "18:30〜20:30");
});

test("リアルの日程と申込受付の日付がずれていない", () => {
  assert.deepEqual(
    realSessions.map((session) => session.isoDate),
    Object.keys(REAL_EVENT_POLICIES).sort(),
    "salon-schedule の realSessions と event-policy の REAL_EVENT_POLICIES を揃えること",
  );
});


test("太郎坊は開催翌日から次の夜へ切り替わり、過去の夜を募集しない", () => {
  assert.equal(getNextTaroboNight(new Date("2026-10-18T23:59:59+09:00"))?.number, "第一夜");
  assert.equal(getNextTaroboNight(new Date("2026-10-18T15:00:00Z"))?.number, "第二夜");
  assert.deepEqual(getUpcomingTaroboNights(new Date("2026-11-09T00:00:00+09:00")).map((night) => night.isoDate), ["2026-11-28"]);
});

test("太郎坊の最終夜が過ぎたら次回と紹介文の対象がなくなる", () => {
  assert.equal(getNextTaroboNight(new Date("2026-11-28T23:59:59+09:00"))?.number, "第三夜");
  assert.equal(getNextTaroboNight(new Date("2026-11-28T15:00:00Z")), null);
  assert.deepEqual(getUpcomingTaroboNights(new Date("2026-11-29T00:00:00+09:00")), []);
});
