import Image from "./OptimizedImage";
import Link from "next/link";
import Phrases from "./Phrases";

/** 太郎坊・能登川の無料講演案内に共通のレイアウトと文字組み。 */
export default function FreeLectureFeature({
  id, eyebrow, title, subtitle, wrapPhrases = false, description, dates, time, doors, venue, participation, image, imageAlt, flyerPhoto = false, href,
}: {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  /** 見出しと副題を句の塊ごとに折り返す（語の途中で改行させない） */
  wrapPhrases?: boolean;
  description: string;
  dates: readonly string[];
  /** 複数の時間帯を渡すと、それぞれを途中で折り返さない塊として並べる */
  time: string | readonly string[];
  doors?: string;
  venue: string;
  participation: string;
  image: string;
  imageAlt: string;
  flyerPhoto?: boolean;
  href: string;
}) {
  return (
    <section className="flex h-full flex-col overflow-hidden border border-sumi/15 bg-white" aria-labelledby={`${id}-title`}>
      <div className="relative aspect-video shrink-0 overflow-hidden bg-paper">
        {flyerPhoto ? (
          // 元チラシの風景部分だけを表示。画像を生成・改変せず、文字や装飾を表示範囲から外す。
          <Image src={image} alt={imageAlt} width={1055} height={1491} sizes="(max-width: 767px) 230vw, 1250px" className="absolute -left-[65%] -top-[45%] h-auto w-[230%] max-w-none" />
        ) : (
          <Image src={image} alt={imageAlt} fill sizes="(max-width: 767px) 100vw, 550px" className="object-cover object-center" />
        )}
      </div>
      <div className="flex flex-1 flex-col p-6 md:p-7">
        <div className="flex items-center justify-between gap-3">
          <p className="text-sm font-bold tracking-wider text-ai">{eyebrow}</p>
          <span className="shrink-0 rounded-full bg-paper px-3 py-1 text-sm font-bold text-kokihi">参加無料</span>
        </div>
        <h3 id={`${id}-title`} className="mt-4 font-serif text-3xl font-bold leading-tight text-sumi-dark">{wrapPhrases ? <Phrases text={title} /> : title}</h3>
        <p className="mt-3 text-base font-bold leading-7 text-ai">{wrapPhrases ? <Phrases text={subtitle} /> : subtitle}</p>
        <p className="mt-4 text-base leading-7 text-sumi/80">{description}</p>
        <dl className="mt-6 grid grid-cols-[3em_1fr] gap-x-3 gap-y-3 border-t border-sumi/15 pt-5 text-base leading-7">
          <dt className="font-bold text-ai">日程</dt><dd className="flex flex-wrap gap-x-3">{dates.map(date => <span key={date} className="whitespace-nowrap">{date}</span>)}</dd>
          <dt className="font-bold text-ai">時間</dt>{typeof time === "string" ? <dd className="flex flex-wrap gap-x-2"><span>{time}</span>{doors && <span className="whitespace-nowrap">{doors}</span>}</dd> : <dd>{time.map(t => <span key={t} className="block whitespace-nowrap">{t}</span>)}{doors && <span className="block whitespace-nowrap">{doors}</span>}</dd>}
          <dt className="font-bold text-ai">会場</dt><dd>{venue.includes(" ") ? <>{venue.slice(0, venue.lastIndexOf(" "))} <span className="whitespace-nowrap">{venue.slice(venue.lastIndexOf(" ") + 1)}</span></> : venue}</dd>
          <dt className="font-bold text-ai">参加</dt><dd>{participation}</dd>
        </dl>
        <div className="mt-auto pt-6">
          <Link href={href} aria-label={`${title}の内容・参加方法を見る`} className="inline-flex min-h-12 w-full items-center justify-center bg-ai px-5 py-3 text-base font-bold text-white transition-colors hover:bg-sumi-dark">内容・参加方法を見る<span aria-hidden="true" className="ml-3">→</span></Link>
        </div>
      </div>
    </section>
  );
}
