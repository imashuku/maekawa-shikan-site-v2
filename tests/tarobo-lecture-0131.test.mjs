import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import * as content from "../src/content/tarobo-lecture-0131.ts";
import {
  SAMPLE_FORM_URL,
  allCases,
  findDisplayProblems,
  findLinkProblems,
  findProblemsInOutput,
  renderTaroboLp,
} from "../scripts/render-tarobo-lp-0131.mjs";

const {
  applicationClosesAt,
  applicationOpensAt,
  buildEventJsonLd,
  copy,
  doorsOpen,
  extractPageStrings,
  faqs,
  findForbidden,
  getApplicationState,
  getApplyCopy,
  getMetaDescription,
  getScheduleRows,
  getVisibleBlocks,
  isValidReservationFormUrl,
  isoDate,
  lecture,
  lineUrl,
  metaTitle,
  pagePath,
  phoneDisplay,
  phoneHref,
  sessions,
  shouldShowFormButton,
  venue,
  venueAddress,
  access,
} = content;

const pageSource = readFileSync(new URL("../src/app/events/tarobo-2027-01-31/page.tsx", import.meta.url), "utf8");
const pageStrings = extractPageStrings(pageSource);

const WEEKDAY = ["日", "月", "火", "水", "木", "金", "土"];
const weekdayJst = (ymd) => WEEKDAY[new Date(`${ymd}T12:00:00+09:00`).getUTCDay()];

/** 公開文として画面・メタデータ・JSON-LDに出るもの全部を1本の文字列にする */
function publicOutput({ state, showDoors }) {
  return JSON.stringify({
    lecture, venue, venueAddress, sessions, copy, faqs, access, metaTitle,
    rows: getScheduleRows(showDoors),
    description: getMetaDescription(showDoors),
    jsonLd: buildEventJsonLd({ siteUrl: "https://maekawashikan.jp", state, showDoors }),
  });
}

test("開催日・締切・受付開始の曜日がカレンダーと一致する", () => {
  assert.equal(isoDate, "2027-01-31");
  assert.equal(weekdayJst("2027-01-31"), "日");
  assert.equal(weekdayJst("2027-01-30"), "土");
  assert.equal(weekdayJst("2026-12-14"), "月");
  assert.equal(lecture.dateLabel, "2027年1月31日（日）");
  assert.equal(lecture.closesLabel, "2027年1月30日（土）");
  assert.equal(lecture.opensLabel, "2026年12月14日（月）");
  assert.equal(applicationOpensAt, "2026-12-14T00:00:00+09:00");
  assert.equal(applicationClosesAt, "2027-01-30T23:59:59+09:00");
});

test("昼の部・夜の部の時刻、会場、主催、語り手が確定事項どおり", () => {
  assert.deepEqual(sessions.map((s) => [s.label, s.start, s.end]), [["昼の部", "13:30", "15:30"], ["夜の部", "18:30", "20:30"]]);
  assert.equal(venue.name, "太郎坊宮 参集殿");
  assert.equal(venueAddress, "滋賀県東近江市小脇町2247番地");
  assert.equal(lecture.organizer, "前川史観研究所");
  assert.equal(lecture.speaker, "前川 真司");
  assert.match(lecture.feeLabel, /参加無料/);
});

test("URL・電話番号が正しい", () => {
  assert.equal(pagePath, "/events/tarobo-2027-01-31");
  assert.equal(lineUrl, "https://lin.ee/KY9xx1E");
  assert.equal(phoneDisplay, "080-3204-0317");
  assert.equal(phoneHref, "tel:08032040317");
  assert.ok(copy.pageUrlNotice.includes("https://maekawashikan.jp/events/tarobo-2027-01-31"));
});

test("公開文（content の公開定数・page.tsx の JSX 文字列・メタデータ・JSON-LD）に禁止語が無い", () => {
  for (const state of ["before", "open", "closed"]) {
    for (const showDoors of [false, true]) {
      const hits = findForbidden(publicOutput({ state, showDoors }));
      assert.deepEqual(hits, [], `${state}/${showDoors}: ${hits.join("・")}`);
    }
  }
  const hits = findForbidden(pageStrings.join("\n"));
  assert.deepEqual(hits, [], `page.tsx: ${hits.join("・")}`);
});

