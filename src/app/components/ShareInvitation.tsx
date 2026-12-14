"use client";

import { useRef, useState } from "react";

export default function ShareInvitation({ invitation }: { invitation: string | null }) {
  const [text, setText] = useState(invitation ?? "");
  const [status, setStatus] = useState("");
  const field = useRef<HTMLTextAreaElement>(null);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setStatus("紹介文をコピーしました。友人とのトークに貼り付けて使えます。");
    } catch {
      field.current?.focus();
      field.current?.select();
      setStatus("コピーできませんでした。選択した紹介文を、長押しまたはコピー操作でコピーしてください。");
    }
  }

  if (!invitation) {
    return <section id="share" className="scroll-mt-24 bg-paper px-5 py-16 text-center"><h2 className="text-2xl font-bold">この講座の受付は終了しました</h2><a href="/real#schedule" className="mt-5 inline-block font-bold text-ai underline">今後の会場講座を見る →</a></section>;
  }

  return (
    <section id="share" className="scroll-mt-24 border-y border-sumi/15 bg-paper px-5 py-16" aria-labelledby="share-title">
      <div className="mx-auto max-w-3xl">
        <p className="text-sm font-bold text-ai">誰かと一緒に聞きたいと思ったら</p>
        <h2 id="share-title" className="mt-3 text-3xl font-bold">よかったら、一人誘ってみませんか。</h2>
        <p className="mt-5 leading-8 text-sumi/75">そのまま送れる紹介文です。「この話、好きそうだと思って」など、あなたの一言を足して使ってください。</p>
        <label htmlFor="invitation" className="mt-6 block text-sm font-bold">友人へ送る紹介文（編集できます）</label>
        <textarea id="invitation" ref={field} value={text} onChange={event => { setText(event.target.value); setStatus(""); }} rows={8} className="mt-2 w-full resize-y border border-sumi/30 bg-white p-4 text-base leading-7" />
        <div className="mt-4 flex flex-col gap-3 sm:flex-row">
          <button type="button" onClick={copy} disabled={!text.trim()} className="min-h-12 border border-ai px-6 py-3 font-bold text-ai disabled:opacity-50">紹介文をコピー</button>
          {text.trim() && <a href={`https://line.me/R/share?text=${encodeURIComponent(text)}`} className="inline-flex min-h-12 items-center justify-center bg-ai px-6 py-3 font-bold text-white">LINEで友人を選ぶ</a>}
        </div>
        <p className="mt-3 text-sm leading-6 text-sumi/70">LINEのボタンはスマートフォンで使えます。送る相手と内容は、ご自身で選んでください。</p>
        <p role="status" className="mt-3 text-sm leading-7 text-ai">{status}</p>
      </div>
    </section>
  );
}
