import Image from "@/app/components/OptimizedImage";
import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import { getUpcomingRealSalon, siteConfig } from "@/content/site";
import ShareInvitation from "@/app/components/ShareInvitation";
import campaign from "@/content/october-campaign.json";
import { formatSessionDate, getNextTaroboNight, getSwitchoverTime, taroboNights } from "@/lib/salon-schedule";
import { getPublicEventByDate, taroboReservationUrl } from "@/lib/public-events";

export const revalidate = 300;

const reservationFormUrl = taroboReservationUrl;
const venueMapUrl =
  "https://www.google.com/maps/search/?api=1&query=%E5%A4%AA%E9%83%8E%E5%9D%8A%E8%87%AA%E6%B2%BB%E4%BC%9A%E9%A4%A8&query_place_id=ChIJHUn2QQB9AWARcAtc_Srrj9w";

export const metadata = buildMetadata({
  title: "天狗の山のひみつ｜太郎坊さん、三夜の謎とき",
  description:
    "前川真司が語る太郎坊宮の連続企画講座。2026年10月18日、11月8日、11月28日の全3回。太郎坊自治会館（滋賀県東近江市小脇町646-1）で開催、参加無料。",
  path: "/tarobo",
});

export default function TaroboPage() {
  const nextReal = getUpcomingRealSalon();
  const now = new Date();
  const nextNight = getNextTaroboNight(now);
  const invitation = nextNight
    ? `${campaign.introduction}\n「天狗の山のひみつ」${nextNight.number}は${formatSessionDate(nextNight.isoDate)} 17:30〜19:30、太郎坊自治会館。歴史に詳しくなくても、初めてでも参加できます。\n${campaign.closing}\n${campaign.url}`
    : null;
  return (
    <>
      <section className="bg-[#e9f0f2]">
        <div className="mx-auto grid max-w-7xl lg:grid-cols-[1fr_1.05fr]">
          <div className="relative min-h-[320px] lg:order-2 lg:min-h-[620px]">
            <Image
              src="/tarobo-three-nights.jpg"
              alt="水田に映る赤神山と太郎坊宮"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 52vw"
              className="object-cover object-center"
            />
          </div>
          <div className="flex flex-col justify-center px-5 py-12 md:px-12 md:py-20 lg:order-1">
            <p className="text-xs font-bold tracking-[0.22em] text-ai">それはまことですか？｜初めての方へ</p>
            <h1 className="mt-5 font-serif text-4xl font-bold leading-tight text-sumi-dark md:text-6xl">
              天狗の山のひみつ
            </h1>
            <p className="mt-4 font-serif text-xl font-bold text-ai md:text-2xl">太郎坊さん、三夜の謎とき</p>
            <p className="mt-8 max-w-xl text-base leading-8 text-sumi/80 md:text-lg">
              いつも見ている太郎坊の山を、前川真司の語りで見つめ直す三夜。
              歴史に詳しくなくても大丈夫。初めての方も、ご家族やご友人と一緒に、身近な山の物語を聞いてみませんか。
            </p>
            <div className="mt-9 flex flex-wrap gap-3 text-sm font-bold">
              <span className="border border-ai/25 bg-white/70 px-4 py-2">全3回・途中からの参加も歓迎</span>
              <span className="border border-ai/25 bg-white/70 px-4 py-2">参加無料</span>
              <span className="border border-ai/25 bg-white/70 px-4 py-2">お子さまと一緒に</span>
            </div>
            <p className="mt-6 text-base font-bold leading-8 text-ai">{nextNight ? <>{nextNight.number} {formatSessionDate(nextNight.isoDate)} 17:30〜19:30<br />太郎坊自治会館｜参加無料</> : <>三夜の講座の受付は終了しました。<br />ご参加ありがとうございました。</>}</p>
            <a href="#access" className="mt-2 w-fit text-sm font-bold text-ai underline underline-offset-4">会場の住所・地図を見る</a>
            {nextNight ? <a href={reservationFormUrl} className="mt-10 inline-flex min-h-12 w-fit items-center bg-ai px-7 py-3 font-bold text-white transition-colors hover:bg-sumi-dark">
              {nextNight.number}の参加予約フォームを開く <span aria-hidden="true" className="ml-3">→</span>
            </a> : null}
          </div>
        </div>
      </section>

      <section className="px-5 py-16 md:py-24" aria-labelledby="nights-title">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs font-bold tracking-[0.22em] text-kokihi">THREE NIGHTS</p>
          <h2 id="nights-title" className="mt-3 text-3xl font-bold text-sumi-dark md:text-5xl">三夜でたどる、太郎坊の物語</h2>
          <p className="mt-6 max-w-3xl leading-8 text-sumi/75">
            山に何があるのか。山から何が見えるのか。そして、この山を誰がつないできたのか。
            毎回ひとつの問いを入口に、太郎坊さんの物語を聞きます。
          </p>
          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {taroboNights.map((night) => (
              <article key={night.number} className="flex flex-col border-t-4 border-ai bg-white p-6 shadow-[0_15px_40px_rgba(20,40,50,0.07)] md:p-8">
                <p className="text-sm font-bold tracking-wider text-ai">{night.number}</p>
                <p className="mt-2 text-lg font-bold text-sumi-dark">{formatSessionDate(night.isoDate)}</p>
                <p className="mt-3 text-sm font-bold text-ai">{now.getTime() >= getSwitchoverTime(night.isoDate) ? "受付終了" : "開催予定"}</p>
                <h3 className="mt-6 text-2xl font-bold leading-snug text-sumi-dark">{night.title}</h3>
                <p className="mt-3 text-sm font-bold leading-7 text-ai">{night.subtitle}</p>
                {getPublicEventByDate("tarobo", night.isoDate) && <Link href={`/events/${getPublicEventByDate("tarobo", night.isoDate)!.slug}`} className="mt-4 text-sm font-bold text-ai underline underline-offset-4">この日の開催概要・参加方法 →</Link>}
                <ul className="mt-6 space-y-3 border-t border-sumi/10 pt-6 text-sm leading-7 text-sumi/75">
                  {night.topics.map((topic) => <li key={topic} className="flex gap-3"><span aria-hidden="true" className="text-gold">◆</span>{topic}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {nextNight ? <section id="reserve" className="scroll-mt-20 bg-sumi-dark px-5 py-16 text-kinari md:py-24" aria-labelledby="reserve-title">
        <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[1fr_1fr]">
          <div>
            <p className="text-xs font-bold tracking-[0.22em] text-gold">JOIN US</p>
            <h2 id="reserve-title" className="mt-3 text-3xl font-bold text-kinari md:text-5xl">太郎坊自治会館で、お会いしましょう。</h2>
            <p className="mt-7 max-w-xl leading-8 text-kinari/75">
              語り手は前川真司。連続講座ですが、どの回からでもお聞きいただけます。
              予約優先で、当日受付もできます。
            </p>
          </div>
          <div className="border border-kinari/25 bg-white/5 p-6 md:p-9">
            <dl className="grid grid-cols-[5em_1fr] gap-x-4 gap-y-5 text-sm leading-7 sm:grid-cols-[6em_1fr]">
              <dt className="font-bold text-gold">日時</dt><dd>{formatSessionDate(nextNight.isoDate)} 17:30〜19:30（開場17:00）</dd>
              <dt className="font-bold text-gold">会場</dt><dd>太郎坊自治会館</dd>
              <dt className="font-bold text-gold">住所</dt><dd>滋賀県東近江市小脇町646-1<br /><a href="#access" className="font-bold text-gold underline underline-offset-4">会場の地図を見る</a></dd>
              <dt className="font-bold text-gold">参加費</dt><dd>無料</dd>
              <dt className="font-bold text-gold">申込</dt><dd>予約フォームから受付・当日受付可</dd>
            </dl>
            <a href={reservationFormUrl} className="mt-8 inline-flex min-h-12 w-full items-center justify-center bg-gold px-5 py-3 text-center font-bold text-sumi-dark transition-colors hover:bg-kinari">
              参加予約フォームを開く
            </a>
            <p className="mt-4 text-center text-xs leading-6 text-kinari/70">お名前・メールアドレス・参加希望日・人数を入力してください。</p>
          </div>
        </div>
      </section> : <section id="reserve" className="px-5 py-16 text-center"><h2 className="text-2xl font-bold">三夜の講座の受付は終了しました</h2><Link href="/real#schedule" className="mt-5 inline-block font-bold text-ai underline">今後の会場講座を見る →</Link></section>}
      <section id="access" className="scroll-mt-20 bg-paper px-5 py-16 md:py-24" aria-labelledby="access-title">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs font-bold tracking-[0.22em] text-kokihi">ACCESS</p>
          <h2 id="access-title" className="mt-3 text-3xl font-bold text-sumi-dark md:text-5xl">会場へのアクセス</h2>
          <p className="mt-6 text-xl font-bold text-ai">太郎坊自治会館</p>
          <p className="mt-2 leading-8 text-sumi/80">滋賀県東近江市小脇町646-1</p>
          <a href={venueMapUrl} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex min-h-12 items-center bg-ai px-6 py-3 font-bold text-white transition-colors hover:bg-sumi-dark">
            Googleマップで会場を開く<span className="sr-only">（新しいタブ）</span><span aria-hidden="true" className="ml-3">↗</span>
          </a>
          <iframe
            title="太郎坊自治会館の地図"
            src="https://maps.google.com/maps?q=35.1165166,136.1833933&z=17&output=embed"
            width="100%"
            height="360"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="mt-8 w-full border border-sumi/15 bg-white"
          />
        </div>
      </section>
      <ShareInvitation key={nextNight?.isoDate ?? "closed"} invitation={invitation} />
      <section className="px-5 py-16">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-3xl font-bold">また聞きたくなったら、次は同じ場で。</h2>
          <p className="mt-5 leading-8 text-sumi/75">太郎坊で初めて体験した方も、「近江をひもとく｜深層編」で前川真司と問いを交わしてみませんか。</p>
          <p className="mt-4 font-bold leading-8">{nextReal.date} {nextReal.time}｜{nextReal.venue}</p>
          <Link href="/real#schedule" className="mt-5 inline-flex min-h-12 items-center bg-kokihi px-6 py-3 font-bold text-white">次のリアル講座を見る →</Link>
          <p className="mt-5 text-sm leading-7">次の案内や講座の感想は<a href={siteConfig.urls.line} className="font-bold text-ai underline underline-offset-4">公式LINE</a>へ。返信は運営に届きます。</p>
        </div>
      </section>
      <div className="mx-auto max-w-6xl px-5 py-8">
        <Link href="/" className="text-sm font-bold text-ai underline underline-offset-4">前川史観のトップページへ戻る</Link>
      </div>
    </>
  );
}
