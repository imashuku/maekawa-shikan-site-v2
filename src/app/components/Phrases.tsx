import type React from "react";

/**
 * 見出しを句の塊ごとに折り返す（B9/K1）。各塊は途中で折れない（inline-block＋nowrap）。
 * 空白はそのまま空白として残し、「、」の直後は <wbr> で折り返し位置にする。
 * auto-phrase が効かないブラウザ（Safari など）でも「総集／編」のような語の途中の改行を防ぐ。
 * 1/31 講演会ページ（src/app/events/tarobo-2027-01-31/page.tsx）内の Phrases と同じ規則。
 * あちらは点検スクリプトがメモリ上で描画するため import を増やせず、同じ実装を持っている。
 */
export default function Phrases({ text, parts }: { text?: string; parts?: readonly string[] }) {
  const nodes: React.ReactNode[] = [];
  // parts を渡したときは、その区切りどおりに塊にする（長い句を、辞書に頼らず確実に区切りたい見出し用）
  if (parts) {
    parts.forEach((part, i) => {
      if (i > 0) nodes.push(<wbr key={`w${i}`} />);
      nodes.push(<span key={`p${i}`} className="inline-block whitespace-nowrap">{part}</span>);
    });
    return <>{nodes}</>;
  }
  if (!text) return null;
  text.split(/(\s+)/).forEach((chunk, i) => {
    if (!chunk) return;
    if (/^\s+$/.test(chunk)) { nodes.push(" "); return; }
    chunk.split(/(?<=、)/).forEach((part, j) => {
      if (j > 0) nodes.push(<wbr key={`w${i}-${j}`} />);
      nodes.push(<span key={`p${i}-${j}`} className="inline-block whitespace-nowrap">{part}</span>);
    });
  });
  return <>{nodes}</>;
}