test("禁止語の判定：人数の形は検出し、「参加人数」は誤検知しない", () => {
  assert.deepEqual(findForbidden("参加人数（ご本人を含む）"), []);
  assert.deepEqual(findForbidden("30名まで"), ["30名"]);
  assert.deepEqual(findForbidden("３０名"), ["３０名"]);
  assert.deepEqual(findForbidden("30席"), ["30席"]);
  for (const word of ["info@maekawashikan.jp", "駅から徒歩", "当日受付あり", "夜間は暗い", "先着順", "定員"]) {
    assert.ok(findForbidden(word).length > 0, word);
  }
});

test("page.tsx の公開文の抽出はコメントを含めない", () => {
  const strings = extractPageStrings('// 定員\n{/* 徒歩 */}\n<p className="a">本文</p>');
  assert.deepEqual(strings, ["a", "本文"]);
});

test("公開文に当日受付の可否を書かない（「事前申込制です。」だけ）", () => {
  const sameDay = faqs.find((f) => f.question.includes("当日"));
  assert.equal(sameDay.answer, "事前申込制です。");
  const text = publicOutput({ state: "open", showDoors: false });
  assert.ok(!text.includes("当日受付"));
  assert.ok(!text.includes("info@"), "問い合わせメールは出さない");
});

test("showDoorsOpen=false のとき、開場時刻はどこにも出ない", () => {
  const text = publicOutput({ state: "open", showDoors: false });
  assert.ok(!text.includes(doorsOpen.day));
  assert.ok(!text.includes(doorsOpen.night));
  assert.ok(!text.includes("開場"));
  assert.ok(!text.includes("doorTime"));
  for (const row of getScheduleRows(false)) assert.ok(!("doorsOpen" in row));
});

test("showDoorsOpen=true にすると、表・メタデータ・JSON-LDに開場時刻が出る", () => {
  const rows = getScheduleRows(true);
  assert.deepEqual(rows.map((r) => r.doorsOpen), ["13:00", "18:00"]);
  assert.match(getMetaDescription(true), /開場13:00/);
  const events = buildEventJsonLd({ siteUrl: "https://maekawashikan.jp", state: "open", showDoors: true });
  assert.deepEqual(events.map((e) => e.doorTime), ["2027-01-31T13:00:00+09:00", "2027-01-31T18:00:00+09:00"]);
});

test("申し込み状態の境界（before / open / closed）", () => {
  assert.equal(getApplicationState(new Date("2026-12-13T23:59:59+09:00")), "before");
  assert.equal(getApplicationState(new Date("2026-12-14T00:00:00+09:00")), "open");
  assert.equal(getApplicationState(new Date("2027-01-30T23:59:59+09:00")), "open");
  assert.equal(getApplicationState(new Date("2027-01-30T23:59:59.999+09:00")), "open");
  assert.equal(getApplicationState(new Date("2027-01-31T00:00:00+09:00")), "closed");
  assert.equal(getApplicationState(new Date("2026-12-14T12:00:00+09:00")), "open");
});

test("JSON-LD は昼・夜の2件で、offers は open のときだけ付く", () => {
  for (const state of ["before", "open", "closed"]) {
    const events = buildEventJsonLd({ siteUrl: "https://maekawashikan.jp", state, showDoors: false });
    assert.equal(events.length, 2);
    for (const event of events) {
      assert.equal(event["@type"], "Event");
      assert.equal(event.isAccessibleForFree, true);
      assert.equal(event.organizer.name, "前川史観研究所");
      assert.equal(event.performer.name, "前川真司");
      assert.equal(event.location.name, "太郎坊宮 参集殿");
      assert.equal("offers" in event, state === "open", `${state}: offers`);
    }
    assert.deepEqual(events.map((e) => e.startDate), ["2027-01-31T13:30:00+09:00", "2027-01-31T18:30:00+09:00"]);
    assert.deepEqual(events.map((e) => e.endDate), ["2027-01-31T15:30:00+09:00", "2027-01-31T20:30:00+09:00"]);
  }
});

