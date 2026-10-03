import Image from "next/image";
import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import { getUpcomingRealSalon, siteConfig } from "@/content/site";
import ShareInvitation from "@/app/components/ShareInvitation";

export const revalidate = 300;

const reservationFormUrl =
  "https://docs.google.com/forms/d/e/1FAIpQLScXdpANbQJ45To8J8ERh3Kih2fSwkp9AJq8Y3rOq94RKIScbA/viewform";

export const metadata = buildMetadata({
  title: "天狗の山のひみつ｜太郎坊さん、三夜の謎とき",
  description:
    "前川真司が語る太郎坊宮の連続企画講座。2026年10月18日、11月8日、11月28日の全3回。太郎坊会館で開催、参加無料。",
  path: "/tarobo",
});

const nights = [
  {
    number: "第一夜",
    date: "2026/10/18（日）",
    title: "その山には、何があるのか",
    subtitle: "山の名前、岩、天狗の伝承をたどる",
    topics: ["「太郎坊」とは誰の名前なのか", "赤神山の岩と山の成り立ち", "山に残る伝承の謎"],
  },
  {
    number: "第二夜",
    date: "2026/11/08（日）",
    title: "その山からは、何が見えるのか",
    subtitle: "見渡す近江の平野に重なる物語",
    topics: ["田んぼに映る、もうひとつの太郎坊", "山のふもとで交わされた恋の歌", "この山から見える歴史の舞台"],
  },
  {
    number: "第三夜",
    date: "2026/11/28（土）",
    title: "その山の、これまでとこれから",
    subtitle: "千年つないできた人たちと、これからの舞台",
    topics: ["江戸時代の山上の通信", "お火焚大祭と鳥居の話", "太郎坊宮の舞台を未来につなぐ仕事"],
  },
] as const;

export default function TaroboPage() {
  const nextReal = getUpcomingRealSalon();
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
              <span className="border border-ai/25 bg-white/70 px-4 py-2">全3回・どの回からでも参加可</span>
              <span className="border border-ai/25 bg-white/70 px-4 py-2">参加無料</span>
              <span className="border border-ai/25 bg-white/70 px-4 py-2">お子さまと一緒に</span>
            </div>
            <p className="mt-6 text-base font-bold leading-8 text-ai">第一夜 2026/10/18（日）17:30〜19:30<br />太郎坊会館｜参加無料</p>
            <a href={reservationFormUrl} className="mt-10 inline-flex min-h-12 w-fit items-center bg-ai px-7 py-3 font-bold text-white transition-colors hover:bg-sumi-dark">
              参加予約フォームを開く <span aria-hidden="true" className="ml-3">→</span>
            </a>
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
            {nights.map((night) => (
              <article key={night.number} className="flex flex-col border-t-4 border-ai bg-white p-6 shadow-[0_15px_40px_rgba(20,40,50,0.07)] md:p-8">
                <p className="text-sm font-bold tracking-wider text-ai">{night.number}</p>
                <p className="mt-2 text-lg font-bold text-sumi-dark">{night.date}</p>
                <h3 className="mt-6 text-2xl font-bold leading-snug text-sumi-dark">{night.title}</h3>
                <p className="mt-3 text-sm font-bold leading-7 text-ai">{night.subtitle}</p>
                <ul className="mt-6 space-y-3 border-t border-sumi/10 pt-6 text-sm leading-7 text-sumi/75">
                  {night.topics.map((topic) => <li key={topic} className="flex gap-3"><span aria-hidden="true" className="text-gold">◆</span>{topic}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="reserve" className="scroll-mt-20 bg-sumi-dark px-5 py-16 text-kinari md:py-24" aria-labelledby="reserve-title">
        <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[1fr_1fr]">
          <div>
            <p className="text-xs font-bold tracking-[0.22em] text-gold">JOIN US</p>
            <h2 id="reserve-title" className="mt-3 text-3xl font-bold text-kinari md:text-5xl">太郎坊会館で、お会いしましょう。</h2>
            <p className="mt-7 max-w-xl leading-8 text-kinari/75">
              語り手は前川真司。連続講座ですが、どの回からでもお聞きいただけます。
              予約優先で、当日受付もできます。
            </p>
          </div>
          <div className="border border-kinari/25 bg-white/5 p-6 md:p-9">
            <dl className="grid grid-cols-[5em_1fr] gap-x-4 gap-y-5 text-sm leading-7 sm:grid-cols-[6em_1fr]">
              <dt className="font-bold text-gold">日時</dt><dd>各回17:30〜19:30（開場17:00）</dd>
              <dt className="font-bold text-gold">会場</dt><dd>太郎坊会館</dd>
              <dt className="font-bold text-gold">参加費</dt><dd>無料</dd>
              <dt className="font-bold text-gold">申込</dt><dd>予約フォームから受付・当日受付可</dd>
            </dl>
            <a href={reservationFormUrl} className="mt-8 inline-flex min-h-12 w-full items-center justify-center bg-gold px-5 py-3 text-center font-bold text-sumi-dark transition-colors hover:bg-kinari">
              参加予約フォームを開く
            </a>
            <p className="mt-4 text-center text-xs leading-6 text-kinari/70">お名前・メールアドレス・参加希望日・人数を入力してください。</p>
          </div>
        </div>
      </section>
      <ShareInvitation />
      <section className="px-5 py-16">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-3xl font-bold">また聞きたくなったら、次は同じ場で。</h2>
          <p className="mt-5 leading-8 text-sumi/75">太郎坊で初めて体験した方も、「近江の歴史を語る会」で前川真司と問いを交わしてみませんか。</p>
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
