import Link from "next/link";
import ParticipationQuestions from "../components/ParticipationQuestions";
import Image from "../components/OptimizedImage";
import YouTubeVideo from "../components/YouTubeVideo";
import {
  getUpcomingOnlineSalon,
  onlineCurriculum,
  siteConfig,
} from "@/content/site";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: "オンラインサロン｜近江にみちびかれて",
  description:
    "全国から参加できるオンライン歴史ラウンジ。過去のアーカイブも1回1,500円で選んで単発購入できます。全10回パスは全回のアーカイブが対象です。",
  path: "/online",
});

// 次回表示を切り替えるため、静的生成の結果を定期的に作り直す
export const revalidate = 300;

export default function OnlineSalonPage() {
  const nextSession = getUpcomingOnlineSalon();

  return (
    <>
      <section className="border-b border-sumi/15 bg-paper">
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-24">
          <p className="text-xs font-bold tracking-[0.24em] text-kokihi">
            ONLINE SALON
          </p>
          <h1 className="mt-5 max-w-4xl text-4xl font-bold leading-tight md:text-6xl">
            近江にみちびかれて
          </h1>
          <p className="mt-3 font-serif text-lg text-sumi/75 md:text-2xl">
            オンライン歴史ラウンジ
          </p>
          <p className="mt-7 max-w-3xl leading-8 text-sumi/75 md:text-lg">
            近江を入口に、日本史を読み直す全10回。年号を覚える講座ではなく、
            自分自身と、今を暮らす土地を見つめ直す知的な対話の時間です。
          </p>
          <p className="mt-5 max-w-3xl leading-8 text-ai">近江の歴史を基礎からたどりたい方、土地に残る伝承をもう少し深く聞きたい方へ。太郎坊の無料講座や、会場で問いを交わすリアル講座へもつながります。</p>
          <div className="mt-10 grid gap-px border border-sumi/15 bg-sumi/15 sm:grid-cols-3">
            {[
              ["参加", "開催途中からいつでも"],
              ["視聴", "パスは全回／単発は選んだ回"],
              ["形式", "Zoom／毎月第2木曜"],
            ].map(([label, value]) => (
              <div key={label} className="bg-white p-6">
                <p className="text-xs font-bold tracking-wider text-kokihi">
                  {label}
                </p>
                <p className="mt-2 font-bold">{value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="mx-auto grid max-w-6xl items-start gap-10 px-5 lg:grid-cols-[1.2fr_0.8fr]">
          <YouTubeVideo embedUrl={siteConfig.urls.youtubeEmbed} title="オンライン歴史ラウンジ「近江にみちびかれて」への招待">
            <Image src="/video-invitation.webp" alt="" fill sizes="(min-width: 1024px) 610px, 100vw" className="object-cover" />
          </YouTubeVideo>
          <aside className="border-t-4 border-kokihi bg-paper p-7 md:p-9">
            <p className="text-xs font-bold tracking-[0.2em] text-kokihi">
              {nextSession ? "NEXT SESSION" : "ARCHIVE"}
            </p>
            {nextSession ? (
              <>
                <p className="mt-4 font-serif text-2xl font-bold">
                  {nextSession.date}
                </p>
                <p className="mt-1 text-sm text-sumi/75">{nextSession.time}</p>
                <h2 className="mt-5 text-xl font-bold leading-8">
                  {nextSession.title}
                </h2>
                <p className="mt-4 text-sm leading-7 text-sumi/70">
                  {nextSession.note}
                </p>
              </>
            ) : (
              <>
                <h2 className="mt-5 text-xl font-bold leading-8">
                  全10回の開催を終えました
                </h2>
                <p className="mt-4 text-sm leading-7 text-sumi/70">
                  全10回パスにお申し込みいただくと、第1回からアーカイブでご覧いただけます。
                </p>
              </>
            )}
            <div className="mt-6 flex flex-col gap-3 sm:flex-row lg:flex-col">
              <a
                href={siteConfig.urls.onlinePass}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-kokihi px-6 py-3 text-center font-bold text-white"
              >
                全10回パスで参加する
              </a>
              <a
                href="#single-purchase"
                className="border border-sumi px-6 py-3 text-center font-bold"
              >
                単発で参加・視聴する
              </a>
            </div>
          </aside>
        </div>
      </section>

      <section className="border-y border-sumi/15 bg-white/60 py-20 md:py-28">
        <div className="mx-auto max-w-5xl px-5">
          <p className="text-xs font-bold tracking-[0.24em] text-kokihi">
            TEN STORIES
          </p>
          <h2 className="mt-4 text-3xl font-bold md:text-5xl">
            全10回のものがたり
          </h2>
          <p className="mt-5 leading-8 text-sumi/75">
            過去の回も、気になるものがたりを1回ずつ購入できます。
            <a href="#single-purchase" className="ml-2 underline underline-offset-4">
              単発購入の方法を見る
            </a>
          </p>
          <ol className="mt-12 border-t border-sumi/15">
            {onlineCurriculum.map((session, index) => (
              <li
                key={session.date}
                className="grid gap-3 border-b border-sumi/15 py-6 md:grid-cols-[8rem_10rem_1fr] md:items-baseline"
              >
                <span className="font-serif text-xl font-bold text-kokihi">
                  第{index + 1}回
                </span>
                <span className="text-sm text-sumi/70">{session.date}</span>
                <div>
                  <p className="font-bold leading-7">{session.title}</p>
                  <p className="mt-1 text-sm leading-6 text-sumi/70">
                    {session.subtitle}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="single-purchase" aria-labelledby="single-purchase-title" className="scroll-mt-24 py-20 md:py-28">
        <div className="mx-auto max-w-4xl px-5 text-center">
          <p className="text-xs font-bold tracking-[0.24em] text-kokihi">
            SINGLE TICKET
          </p>
          <h2 id="single-purchase-title" className="mt-4 text-3xl font-bold leading-tight md:text-5xl">
            見たい回を、1回ずつ。
          </h2>
          <p className="mx-auto mt-6 max-w-2xl leading-8 text-sumi/70">
            過去のアーカイブも、これから開催する回も、1回1,500円。
            購入画面で第1回〜第10回から、視聴したい回を1つ選んでお申し込みください。
          </p>
          <ol className="mx-auto mt-8 max-w-2xl space-y-4 border-y border-sumi/15 py-6 text-left text-sm leading-7 text-sumi/80">
            <li><strong>1. 購入する回を選ぶ</strong><br />決済画面の「購入する回」で、回数と講座名を確認してください。複数回をご希望の場合は、1回ずつご購入ください。</li>
            <li><strong>2. メールアドレスを入力して決済する</strong><br />このアドレスに視聴URLをお送りします。単発購入にYOORの会員登録は不要です。</li>
            <li><strong>3. 運営からのメールで視聴する</strong><br />過去の回はアーカイブの視聴URLを個別にご案内します。開催前の回は、ライブ参加情報と、アーカイブ公開後に視聴URLをお送りします。</li>
          </ol>
          <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
            <a
              href={siteConfig.urls.onlineSingle}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-kokihi px-8 py-4 font-bold text-white"
            >
              回を選んで単発購入する（1,500円）
            </a>
            <a
              href={siteConfig.urls.onlinePass}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-sumi px-8 py-4 font-bold"
            >
              全10回パスで参加する
            </a>
          </div>
          <p className="mt-5 text-sm leading-7 text-sumi/70">
            単発購入は選んだ1回のアーカイブが対象です。全10回パスは12,000円で全回のアーカイブをご覧いただけます。
          </p>
          <Link
            href="/tarobo"
            className="mt-8 inline-flex border-b border-sumi/40 pb-1 text-sm"
          >
            次は身近な山で体験する｜太郎坊の無料講座 →
          </Link>
        </div>
      </section>
      <ParticipationQuestions kind="online" />
    </>
  );
}
