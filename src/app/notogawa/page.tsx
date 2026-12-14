// GENERATED from scripts/notogawa-templates/page.tsx.template + src/content/notogawa.ts — DO NOT EDIT
import Image from "@/app/components/OptimizedImage";
import Link from "next/link";
import { notogawaLecture as lecture } from "@/content/notogawa";
import { formatSessionDate } from "@/lib/salon-schedule";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: `${lecture.title}｜能登川講演会の開催報告`,
  description: `2026/11/07（土）に能登川コミュニティセンター大ホールで開催した、前川真司の講演「${lecture.title}」の記録。主催：${lecture.organizer}。`,
  path: "/notogawa",
});

export default function NotogawaPage() {
  return (
    <>
      <section className="border-b border-sumi/15 py-12 md:py-20">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-[1.2fr_0.8fr] md:items-center">
          <div>
            <p className="text-sm font-bold leading-7 text-kokihi">開催終了｜{lecture.occasion}</p>
            <h1 className="mt-5 font-serif text-4xl font-bold leading-tight text-sumi-dark md:text-6xl">{lecture.title}</h1>
            <p className="mt-4 font-serif text-xl font-bold leading-8 md:text-2xl">〜{lecture.subtitle}〜</p>
            <p className="mt-8 font-serif text-xl leading-9">ご来場いただき、<br />ありがとうございました。</p>
            <p className="mt-5 leading-8 text-sumi/75">前川真司が、遺跡や山、水辺の暮らしを手がかりに、能登川の歴史を語りました。このページは当日の講演とご案内の記録です。</p>
            <div className="mt-8 border-y border-sumi/20 py-5">
              <p className="font-serif text-2xl font-bold">{formatSessionDate(lecture.isoDate)}</p>
              <p className="mt-3 font-bold">講演会は終了しました</p>
              <p className="mt-3 leading-7">{lecture.venue}</p>
              <p className="mt-3 font-bold text-kokihi">ご参加ありがとうございました</p>
            </div>
            <a href="#attendance" className="mt-7 inline-flex min-h-12 items-center bg-kokihi px-6 py-3 font-bold text-white transition-colors hover:bg-sumi-dark">開催記録を見る ↓</a>
          </div>
          <a href="/notogawa-flyer-front.png" target="_blank" rel="noopener noreferrer" className="block" aria-label="講演会チラシ表面を拡大する（別タブ）">
            <Image src="/notogawa-flyer-front.png" alt="能登川史談会 秋の文化祭 記念講演「東近江解体新書」のチラシ表面。本文に日時・会場・内容を掲載しています。" width={1055} height={1491} sizes="(max-width: 768px) 100vw, 440px" priority className="h-auto w-full border border-sumi/15 shadow-lg" />
            <p className="mt-3 text-center text-sm text-sumi/70 underline underline-offset-4">当日のチラシを拡大する ↗</p>
          </a>
        </div>
      </section>

      <section className="bg-paper py-16 md:py-20" aria-labelledby="notogawa-topics">
        <div className="mx-auto max-w-6xl px-5">
          <p className="text-xs font-bold tracking-[0.2em] text-kokihi">LECTURE THEMES</p>
          <h2 id="notogawa-topics" className="mt-4 font-serif text-3xl font-bold md:text-4xl">当日ご案内した講演テーマ</h2>
          <p className="mt-5 leading-8 text-sumi/75">当日のチラシに掲載した8つの講演テーマです。遺跡や山、暮らしの風景を手がかりに、能登川の物語をたどりました。</p>
          <ol className="mt-8 grid gap-4 md:grid-cols-2">
            {lecture.topics.map((topic, index) => (
              <li key={topic.title} className="flex gap-4 border border-sumi/15 bg-white p-5 md:p-6">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-kokihi font-serif text-xl text-white" aria-hidden="true">{index + 1}</span>
                <div><h3 className="font-serif text-lg font-bold leading-8">{topic.title}</h3><p className="mt-2 text-sm text-sumi/70">{topic.detail}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="attendance" className="scroll-mt-24 border-t border-sumi/15 py-16 md:py-20">
        <div className="mx-auto max-w-4xl px-5">
          <h2 className="font-serif text-3xl font-bold">開催概要・記録</h2>
          <dl className="mt-8 divide-y divide-sumi/15 border-y border-sumi/15">
            {[
              ["開催日", formatSessionDate(lecture.isoDate)],
              ["当日の案内時間", `${lecture.doors}開場／${lecture.start}開演／${lecture.end}終了予定（当時の予定）`],
              ["会場", lecture.venue],
              ["当日の入場料", "無料"],
              ["開催状況", "開催終了"],
              ["講師", `${lecture.speaker}（まえかわ しんじ）`],
              ["主催", lecture.organizer],
            ].map(([label, value]) => (
              <div key={label} className="grid gap-2 py-5 sm:grid-cols-[120px_1fr]"><dt className="font-bold">{label}</dt><dd className="leading-7">{value}</dd></div>
            ))}
          </dl>
          <p className="mt-5 text-sm leading-7 text-sumi/75">この講演会の受付は終了しました。今後の講座は、開催日程をご覧ください。</p>
          <Link href="/real#schedule" className="mt-6 mr-4 inline-flex min-h-12 items-center bg-kokihi px-5 py-3 font-bold text-white">今後の会場講座を見る →</Link>
          <a href="/notogawa-flyer-back.png" target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex min-h-12 items-center border border-sumi/30 px-5 py-3 font-bold hover:text-kokihi">能登川の魅力マップを見る（チラシ裏面） ↗</a>
        </div>
      </section>

      <section className="bg-sumi-dark py-14 text-kinari">
        <div className="mx-auto max-w-4xl px-5">
          <p className="text-sm text-kinari/70">講師</p>
          <h2 className="mt-3 font-serif text-3xl font-bold">{lecture.speaker}</h2>
          <p className="mt-5 leading-8 text-kinari/80">元東近江市地域おこし協力隊。東近江市の花「紫草」の普及啓発と、近江の「歴史講談」活動を続ける。オンライン歴史ラウンジ「近江にみちびかれて」案内人。</p>
          <Link href="/profile" className="mt-6 inline-flex min-h-12 items-center border border-kinari/40 px-5 py-3 font-bold">前川真司のプロフィールを見る →</Link>
        </div>
      </section>
    </>
  );
}
