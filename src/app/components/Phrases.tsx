import type React from "react";

/**
 * 見出しを句の塊ごとに折り返す（B9/K1）。各塊は行に収まる限り途中で折れない（.nobr = inline-block）。
 * 塊が行より長いときだけ塊の中で折れるので、狭い幅でもはみ出さない（nowrap にはしない）。
 * 空白はそのまま空白として残し、「、」の直後は <wbr> で折り返し位置にする。
 * auto-phrase が効かないブラウザ（Safari など）でも「総集／編」のような語の途中の改行を防ぐ。
 * 空白と「、」で区切る点は、1/31 講演会ページ（src/app/events/tarobo-2027-01-31/page.tsx）内の Phrases と同じ。
 * ただし実装は同じではない。あちらの塊は inline-block＋whitespace-nowrap（塊の中では折れない）で、
 * parts 指定もない（あちらは点検スクリプトがメモリ上で描画するため、この部品を import していない）。
 */
export default function Phrases({ text, parts }: { text?: string; parts?: readonly string[] }) {
  const nodes: React.ReactNode[] = [];
  // parts を渡したときは、その区切りどおりに塊にする（長い句を、辞書に頼らず確実に区切りたい見出し用）
  if (parts) {
    parts.forEach((part, i) => {
      if (i > 0) nodes.push(<wbr key={`w${i}`} />);
      nodes.push(<span key={`p${i}`} className="nobr">{part}</span>);
    });
    return <>{nodes}</>;
  }
  if (!text) return null;
  splitPhrases(text, nodes);
  return <>{nodes}</>;
}

/**
 * 本文の中で、辞書や文節改行（auto-phrase）が途中で折ってしまう固有名詞・定型句を
 * ひと塊（.nobr = inline-block）にして守る（B9/K1）。文言は変えない。
 * 塊が行より長いときは inline-block の中で折れるので、狭い幅でもはみ出さない。
 */
const KEEP = [
  "ショッピングプラザアピア",
  "4階会議室",
  "見取り図",
  "返信をもって",
  "参加確定となります",
  "参加方法",
  "平家にまつわる",
  "親王にまつわる",
  "惟喬親王にまつわる",
  "惟喬親王",
  "全10回パス",
  "日本経済の深層",
  "八日市町12-12",
] as const;
const KEEP_RE = new RegExp(`(${[...KEEP].sort((a, b) => b.length - a.length).join("|")})`);

export function Keep({ text }: { text: string }) {
  return (
    <>
      {text.split(KEEP_RE).map((part, i) =>
        i % 2 === 1 ? <span key={i} className="nobr">{part}</span> : part,
      )}
    </>
  );
}

function splitPhrases(text: string, nodes: React.ReactNode[]) {
  text.split(/(\s+)/).forEach((chunk, i) => {
    if (!chunk) return;
    if (/^\s+$/.test(chunk)) { nodes.push(" "); return; }
    chunk.split(/(?<=、)/).forEach((part, j) => {
      if (j > 0) nodes.push(<wbr key={`w${i}-${j}`} />);
      nodes.push(<span key={`p${i}-${j}`} className="nobr">{part}</span>);
    });
  });
}
