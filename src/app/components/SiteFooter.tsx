import Link from "next/link";
import { siteConfig } from "@/content/site";
import Phrases from "./Phrases";

export default function SiteFooter() {
  return (
    <footer className="border-t border-sumi/15 bg-sumi-dark text-kinari">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-2">
        <div>
          <p className="font-serif text-2xl font-bold text-kinari">
            {siteConfig.brand}
          </p>
          <p className="mt-2 text-sm text-kinari/65">
            {siteConfig.project}｜{siteConfig.person}
          </p>
          <p className="mt-5 max-w-sm text-xs leading-6 text-kinari/70">
            <Phrases parts={["近江から", "日本史を", "読み替え、", "まだ", "語られていない", "物語をひらく。"]} />
          </p>
          <div className="mt-6 border-t border-kinari/20 pt-5 text-xs leading-7 text-kinari/80">
            <p>サービス名：{siteConfig.project}</p>
            <p>講師・語り手：{siteConfig.person}</p>
            <p>運営：{siteConfig.operator.name}</p>
            <p className="mt-2 break-all">
              <a href={`mailto:${siteConfig.operator.email}`} className="underline underline-offset-4">{siteConfig.operator.email}</a>
            </p>
            <p><a href={siteConfig.operator.phoneHref} className="underline underline-offset-4">{siteConfig.operator.phone}</a></p>
            <Link href="/contact#operator" className="mt-2 inline-block underline underline-offset-4">運営情報・所在地を見る</Link>
          </div>
        </div>
        <nav
          aria-label="フッターナビゲーション"
          className="grid grid-cols-2 gap-x-8 gap-y-3 text-sm md:justify-self-end"
        >
          <Link href="/online">オンラインで参加</Link>
          <Link href="/real">会場で参加</Link>
          <Link href="/notogawa"><Phrases parts={["能登川講演会の", "開催報告"]} /></Link>
          <Link href="/activities">活動報告</Link>
          <Link href="/profile">前川真司</Link>
          <Link href="/publication">出版への道</Link>
          <Link href="/contact">お問い合わせ</Link>
          <Link href="/contact#operator">運営情報</Link>
          <a
            href={siteConfig.urls.line}
            target="_blank"
            rel="noopener noreferrer"
          >
            公式LINE
          </a>
        </nav>
      </div>
      <div className="border-t border-kinari/10 px-5 py-5 text-center text-[11px] tracking-widest text-kinari/65">
        © {new Date().getFullYear()} Shinji Maekawa
      </div>
    </footer>
  );
}
