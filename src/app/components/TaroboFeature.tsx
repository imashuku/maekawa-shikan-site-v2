import Image from "next/image";
import Link from "next/link";

export default function TaroboFeature() {
  return (
    <section className="border-b border-sumi/15 bg-[#e9f0f2]" aria-labelledby="tarobo-feature-title">
      <div className="mx-auto grid max-w-6xl md:grid-cols-[1fr_1fr]">
        <div className="relative min-h-60 md:min-h-[440px]">
          <Image
            src="/tarobo-three-nights.jpg"
            alt="水田に映る赤神山と太郎坊宮"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover object-center"
          />
        </div>
        <div className="flex flex-col justify-center px-5 py-10 md:px-12 md:py-14">
          <p className="text-xs font-bold tracking-[0.22em] text-ai">初めて体験する｜参加無料</p>
          <h2 id="tarobo-feature-title" className="mt-4 font-serif text-3xl font-bold leading-tight text-sumi-dark md:text-5xl">
            天狗の山のひみつ
          </h2>
          <p className="mt-3 text-lg font-bold text-ai">太郎坊さん、三夜の謎とき</p>
          <p className="mt-6 max-w-lg leading-8 text-sumi/80">
            前川真司と、いつも見ている太郎坊をもう一度見つめる三夜。
            山そのもの、山から見える歴史、そして山をつないできた人たちの話を、太郎坊会館で聞きます。
            歴史に詳しくなくても大丈夫。ご家族・ご友人との参加も歓迎です。
          </p>
          <p className="mt-5 text-sm font-bold leading-7 text-ai">
            2026/10/18（日）・2026/11/08（日）・2026/11/28（土）<br />
            各回17:30〜19:30｜太郎坊会館｜参加無料
          </p>
          <Link
            href="/tarobo"
            className="mt-7 inline-flex min-h-12 w-fit items-center bg-ai px-6 py-3 font-bold text-white transition-colors hover:bg-sumi-dark"
          >
            三夜の内容と参加方法を見る <span aria-hidden="true" className="ml-3">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
