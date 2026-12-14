import Image from "./OptimizedImage";
import Link from "next/link";
import { siteConfig } from "@/content/site";

/** 冒頭は歴史の魅力と講座選びへの入口1つ。開催別の案内は #lectures に集約する。 */
export default function HeroSalonChooser() {
  return (
    <section className="relative overflow-hidden border-b border-sumi/15" aria-labelledby="home-hero-title">
      <div className="pointer-events-none absolute right-[-9rem] top-8 h-[28rem] w-[28rem] opacity-[0.07] md:right-[-2rem] md:h-[42rem] md:w-[42rem]">
        <Image
          src="/kamon.png"
          alt=""
          fill
          priority
          sizes="(max-width: 768px) 448px, 672px"
          className="object-contain"
        />
      </div>
      <div className="relative mx-auto max-w-6xl px-5 py-10 md:py-24">
        <p className="text-xs font-bold tracking-[0.24em] text-kokihi md:text-sm">
          {siteConfig.project}｜{siteConfig.person}
        </p>
        <h1 id="home-hero-title" className="mt-4 max-w-5xl text-4xl font-bold leading-[1.25] tracking-[0.02em] text-sumi-dark md:mt-6 md:text-6xl lg:text-7xl md:leading-[1.18]">
          <span className="inline-block">語られなかった</span><span className="inline-block">歴史に、</span>
          <br />
          <span className="text-kokihi">近江から光を。</span>
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-7 text-sumi/80 md:mt-7 md:text-lg md:leading-8">
          前川真司と、身近な山や土地に残る物語から、近江の歴史をたどります。
          歴史に詳しくなくても、「なぜだろう」という関心から参加できます。
        </p>
        <div className="mt-7">
          <Link href="#lectures" className="inline-flex min-h-12 items-center bg-ai px-6 py-4 font-bold text-white transition-colors hover:bg-sumi-dark">
            参加できる講座を見る <span className="ml-3" aria-hidden="true">↓</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
