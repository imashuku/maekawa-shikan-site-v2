import Link from "next/link";
import { activities } from "@/content/activities";
import { formatSessionDate } from "@/lib/salon-schedule";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: "活動報告｜それはまことですか？（前川史観プロジェクト）",
  description:
    "前川真司が各地で行った講演や勉強会の記録。「それはまことですか？」を通じて、近江の歴史の深層を伝え続けています。",
  path: "/activities",
});


export default function ActivitiesPage() {
  return (
    <div className="min-h-screen bg-kinari">
      {/* Page Title */}
      <section className="pt-12 md:pt-20 pb-12 md:pb-16 px-5 md:px-6">
        <div className="max-w-4xl mx-auto text-center">
          <span className="text-kokihi text-xs font-bold tracking-widest mb-4 block">
            ACTIVITIES
          </span>
          <h1 className="text-3xl md:text-4xl font-serif font-bold text-sumi-dark mb-6">
            活動報告
          </h1>
          <p className="text-sumi/80 font-serif leading-relaxed">
            前川真司が各地で行った講演や勉強会の記録です。
            <br />
            「それはまことですか？」を通じて、近江の歴史の深層を伝え続けています。
          </p>
        </div>
      </section>

      {/* Activities List */}
      <section className="pb-20 md:pb-24 px-5 md:px-6">
        <div className="max-w-4xl mx-auto space-y-10 md:space-y-12">
          {activities.map((activity, index) => (
            <article
              key={activity.id}
              id={activity.id}
              className="scroll-mt-24 bg-white p-6 md:p-12 shadow-lg border border-sumi/10 relative"
            >
              {/* Corner Decorations */}
              <div className="absolute -top-3 -left-3 w-6 h-6 border-l-2 border-t-2 border-kokihi"></div>
              <div className="absolute -bottom-3 -right-3 w-6 h-6 border-r-2 border-b-2 border-kokihi"></div>

              {/* Activity Number */}
              <span className="text-kokihi text-xs font-bold tracking-widest mb-4 block">
                REPORT {String(index + 1).padStart(2, "0")}
              </span>

              {/* Date & Location & Organizer */}
              <div className="flex flex-wrap gap-4 mb-4 text-sm text-sumi/70 font-serif">
                <span className="flex items-center gap-2">
                  <span className="w-4 h-4 inline-block bg-kokihi/10 rounded-full"></span>
                  {formatSessionDate(activity.isoDate)}
                </span>
                <span className="flex items-center gap-2">
                  <span className="w-4 h-4 inline-block bg-sumi/10 rounded-full"></span>
                  {activity.location}
                </span>
                {activity.organizer ? <span className="flex items-center gap-2">
                  <span className="w-4 h-4 inline-block bg-sumi/10 rounded-full"></span>
                  主催：{activity.organizer}
                </span> : null}
              </div>

              {/* Title */}
              <h2 className="text-2xl md:text-3xl font-serif font-bold text-sumi-dark mb-4">
                {activity.title}
              </h2>

              {/* Theme */}
              <div className="bg-kinari p-4 mb-6 border-l-4 border-kokihi">
                <p className="text-sumi text-sm md:text-base leading-relaxed">
                  <span className="text-kokihi font-bold">テーマ：</span>
                  {activity.theme}
                </p>
              </div>

              {/* Description */}
              <p className="text-sumi text-sm md:text-base leading-relaxed md:leading-loose mb-8">
                {activity.description}
              </p>

              {activity.href ? <Link href={activity.href} className="mb-8 inline-block font-bold text-ai underline underline-offset-4">講演の開催報告を見る →</Link> : null}

              {/* Topics */}
              <div>
                <h3 className="text-sm font-bold text-kokihi mb-4 tracking-widest">
                  講演トピック
                </h3>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 md:gap-3">
                  {activity.topics.map((topic, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2 text-sm md:text-base text-sumi leading-relaxed"
                    >
                      <span className="text-kokihi mt-1">・</span>
                      {topic}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-sumi-dark text-kinari py-20">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-2xl md:text-3xl font-serif font-bold mb-6">
            講演のご依頼について
          </h2>
          <p className="text-kinari/80 font-serif leading-relaxed mb-10">
            企業研修、地域イベント、教育機関など、
            <br />
            様々な場での講演を承っております。
            <br />
            「それはまことですか？」を通じて、歴史の新たな視点をお届けします。
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center bg-kokihi text-white px-8 py-4 hover:bg-white hover:text-sumi-dark transition-all duration-300 shadow-lg font-serif font-bold"
          >
            講演のご依頼・お問い合わせ
          </Link>
        </div>
      </section>

    </div>
  );
}
