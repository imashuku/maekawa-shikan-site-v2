import { siteConfig } from "@/content/site";

const consultationTypes = [
  {
    title: "講演・研修",
    body: "企業、学校、地域団体、文化活動など。目的と時間に合わせてテーマを組み立てます。",
  },
  {
    title: "取材・出演",
    body: "近江史、地域の物語、歴史コンテンツづくりについての取材・出演相談。",
  },
  {
    title: "企画・協業",
    body: "ツアー、教材、地域企画、出版、映像など、前川史観を活かした共同制作。",
  },
] as const;

export default function ContactPage() {
  return (
    <>
      <section className="border-b border-sumi/15 bg-paper py-16 md:py-24">
        <div className="mx-auto max-w-5xl px-5">
          <p className="text-xs font-bold tracking-[0.24em] text-kokihi">
            CONTACT
          </p>
          <h1 className="mt-5 text-4xl font-bold md:text-6xl">
            前川史観を、
            <br />
            新しい場へ。
          </h1>
          <p className="mt-7 max-w-3xl leading-8 text-sumi/75">
            講演、取材、教育、地域企画などのご相談を、公式LINE・メールで受け付けています。
          </p>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-5xl px-5">
          <div className="grid gap-px border border-sumi/15 bg-sumi/15 md:grid-cols-3">
            {consultationTypes.map((item) => (
              <article key={item.title} className="bg-white p-7">
                <h2 className="text-xl font-bold">{item.title}</h2>
                <p className="mt-4 text-sm leading-7 text-sumi/70">
                  {item.body}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-12 border-l-4 border-[#057538] bg-paper p-7 md:p-10">
            <p className="text-xs font-bold tracking-[0.2em] text-[#078c40]">
              HOW TO CONTACT
            </p>
            <h2 className="mt-3 text-2xl font-bold md:text-3xl">
              LINE・メールでご相談ください
            </h2>
            <p className="mt-5 leading-8 text-sumi/70">
              お名前、所属、希望内容、希望時期、折り返し先をお送りいただくと、その後のご案内がスムーズです。
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href={siteConfig.urls.line}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center bg-[#057538] px-8 py-4 font-bold text-white"
              >
                公式LINEを開く
              </a>
              <a
                href={`mailto:${siteConfig.operator.email}`}
                className="inline-flex items-center justify-center border border-sumi/30 bg-white px-8 py-4 font-bold text-sumi"
              >
                メールで問い合わせる
              </a>
            </div>
            <p className="mt-5 break-all text-sm leading-7 text-sumi/75">
              メール：<a href={`mailto:${siteConfig.operator.email}`} className="underline underline-offset-4">{siteConfig.operator.email}</a>
            </p>
          </div>
        </div>
      </section>

      <section id="operator" aria-labelledby="operator-title" className="scroll-mt-24 border-t border-sumi/15 bg-paper py-16 md:py-20">
        <div className="mx-auto max-w-5xl px-5">
          <p className="text-xs font-bold tracking-[0.2em] text-kokihi">運営について</p>
          <h2 id="operator-title" className="mt-4 text-2xl font-bold md:text-3xl">「それはまことですか？」の運営情報</h2>
          <p className="mt-6 max-w-3xl leading-8 text-sumi/80">
            「{siteConfig.project}」は、{siteConfig.person}を講師・語り手として、近江の歴史を学ぶ講座や歴史コンテンツをお届けするサービスです。
            「{siteConfig.brand}」は、{siteConfig.person}が近江から日本史を読み解く視点を表しています。
          </p>
          <p className="mt-4 max-w-3xl leading-8 text-sumi/80">
            本サイトとサービスは{siteConfig.operator.name}が運営し、講座の企画・運営およびお問い合わせ対応を担当しています。
          </p>
          <dl className="mt-8 border-t border-sumi/20 text-sm leading-7 md:text-base">
            {[
              ["サービス名", siteConfig.project],
              ["主な活動", "歴史講座・講演会、オンライン歴史ラウンジ、歴史コンテンツの制作・発信"],
              ["運営会社", siteConfig.operator.name],
              ["代表者", siteConfig.operator.representative],
              ["講師・語り手", siteConfig.person],
              ["運営会社所在地", `〒${siteConfig.operator.postalCode} ${siteConfig.operator.address}`],
            ].map(([label, value]) => (
              <div key={label} className="grid gap-1 border-b border-sumi/15 py-4 sm:grid-cols-[10rem_1fr] sm:gap-6">
                <dt className="font-bold">{label}</dt>
                <dd className="min-w-0 text-sumi/80">{value}</dd>
              </div>
            ))}
            <div className="grid gap-1 border-b border-sumi/15 py-4 sm:grid-cols-[10rem_1fr] sm:gap-6">
              <dt className="font-bold">メール</dt>
              <dd className="min-w-0 break-all"><a href={`mailto:${siteConfig.operator.email}`} className="text-ai underline underline-offset-4">{siteConfig.operator.email}</a></dd>
            </div>
            <div className="grid gap-1 border-b border-sumi/15 py-4 sm:grid-cols-[10rem_1fr] sm:gap-6">
              <dt className="font-bold">電話</dt>
              <dd><a href={siteConfig.operator.phoneHref} className="text-ai underline underline-offset-4">{siteConfig.operator.phone}</a></dd>
            </div>
            <div className="grid gap-1 border-b border-sumi/15 py-4 sm:grid-cols-[10rem_1fr] sm:gap-6">
              <dt className="font-bold">運営会社Webサイト</dt>
              <dd className="min-w-0 break-all"><a href={siteConfig.operator.website} target="_blank" rel="noopener noreferrer" className="text-ai underline underline-offset-4">{siteConfig.operator.website}<span className="sr-only">（新しいタブ）</span></a></dd>
            </div>
          </dl>
        </div>
      </section>
    </>
  );
}
