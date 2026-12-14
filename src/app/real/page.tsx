import Link from "next/link";
import ParticipationQuestions from "../components/ParticipationQuestions";
import Phrases, { Keep } from "../components/Phrases";
import { getPublicEventByDate, getVenue, venueAddress } from "@/lib/public-events";
import { getUpcomingRealSalon, realProgram, siteConfig } from "@/content/site";
import { formatRealSessionTime, formatSessionDate, getNextRealSession, getUpcomingRealSessions } from "@/lib/salon-schedule";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: "近江をひもとく｜深層編・対面歴史講座",
  description:
    "近江で前川真司と対話しながら学ぶリアルサロン。表層編未受講でも深層編から参加できます。",
  path: "/real",
});

// 次回表示を切り替えるため、静的生成の結果を定期的に作り直す
export const revalidate = 300;

export default function RealSalonPage() {
  const nextSession = getUpcomingRealSalon();
  const scheduled = getNextRealSession();
  const upcoming = getUpcomingRealSessions();
  const nextVenue = getVenue(scheduled?.venue);

  return (
    <>
      <section className="border-b border-sumi/15 bg-paper">
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-24">
          <p className="text-xs font-bold tracking-[0.24em] text-kokihi">
            REAL SALON
          </p>
          <h1 className="mt-5 max-w-4xl text-4xl font-bold leading-tight md:text-6xl">
            近江をひもとく
          </h1>
          <p className="mt-4 font-serif text-xl font-bold text-ai">会場講座｜深層編</p>
          <p className="mt-7 max-w-3xl leading-8 text-sumi/75 md:text-lg">
            前川真司の語りを聞くだけではなく、問いを交わしながら地図の下にある
            「もう一枚の地図」を見つけていく場です。初めての方も参加できます。
          </p>
          <div id="recap" className="mt-8 max-w-3xl border-l-4 border-kokihi bg-white p-5">
            <p className="font-bold">会場講座｜深層編の開催記録</p>
            <p className="mt-2 leading-7 text-sumi/75">
              2026/10/28（水）の講座は終了しました。ご参加くださった皆さま、ありがとうございました。
            </p>
            <p className="mt-2 text-sm leading-7 text-sumi/75">惟喬親王の物語から、奥永源寺に残る木地師の伝承へ。平安時代と身近な土地のつながりをたどりました。</p>
            <Link href="/activities#real-20261028" className="mt-3 inline-block text-sm font-bold text-ai underline underline-offset-4">開催記録を見る →</Link>
            <details className="mt-4 border-t border-sumi/15 pt-3 text-sm leading-7 text-sumi/75">
              <summary className="cursor-pointer font-bold">以前の開催記録｜2026/09/30（水）</summary>
              <p className="mt-2">当日の出席記録では、受講者20名（運営・講師を除く）にご参加いただきました。ご参加ありがとうございました。</p>
            </details>
            <p className="mt-3 leading-7 text-sumi/75">いちばん印象に残った話は何でしたか？ もう少し聞いてみたいことでも、一言からお寄せください。</p>
            <a href={siteConfig.urls.line} className="mt-3 inline-block font-bold text-ai underline underline-offset-4">公式LINEで感想を伝える →</a>
            <p className="mt-2 text-xs leading-6 text-sumi/60">返信は運営に届きます。感想を掲載する際は、あらためて許可を伺います。</p>
          </div>
        </div>
      </section>

      <section id="schedule" className="border-t border-sumi/15 bg-paper py-16">
        <div className="mx-auto max-w-6xl px-5">
          <p className="text-xs font-bold tracking-[0.24em] text-kokihi">SCHEDULE</p>
          <h2 className="mt-4 text-3xl font-bold">次回以降の開催予定</h2>
          {upcoming.length > 0 ? (
            <ul className="mt-8 grid gap-4 md:grid-cols-3">
              {upcoming.map((session) => (
                <li key={session.isoDate} className="border border-sumi/15 bg-white p-6">
                  <p className="mb-2 text-sm font-bold text-ai">{session.title}</p>
                  <p className="font-serif text-xl font-bold">{formatSessionDate(session.isoDate)}</p>
                  <p className="mt-2 font-bold">{formatRealSessionTime(session)}</p>
                  <p className="mt-3 text-sm text-sumi/75">会場：<Keep text={session.venue ?? "調整中（近日公開）"} /></p>
                  {session.isoDate === "2026-10-28" && session.venue === "太子ホール" && <a href="#taishi-access" className="mt-3 inline-block text-sm font-bold text-ai underline underline-offset-4">会場へのアクセスを見る →</a>}
                  {session.feeYen !== undefined && <p className="mt-3 text-sm">参加費{session.feeYen.toLocaleString("ja-JP")}円{session.capacity !== undefined ? `／定員${session.capacity}名` : ""}</p>}
                  {session.theme && <p className="mt-3 text-sm leading-7"><Keep text={session.theme} /></p>}
                  {getVenue(session.venue) && <p className="mt-3 text-sm leading-7"><Keep text={venueAddress(getVenue(session.venue)!)} /></p>}
                  {getPublicEventByDate("real", session.isoDate) && <Link href={`/events/${getPublicEventByDate("real", session.isoDate)!.slug}`} className="mt-4 inline-block text-sm font-bold text-ai underline underline-offset-4">この日の開催概要・<span className="nobr underline underline-offset-4">参加方法 →</span></Link>}
                </li>
              ))}
            </ul>
          ) : <p className="mt-8">次回日程は、決まり次第お知らせします。</p>}
        </div>
      </section>

      <section className="border-y border-sumi/15 bg-sumi-dark py-20 text-kinari md:py-24">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-[1.2fr_0.8fr] md:items-end">
          <div>
            <p className="text-xs font-bold tracking-[0.24em] text-gold">
              NEXT SESSION
            </p>
            <p className="mt-5 font-serif text-3xl font-bold text-kinari md:text-5xl">
              {nextSession.date}
            </p>
            {nextSession.time && (
              <p className="mt-2 text-kinari/60">{nextSession.time}</p>
            )}
            {nextSession.venue && <p className="mt-3 text-kinari">会場：<Keep text={nextSession.venue} /></p>}
            {nextVenue && <p className="mt-2 text-sm leading-7 text-kinari/85"><Keep text={venueAddress(nextVenue)} /></p>}
            {scheduled?.feeYen !== undefined && <p className="mt-3 font-bold text-kinari">参加費：{scheduled.feeYen.toLocaleString("ja-JP")}円</p>}
            <h2 className="mt-6 text-2xl font-bold text-kinari">
              {nextSession.title}
            </h2>
            {nextSession.theme && (
              <p className="mt-3 max-w-2xl font-serif text-lg font-bold leading-8 text-kinari md:text-xl">
                <Keep text={nextSession.theme} />
              </p>
            )}
            <p className="mt-4 max-w-2xl leading-8 text-kinari/70">
              <Keep text={nextSession.note} />
            </p>
          </div>
          <div>
          {nextSession.cta.external ? (
            <a
              href={nextSession.cta.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex justify-center bg-kokihi px-8 py-4 font-bold text-white md:justify-self-end"
            >
              {nextSession.cta.label}
            </a>
          ) : (
            <Link
              href={nextSession.cta.href}
              className="inline-flex justify-center bg-kokihi px-8 py-4 font-bold text-white md:justify-self-end"
            >
              {nextSession.cta.label}
            </Link>
          )}
          <p className="mt-4 text-sm leading-7 text-kinari/80">LINEが開かない場合は、公式LINEのトークで「{nextSession.date} {scheduled?.registrationViaLine ? "参加します" : "参加希望"}」とお送りください。<Keep text={scheduled?.registrationViaLine ? "お名前・参加人数を添えてお送りください。運営からの返信をもって参加確定となります。" : "お申し込み後は、運営からの返信をご確認ください。"} /></p>
          <a href={siteConfig.urls.line} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-sm text-kinari underline underline-offset-4">公式LINEを開く（PCではQRコード）</a>
          </div>
        </div>
      </section>

      {upcoming.some((session) => session.isoDate === "2026-10-28" && session.venue === "太子ホール") && (
        <section id="taishi-access" aria-labelledby="taishi-access-heading" className="scroll-mt-24 border-b border-sumi/15 bg-paper py-16">
          <div className="mx-auto max-w-6xl px-5">
            <p className="text-xs font-bold tracking-[0.24em] text-kokihi">ACCESS</p>
            <h2 id="taishi-access-heading" className="mt-4 text-3xl font-bold"><Phrases parts={["10月28日の会場：", "太子ホール"]} /></h2>
            <p className="mt-4 leading-8 text-sumi/75">今回は初めての会場です。SATSUKI-ROとは会場が異なりますので、お間違えのないようお越しください。</p>
            <p className="mt-4 font-bold leading-7">〒527-0029 滋賀県東近江市<span className="nobr">八日市町12-12</span></p>
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              <div className="border border-sumi/15 bg-white p-6">
                <h3 className="text-xl font-bold">電車・徒歩でお越しの方</h3>
                <p className="mt-3 leading-8 text-sumi/75">近江鉄道「八日市駅」から、「ほんまち通り」「ときわ通り」を通って徒歩約12分です。</p>
                <p className="mt-3 text-sm leading-7 text-sumi/75">JR近江八幡駅などで近江鉄道に乗り換え、八日市駅へお越しください。</p>
              </div>
              <div className="border border-sumi/15 bg-white p-6">
                <h3 className="text-xl font-bold">車でお越しの方</h3>
                <p className="mt-3 leading-8 text-sumi/75">名神高速道路「八日市IC」から八日市方面へ約5分（会場公式案内の目安）です。</p>
                <p className="mt-3 leading-8 text-sumi/75">ホール前に無料駐車場14台分があります。台数に限りがあるため、できるだけ乗り合わせや公共交通機関をご利用ください。</p>
                <p className="mt-3 text-sm leading-7 text-sumi/75">臨時駐車場は常時利用できません。この講座での利用可否は未確認です。</p>
              </div>
            </div>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <a href="https://www.google.com/maps/search/?api=1&amp;query=太子ホール+滋賀県東近江市八日市町12-12" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center bg-ai px-6 py-3 font-bold text-white">Googleマップで会場を開く ↗</a>
              <a href="https://www.taishihall.com/access" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center border border-ai px-6 py-3 font-bold text-ai">会場公式のアクセス案内 ↗</a>
            </div>
            <p className="mt-4 text-xs leading-6 text-sumi/60">アクセス情報は太子ホール公式サイトを確認して掲載しています。所要時間は目安です。</p>
          </div>
        </section>
      )}

      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-5">
          <p className="text-xs font-bold tracking-[0.24em] text-kokihi">
            TWO LAYERS
          </p>
          <h2 className="mt-4 text-3xl font-bold md:text-5xl">
            表層編と深層編
          </h2>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <article className="border-t-4 border-ai bg-white p-7 shadow-sm md:p-9">
              <p className="text-sm font-bold text-ai">
                {realProgram.surface.label}
              </p>
              <h3 className="mt-2 text-3xl font-bold">
                {realProgram.surface.title}
              </h3>
              <p className="mt-5 leading-8 text-sumi/75">
                {realProgram.surface.description}
              </p>
              <a
                href={siteConfig.urls.line}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex border-b border-ai pb-1 font-bold text-ai"
              >
                第2期の案内を受け取る →
              </a>
            </article>
            <article className="border-t-4 border-kokihi bg-white p-7 shadow-sm md:p-9">
              <p className="text-sm font-bold text-kokihi">
                {realProgram.deep.label}
              </p>
              <h3 className="mt-2 text-3xl font-bold">
                {realProgram.deep.title}
              </h3>
              <p className="mt-5 leading-8 text-sumi/75">
                {realProgram.deep.description}
              </p>
              <a href="#schedule" className="mt-6 inline-block border-t border-sumi/15 pt-5 text-sm underline">次回以降の日程を見る →</a>
            </article>
          </div>
        </div>
      </section>

      <section className="border-b border-sumi/15 px-5 py-12">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-2xl font-bold"><Phrases text="初めての友人を誘うなら、太郎坊へ。" /></h2>
          <p className="mt-4 leading-8">無料の太郎坊講座で一緒に体験し、気に入ったら次のリアル講座へ。歴史に詳しくなくても参加できます。</p>
          <Link href="/tarobo#share" className="mt-5 inline-block font-bold text-ai underline underline-offset-4">太郎坊の案内と友人に送る紹介文を見る →</Link>
        </div>
      </section>
      <section className="py-20 md:py-24">
        <div className="mx-auto max-w-4xl px-5">
          <p className="text-xs font-bold tracking-[0.24em] text-kokihi">
            FOR FIRST-TIME GUESTS
          </p>
          <h2 className="mt-4 text-3xl font-bold md:text-4xl">
            <Phrases parts={["表層編を", "受けていなくても", "大丈夫です。"]} />
          </h2>
          <p className="mt-6 leading-8 text-sumi/75">
            深層編の冒頭に、表層編の要点を10〜15分で共有します。分からない言葉や背景は、
            その場で問い直せます。知識量よりも「なぜだろう」という関心を持ってお越しください。
          </p>
          <Link
            href="/online"
            className="mt-8 inline-flex border-b border-sumi/40 pb-1 text-sm"
          >
            オンラインで参加する方法も見る →
          </Link>
        </div>
      </section>
      <ParticipationQuestions kind="real" />
    </>
  );
}
