// 1/31 講演会ページ（/events/tarobo-2027-01-31）を、メモリ上で実際に描画するための共通ヘルパー。
// tests/tarobo-lecture-0131.test.mjs と scripts/check-tarobo-lp-0131.mjs が使う。
//
// しくみ：
//   page.tsx・content・JsonLd を typescript の transpileModule でメモリ上の JS に変換し、
//   data: URL のモジュールとして import して、react-dom/server の renderToStaticMarkup で描画する。
//   ファイルへの書き出しはしない。
// 差し替え（スタブ）：next/link・OptimizedImage・Breadcrumbs・@/lib/metadata は、
//   Next.js の実行環境なしで描画するため、同じ props を受けて素の HTML を出す最小の部品に置き換える。
//   content の reservationFormUrl・showDoorsOpen・getApplicationState は、指定した値に上書きする。
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { pathToFileURL } from "node:url";
import ts from "typescript";
import { renderToStaticMarkup } from "react-dom/server";

const require = createRequire(import.meta.url);
const reactUrl = pathToFileURL(require.resolve("react")).href;
const React = require("react");

const fileUrl = (path) => new URL(`../${path}`, import.meta.url);
export const pageFile = fileUrl("src/app/events/tarobo-2027-01-31/page.tsx");
export const contentFile = fileUrl("src/content/tarobo-lecture-0131.ts");
const jsonLdFile = fileUrl("src/app/components/JsonLd.tsx");

export const SITE_URL = "https://maekawashikan.jp";
/** テスト用の、形として正しい回答用URL（実在のフォームではない） */
export const SAMPLE_FORM_URL = "https://docs.google.com/forms/d/e/1FAIpQLSsampleForTest/viewform";

const toDataUrl = (code) => `data:text/javascript;base64,${Buffer.from(code).toString("base64")}`;

function transpile(source, fileName) {
  const { outputText } = ts.transpileModule(source, {
    fileName,
    compilerOptions: {
      module: ts.ModuleKind.ESNext,
      target: ts.ScriptTarget.ES2022,
      jsx: ts.JsxEmit.React,
      jsxFactory: "React.createElement",
      jsxFragmentFactory: "React.Fragment",
    },
  });
  const usesJsx = fileName.endsWith(".tsx");
  return usesJsx ? `import React from ${JSON.stringify(reactUrl)};\n${outputText}` : outputText;
}

/** import 先の名前を、data: URL に付け替える（対応表に無い import が残っていたら止める） */
function relink(code, map) {
  return code.replace(/(\bfrom\s*|\bimport\s*)(["'])([^"']+)\2/g, (whole, head, quote, spec) => {
    if (spec.startsWith("data:") || spec.startsWith("file:")) return whole;
    if (!(spec in map)) throw new Error(`描画ヘルパーに未対応の import: ${spec}`);
    return `${head}${JSON.stringify(map[spec])}`;
  });
}

const stub = (body) => toDataUrl(`import React from ${JSON.stringify(reactUrl)};\n${body}`);

const stubs = {
  "next/link": stub(`export default function Link({ href, children, prefetch, ...rest }) {
  return React.createElement("a", { href: typeof href === "string" ? href : String(href), ...rest }, children);
}`),
  "@/app/components/OptimizedImage": stub(`export default function OptimizedImage({ src, alt, className, width, height }) {
  return React.createElement("img", { src, alt, className, width, height });
}`),
  "@/app/components/Breadcrumbs": stub(`export default function Breadcrumbs({ items }) {
  return React.createElement("nav", { "aria-label": "パンくず" },
    items.map((item) => React.createElement("a", { key: item.path, href: item.path }, item.name)));
}`),
  "@/lib/metadata": stub(`export const SITE_URL = ${JSON.stringify(SITE_URL)};
export function buildMetadata({ title, description, path }) {
  return { title, description, alternates: { canonical: path }, openGraph: { title, description, url: path }, twitter: { title, description } };
}`),
};

/**
 * ページを1通り描画する。
 * @param {object} o
 * @param {"before"|"open"|"closed"} o.state
 * @param {string} o.formUrl reservationFormUrl に入れる値
 * @param {boolean} o.showDoors showDoorsOpen に入れる値
 * @param {(src: string) => string} [o.pageTransform] page.tsx のソースをメモリ上で書き換える（検査が効くかの確認用）
 * @param {(src: string) => string} [o.contentTransform] content のソースをメモリ上で書き換える
 */
export async function renderTaroboLp({ state, formUrl, showDoors, pageTransform = (s) => s, contentTransform = (s) => s }) {
  const contentSrc = contentTransform(readFileSync(contentFile, "utf8"));
  const contentUrl = toDataUrl(transpile(contentSrc, "tarobo-lecture-0131.ts"));
  const contentOverride = toDataUrl(`export * from ${JSON.stringify(contentUrl)};
export const reservationFormUrl = ${JSON.stringify(formUrl)};
export const showDoorsOpen = ${JSON.stringify(showDoors)};
export function getApplicationState() { return ${JSON.stringify(state)}; }`);
  const jsonLdUrl = toDataUrl(transpile(readFileSync(jsonLdFile, "utf8"), "JsonLd.tsx"));

  const pageJs = relink(transpile(pageTransform(readFileSync(pageFile, "utf8")), "page.tsx"), {
    ...stubs,
    "@/app/components/JsonLd": jsonLdUrl,
    "@/content/tarobo-lecture-0131": contentOverride,
  });
  const page = await import(toDataUrl(pageJs));
  const content = await import(contentUrl);

  const html = renderToStaticMarkup(React.createElement(page.default));
  const metadata = page.generateMetadata();
  const jsonLd = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1]));
  return { html, metadata, jsonLd, content };
}