test("reservationFormUrl が空・不正のときはフォームボタンを出さない", () => {
  assert.equal(shouldShowFormButton(""), false);
  assert.equal(shouldShowFormButton("#"), false);
  assert.equal(shouldShowFormButton("https://example.com/forms/x"), false);
  assert.equal(shouldShowFormButton("http://docs.google.com/forms/d/e/abc/viewform"), false);
  assert.equal(shouldShowFormButton("https://docs.google.com/forms/d/abc/edit"), false);
  assert.equal(shouldShowFormButton("https://docs.google.com/forms/d/e/1FAIpQLSabc/viewform"), true);
  assert.equal(copy.formPreparing, "フォームでの受付は準備中です。LINEまたはお電話でお申し込みください。");
});

test("フォームURLの厳密な判定（回答用 viewform だけ通す）", () => {
  const cases = [
    ["https://docs.google.com/forms/", false],
    ["https://docs.google.com/forms/d/test/edit/", false],
    ["https://docs.google.com/forms/d/test/responses", false],
    ["https://docs.google.com/forms/d/e/…/viewform", false],
    ["https://docs.google.com/forms/d/e/abc/viewform?usp=sf_link", true],
  ];
  for (const [url, expected] of cases) assert.equal(isValidReservationFormUrl(url), expected, url);
  assert.equal(isValidReservationFormUrl("https://docs.google.com/forms/d/e/1FAIpQLS_a-b/viewform/"), true);
  assert.equal(isValidReservationFormUrl("https://docs.google.com.example.com/forms/d/e/abc/viewform"), false);
});

test("メタデータの説明文は申込方法を書かない（日時・会場・無料・事前申込制まで）", () => {
  for (const showDoors of [false, true]) {
    const d = getMetaDescription(showDoors);
    assert.ok(!/LINE|フォーム|電話/.test(d), d);
    assert.ok(d.endsWith(`${lecture.feeLabel}。`), d);
  }
});

test("状態×フォーム有無の6通りで、出すブロックが正しい", () => {
  const expected = {
    before: { lineButton: false, phoneLinks: false, offers: false },
    open: { lineButton: true, phoneLinks: true, offers: true },
    closed: { lineButton: false, phoneLinks: true, offers: false },
  };
  for (const state of ["before", "open", "closed"]) {
    for (const showForm of [false, true]) {
      const b = getVisibleBlocks(state, showForm);
      const label = `${state}/form=${showForm}`;
      assert.equal(b.lineButton, expected[state].lineButton, `${label} lineButton`);
      assert.equal(b.phoneLinks, expected[state].phoneLinks, `${label} phoneLinks`);
      assert.equal(b.offers, expected[state].offers, `${label} offers`);
      assert.equal(b.formButton, state === "open" && showForm, `${label} formButton`);
      assert.equal(b.formPreparing, state === "open" && !showForm, `${label} formPreparing`);
      const events = buildEventJsonLd({ siteUrl: "https://maekawashikan.jp", state, showDoors: false });
      for (const e of events) assert.equal("offers" in e, b.offers, `${label} JSON-LD offers`);
    }
  }
});

test("フォーム準備中は、申込欄の案内文からフォームを外す", () => {
  assert.deepEqual(getApplyCopy(false), {
    noLineLink: "LINEを使わない方はこちら",
    oneMethod: copy.oneMethodPhoneOnly,
  });
  assert.match(copy.oneMethodPhoneOnly, /LINE・お電話の、どちらか一つ/);
  assert.ok(!copy.oneMethodPhoneOnly.includes("フォーム"));
  assert.deepEqual(getApplyCopy(true), { noLineLink: copy.noLineLink, oneMethod: copy.oneMethod });
});

test("page.tsx は状態判定を getVisibleBlocks / getApplyCopy に任せている", () => {
  assert.match(pageSource, /getVisibleBlocks\(state, showForm\)/);
  assert.match(pageSource, /getApplyCopy\(showForm\)/);
  for (const key of ["lineButton", "formButton", "formPreparing", "phoneLinks"]) assert.ok(pageSource.includes(`blocks.${key}`), key);
  assert.ok(!pageSource.includes("{copy.oneMethod}"));
  assert.ok(!pageSource.includes("{copy.noLineLink}"));
});

