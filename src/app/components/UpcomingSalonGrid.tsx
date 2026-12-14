import Link from "next/link";
import { getUpcomingSalons } from "@/content/site";
import SectionHeading from "./SectionHeading";
import { Keep } from "./Phrases";
import { formatSessionDate, getUpcomingRealSessions } from "@/lib/salon-schedule";

export default function UpcomingSalonGrid() {
  const { online, real } = getUpcomingSalons();
  const salons = [online, real].filter((salon) => salon !== null);

  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          eyebrow="NEXT SESSIONS"
          title="次回の講座・開催日程"
          lead="途中からでも大丈夫です。今の関心と、参加しやすい方法で選んでください。"
        />
        <p className="mt-6 text-sm leading-7 text-sumi/75">2026/10/28（水）の講座は終了しました。ご参加ありがとうございました。<Link href="/real#recap" className="ml-2 underline underline-offset-4">開催後のご案内を見る →</Link></p>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {salons.map((salon) => (
            <article
              key={salon.format}
              className="border border-sumi/15 bg-white p-7 shadow-[0_18px_50px_rgba(40,32,24,0.06)] md:p-9"
            >
              <div className="flex items-center justify-between border-b border-sumi/10 pb-5">
                <span className="text-xs font-bold tracking-[0.2em] text-kokihi">
                  {salon.format === "オンライン" ? "オンラインで参加" : "会場で参加"}
                </span>
                {salon.time && (
                  <span className="text-sm text-sumi/70">{salon.time}</span>
                )}
              </div>
              <p className="mt-6 font-serif text-2xl font-bold text-sumi-dark">
                {salon.date}
              </p>
              <h3 className="mt-3 text-xl font-bold leading-8">{salon.title}</h3>
              {salon.venue && (
                <p className="mt-2 text-sm font-bold text-sumi/75">会場：<Keep text={salon.venue} /></p>
              )}
              {salon.theme && (
                <p className="mt-2 font-serif text-base font-bold leading-7 text-sumi-dark">
                  <Keep text={salon.theme} />
                </p>
              )}
              <p className="mt-4 text-sm leading-7 text-sumi/70"><Keep text={salon.note} /></p>
              {salon.format === "リアル" && (
                <div className="mt-5 border-t border-sumi/15 pt-4 text-sm leading-7">
                  <p className="font-bold">今後の予定｜各18:30〜</p>
                  <ul>{getUpcomingRealSessions().map(session => <li key={session.isoDate}>{formatSessionDate(session.isoDate)}｜会場：<Keep text={session.venue ?? "調整中（近日公開）"} /></li>)}</ul>
                  <Link href="/real#schedule" className="mt-2 inline-block font-bold text-kokihi underline underline-offset-4">リアル講座の詳細を見る →</Link>
                </div>
              )}
              {salon.cta.external ? (
                <a
                  href={salon.cta.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-flex bg-sumi-dark px-6 py-3.5 font-bold text-white transition-colors hover:bg-kokihi"
                >
                  {salon.cta.label}
                </a>
              ) : (
                <Link
                  href={salon.cta.href}
                  className="mt-8 inline-flex bg-sumi-dark px-6 py-3.5 font-bold text-white transition-colors hover:bg-kokihi"
                >
                  {salon.cta.label}
                </Link>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