/** 12通り（受付状態3 × フォームURLあり/なし × 開場表示あり/なし） */
export function allCases() {
  const out = [];
  for (const state of ["before", "open", "closed"]) {
    for (const hasForm of [false, true]) {
      for (const showDoors of [false, true]) out.push({ state, hasForm, showDoors, formUrl: hasForm ? SAMPLE_FORM_URL : "" });
    }
  }
  return out;
}

const count = (text, needle) => text.split(needle).length - 1;

/** 描画結果に出てはいけないものを探す（禁止語・showDoors=false のときの開場時刻） */
export function findProblemsInOutput({ html, metadata, jsonLd, content }, { showDoors }) {
  const problems = [];
  const outputs = { "描画HTML": html, "メタデータ": JSON.stringify(metadata), "JSON-LD": JSON.stringify(jsonLd) };
  for (const [name, text] of Object.entries(outputs)) {
    for (const word of content.findForbidden(text)) problems.push(`${name} に禁止語「${word}」`);
    if (!showDoors) {
      for (const t of [content.doorsOpen.day, content.doorsOpen.night, "開場", "doorTime"]) {
        if (text.includes(t)) problems.push(`開場表示OFFなのに ${name} に「${t}」`);
      }
    }
  }
  return problems;
}

/** リンク先の検査：#アンカーは参照先 id が描画HTMLに実在、それ以外は正しい形のURL */
export function findLinkProblems({ html, jsonLd, content }) {
  const problems = [];
  const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
  const hrefs = [...html.matchAll(/\shref="([^"]*)"/g)].map((m) => m[1].replace(/&amp;/g, "&"));
  for (const href of hrefs) {
    if (href.startsWith("#")) {
      if (!ids.has(href.slice(1))) problems.push(`リンク ${href || "(空)"} の参照先 id が無い`);
    } else if (href.startsWith("/")) {
      if (href.startsWith("//")) problems.push(`不正なリンク ${href}`);
    } else if (href.startsWith("tel:")) {
      if (href !== content.phoneHref) problems.push(`電話リンクが想定外 ${href}`);
    } else {
      let url;
      try { url = new URL(href); } catch { problems.push(`不正なリンク「${href}」`); continue; }
      if (url.protocol !== "https:") problems.push(`https ではないリンク ${href}`);
      if (url.hostname === "docs.google.com" && !content.isValidReservationFormUrl(href)) problems.push(`フォームURLの形が不正 ${href}`);
    }
  }
  for (const event of jsonLd) {
    const offerUrl = event.offers?.url;
    if (offerUrl && !ids.has(new URL(offerUrl).hash.slice(1))) problems.push(`JSON-LD offers.url ${offerUrl} の参照先 id が無い`);
  }
  return problems;
}