test("受付状態はリクエストごとに判定する（force-dynamic、revalidate なし）", () => {
  assert.match(pageSource, /export const dynamic = "force-dynamic"/);
  assert.ok(!/export const revalidate/.test(pageSource));
});

// ------------------------------------------------------------
// 実描画テスト：page.tsx を 12通り（状態3 × フォームURLあり/なし × 開場表示あり/なし）で描画して検査する。
// 描画のしくみと検査項目は scripts/render-tarobo-lp-0131.mjs（点検スクリプトと共用）。
// ------------------------------------------------------------

const rendered = await Promise.all(allCases().map(async (c) => ({ c, out: await renderTaroboLp(c) })));
const caseLabel = ({ state, hasForm, showDoors }) => `${state}/フォーム${hasForm ? "あり" : "なし"}/開場${showDoors ? "表示" : "非表示"}`;

test("実描画12通り：状態・フォーム・開場表示ごとの出し分け、禁止語、リンク先がすべて正しい", () => {
  assert.equal(rendered.length, 12);
  for (const { c, out } of rendered) {
    const problems = findDisplayProblems(out, c);
    assert.deepEqual(problems, [], `${caseLabel(c)}: ${problems.join(" / ")}`);
  }
});

test("実描画：before はLINE・フォーム・電話のリンクが0、closed は新規申込ボタンが0", () => {
  for (const { c, out } of rendered) {
    const n = (needle) => out.html.split(needle).length - 1;
    if (c.state === "before") assert.deepEqual([n(lineUrl), n("docs.google.com"), n('href="tel:')], [0, 0, 0], caseLabel(c));
    if (c.state === "closed") assert.deepEqual([n(lineUrl), n("docs.google.com"), n(copy.formButton)], [0, 0, 0], caseLabel(c));
    if (c.state === "open") {
      assert.equal(n(`href="${SAMPLE_FORM_URL}"`), c.hasForm ? 1 : 0, caseLabel(c));
      assert.equal(out.html.includes(copy.formPreparing), !c.hasForm, caseLabel(c));
    }
  }
});

test("実描画：電話番号は申込欄の1か所だけ（受付中・締切後はリンク1件・表示1件、受付前は0件）", () => {
  for (const { c, out } of rendered) {
    const n = (needle) => out.html.split(needle).length - 1;
    const expected = c.state === "before" ? 0 : 1;
    assert.equal(n('href="tel:'), expected, `${caseLabel(c)} tel:`);
    assert.equal(n(phoneDisplay), expected, `${caseLabel(c)} 表示`);
    assert.ok(!JSON.stringify(out.jsonLd).includes("telephone"), `${caseLabel(c)} JSON-LD telephone`);
    assert.ok(!JSON.stringify(out.metadata).includes(phoneDisplay), `${caseLabel(c)} metadata`);
    if (c.state === "open") assert.ok(out.html.includes(copy.phoneLead), `${caseLabel(c)} 前置き`);
  }
  assert.ok(!faqs.some((f) => "phone" in f));
  assert.ok(!Object.values(copy).some((v) => typeof v === "string" && v.includes(phoneDisplay)));
});

test("実描画：generateMetadata と JSON-LD も、開場表示と offers の出し分けが正しい", () => {
  for (const { c, out } of rendered) {
    const meta = JSON.stringify(out.metadata);
    assert.equal(out.metadata.title, metaTitle);
    assert.equal(out.metadata.alternates.canonical, pagePath);
    assert.equal(meta.includes("13:00") || meta.includes("開場"), c.showDoors, `${caseLabel(c)} metadata`);
    const events = out.jsonLd.filter((e) => e["@type"] === "Event");
    assert.equal(events.length, 2);
    for (const e of events) {
      assert.equal("offers" in e, c.state === "open", `${caseLabel(c)} offers`);
      assert.equal("doorTime" in e, c.showDoors, `${caseLabel(c)} doorTime`);
    }
  }
});

