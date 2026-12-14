#!/usr/bin/env node
// 1/31 講演会ページ（/events/tarobo-2027-01-31）の公開直前の自己点検。
// 使い方: node scripts/check-tarobo-lp-0131.mjs
// FAIL が1件でもあれば終了コード 1。
import { readFileSync } from "node:fs";
import { findDisplayProblems, renderTaroboLp } from "./render-tarobo-lp-0131.mjs";

const contentUrl = new URL("../src/content/tarobo-lecture-0131.ts", import.meta.url);
const pageUrl = new URL("../src/app/events/tarobo-2027-01-31/page.tsx", import.meta.url);
const c = await import(contentUrl.href);

const fails = [];
const notes = [];

// (a) フォームの回答用URL（https://docs.google.com/forms/d/e/<ID>/viewform の形だけ通す）
if (c.reservationFormUrl === "") {
  fails.push("回答用URLが未入力（src/content/tarobo-lecture-0131.ts の reservationFormUrl）");
} else if (!c.isValidReservationFormUrl(c.reservationFormUrl)) {
  fails.push(`回答用URLの形が不正（https://docs.google.com/forms/d/e/…/viewform の形ではない。編集用URL・回答一覧URL・例示の「…」入りの可能性）: ${c.reservationFormUrl}`);
}

// (b) 禁止語（テストと共通の定義：content の forbiddenWords / forbiddenPatterns）
//     対象は公開文だけ（content の公開定数・page.tsx の JSX 文字列・メタデータ・JSON-LD）。コメントは見ない。
const texts = {
  "page.tsx（JSXの文字列）": c.extractPageStrings(readFileSync(pageUrl, "utf8")).join("\n"),
};
for (const state of ["before", "open", "closed"]) {
  texts[`出力（${state}）`] = JSON.stringify({
    lecture: c.lecture, venue: c.venue, venueAddress: c.venueAddress, sessions: c.sessions, copy: c.copy, faqs: c.faqs, access: c.access,
    metaTitle: c.metaTitle, description: c.getMetaDescription(c.showDoorsOpen),
    jsonLd: c.buildEventJsonLd({ siteUrl: "https://maekawashikan.jp", state, showDoors: c.showDoorsOpen }),
  });
}
for (const [name, text] of Object.entries(texts)) {
  for (const word of c.findForbidden(text)) fails.push(`${name} に「${word}」がある`);
}

// (c) 実際に描画した結果（3状態 × いまの設定）を検査する。描画のしくみはテストと共用。
//     描画後の文字列を見るので、{'定員'} のような式経由の文字や「30席」も拾う。
//     showDoorsOpen=false のときは、13:00／18:00・「開場」・doorTime が描画HTML・メタデータ・JSON-LD に無いことも確かめる。
const hasForm = c.shouldShowFormButton(c.reservationFormUrl);
for (const state of ["before", "open", "closed"]) {
  const opts = { state, hasForm, showDoors: c.showDoorsOpen, formUrl: c.reservationFormUrl };
  const out = await renderTaroboLp(opts);
  for (const problem of findDisplayProblems(out, opts)) fails.push(`描画（${state}）: ${problem}`);
}

// (d) 開場時刻
if (!c.showDoorsOpen) {
  notes.push("showDoorsOpen=false（開場時刻は非表示）。前川さんに開場時刻の確認が済めば true に。");
} else {
  notes.push(`showDoorsOpen=true（開場 昼${c.doorsOpen.day}／夜${c.doorsOpen.night} を表示）。前川さんの確認済みか、念のため確認。`);
}

// (e) 現在の状態とフォームの表示
const state = c.getApplicationState(new Date());
const label = { before: "受付開始前（申込ボタンは出ない）", open: "受付中", closed: "受付終了" }[state];
notes.push(`現在の状態: ${state}｜${label}（受付 ${c.applicationOpensAt} 〜 ${c.applicationClosesAt}）`);
const blocks = c.getVisibleBlocks(state, c.shouldShowFormButton());
const formLabel = state !== "open" ? "非表示（受付期間外）" : blocks.formButton ? "表示" : "非表示（準備中の文を表示）";
notes.push(`フォームボタン: ${formLabel}`);

console.log("== /events/tarobo-2027-01-31 公開前点検 ==");
for (const n of notes) console.log(`注意  ${n}`);
for (const f of fails) console.log(`FAIL  ${f}`);
console.log(fails.length ? `\n結果: FAIL ${fails.length}件` : "\n結果: PASS");
process.exit(fails.length ? 1 : 0);