/** 状態・フォーム有無・開場表示ごとに、画面に出るべきもの／出てはいけないものを確かめる */
export function findDisplayProblems({ html, metadata, jsonLd, content }, { state, hasForm, showDoors, formUrl }) {
  const p = [];
  const line = count(html, `href="${content.lineUrl}"`);
  const form = hasForm ? count(html, `href="${formUrl.replace(/&/g, "&amp;")}"`) : count(html, "docs.google.com");
  const tel = count(html, 'href="tel:');
  const phoneShown = count(html, content.phoneDisplay);
  const preparing = html.includes(content.copy.formPreparing);
  const offers = jsonLd.filter((e) => e["@type"] === "Event" && "offers" in e).length;

  if (state === "before") {
    if (line || form || tel) p.push(`before: LINE ${line}・フォーム ${form}・電話 ${tel} 件のリンクがある（すべて0のはず）`);
    if (phoneShown) p.push(`before: 電話番号の表示が ${phoneShown} 件（0のはず）`);
    if (!html.includes(content.copy.opensNotice)) p.push("before: 受付開始日の案内が無い");
  }
  if (state === "open") {
    if (line < 1) p.push("open: LINEの申込ボタンが無い");
    if (hasForm && form !== 1) p.push(`open+フォームあり: フォームボタンが ${form} 件（1件のはず）`);
    if (hasForm && preparing) p.push("open+フォームあり: 準備中の文が出ている");
    if (!hasForm && form !== 0) p.push(`open+フォームなし: フォームへのリンクが ${form} 件`);
    if (!hasForm && !preparing) p.push("open+フォームなし: 準備中の文が無い");
  }
  if (state === "closed") {
    if (line || form) p.push(`closed: 新規申込のボタンがある（LINE ${line}・フォーム ${form}）`);
    if (!html.includes(content.copy.closedNotice)) p.push("closed: 受付終了の文が無い");
  }
  if (state !== "before") {
    // 電話番号は「申し込みのしかた」欄の1か所だけ（リンク1件・表示1件）
    if (tel !== 1) p.push(`${state}: 電話リンクが ${tel} 件（1件のはず）`);
    if (phoneShown !== 1) p.push(`${state}: 電話番号の表示が ${phoneShown} 件（1件のはず）`);
    const applyStart = html.indexOf('id="apply"');
    const applyEnd = html.indexOf('id="access-title"');
    const telAt = html.indexOf('href="tel:');
    if (telAt !== -1 && !(applyStart !== -1 && telAt > applyStart && telAt < applyEnd)) p.push(`${state}: 電話リンクが申込欄の外にある`);
    if (state === "open" && !html.includes(content.copy.phoneLead)) p.push("open: 電話の前置きが無い");
  }
  if (state !== "open" && preparing) p.push(`${state}: 受付期間外なのに準備中の文が出ている`);
  if (offers !== (state === "open" ? 2 : 0)) p.push(`${state}: JSON-LD の offers が ${offers} 件`);
  if (jsonLd.filter((e) => e["@type"] === "Event").length !== 2) p.push("JSON-LD の Event が2件ではない");

  if (showDoors) {
    for (const t of [content.doorsOpen.day, content.doorsOpen.night]) {
      if (!html.includes(t)) p.push(`開場表示ONなのに描画HTMLに ${t} が無い`);
      if (!String(metadata.description).includes(t)) p.push(`開場表示ONなのにメタデータに ${t} が無い`);
    }
    if (!jsonLd.every((e) => e["@type"] !== "Event" || e.doorTime)) p.push("開場表示ONなのに JSON-LD に doorTime が無い");
  }
  return [...p, ...findProblemsInOutput({ html, metadata, jsonLd, content }, { showDoors }), ...findLinkProblems({ html, jsonLd, content })];
}