test("リンク検査は、参照先の無いアンカー・空や # だけのリンク・不正URLを検出する", () => {
  const base = rendered.find(({ c }) => c.state === "open" && c.hasForm).out;
  const withLink = (href) => ({ ...base, html: `${base.html}<a href="${href}">x</a>` });
  assert.deepEqual(findLinkProblems(base), []);
  for (const bad of ["#", "", "#nowhere", "javascript:void(0)", "http://example.com/", "https://docs.google.com/forms/d/abc/edit", "tel:0000"]) {
    assert.ok(findLinkProblems(withLink(bad)).length > 0, `「${bad}」を検出しない`);
  }
});

test("描画後の検査は、式経由の禁止語と開場時刻も拾う", async () => {
  const c = { state: "open", hasForm: true, showDoors: false, formUrl: SAMPLE_FORM_URL };
  const inject = (jsx) => (src) => src.replace("<p className=\"mt-5 leading-8\">{lecture.everyone}</p>", `<p className="mt-5 leading-8">{lecture.everyone}${jsx}</p>`);
  for (const [jsx, expected] of [["{'定員'}", "定員"], ["徒歩{1}分", "徒歩"], ["30席", "30席"], ["開場13:00／18:00", "13:00"]]) {
    const out = await renderTaroboLp({ ...c, pageTransform: inject(jsx) });
    const problems = findProblemsInOutput(out, c).join(" / ");
    assert.ok(problems.includes(expected), `${jsx} を検出しない: ${problems}`);
  }
});

test("showDoorsOpen=false のとき、page.tsx の JSX に開場時刻が直書きされていない", () => {
  for (const time of [doorsOpen.day, doorsOpen.night]) {
    assert.ok(!pageStrings.some((s) => s.includes(time)), `${time} が page.tsx の公開文に直書きされている`);
    assert.ok(!pageSource.includes(time), `${time} が page.tsx のソースにある`);
  }
});

test("トップの案内：夜の部の終了（2027-01-31 20:30）までは出し、終了後は出さない", () => {
  assert.equal(content.lectureEndsAt, "2027-01-31T20:30:00+09:00");
  assert.equal(content.isLectureOver(new Date("2026-12-14T00:00:00+09:00")), false);
  assert.equal(content.isLectureOver(new Date("2027-01-31T20:29:59+09:00")), false);
  assert.equal(content.isLectureOver(new Date("2027-01-31T20:30:00+09:00")), true);
  assert.equal(content.isLectureOver(new Date("2027-02-01T00:00:00+09:00")), true);
});

test("サイトマップに 1/31 講演会ページが載る", () => {
  const source = readFileSync(new URL("../src/app/sitemap.ts", import.meta.url), "utf8");
  assert.match(source, /pagePath as tarobo0131Path/);
  assert.match(source, /^\s*tarobo0131Path,$/m);
  assert.equal(content.pagePath, "/events/tarobo-2027-01-31");
});

test("実際の sitemap() の出力に /events/tarobo-2027-01-31 がちょうど1件ある", async () => {
  // sitemap.ts は "@/…" と拡張子なしの相対 import を使うので、このテストのプロセスだけで解決規則を足す
  const { registerHooks } = await import("node:module");
  const { existsSync } = await import("node:fs");
  const { fileURLToPath, pathToFileURL } = await import("node:url");
  const srcDir = fileURLToPath(new URL("../src/", import.meta.url));
  const hooks = registerHooks({
    resolve(spec, ctx, next) {
      let s = spec;
      if (s.startsWith("@/")) s = pathToFileURL(srcDir + s.slice(2)).href;
      else if ((s.startsWith("./") || s.startsWith("../")) && ctx.parentURL) s = new URL(s, ctx.parentURL).href;
      if (s.startsWith("file:")) {
        const p = fileURLToPath(s);
        if (/\.\w+$/.test(p) && existsSync(p)) return next(pathToFileURL(p).href, ctx);
        for (const ext of [".ts", ".tsx", "/index.ts"]) if (existsSync(p + ext)) return next(pathToFileURL(p + ext).href, ctx);
      }
      return next(spec, ctx);
    },
  });
  try {
    const { default: sitemap } = await import(new URL("../src/app/sitemap.ts", import.meta.url).href);
    const paths = sitemap().map((entry) => new URL(entry.url).pathname);
    assert.equal(paths.filter((p) => p === "/events/tarobo-2027-01-31").length, 1, paths.join("\n"));
  } finally {
    hooks.deregister();
  }
});
