import type React from "react";
import Link from "next/link";
import Image from "@/app/components/OptimizedImage";
import Breadcrumbs from "@/app/components/Breadcrumbs";
import JsonLd from "@/app/components/JsonLd";
import { buildMetadata, SITE_URL } from "@/lib/metadata";
import {
  access,
  buildEventJsonLd,
  copy,
  faqs,
  getApplicationState,
  getApplyCopy,
  getMetaDescription,
  getScheduleRows,
  getVisibleBlocks,
  heroImage,
  lecture,
  lineUrl,
  metaTitle,
  pagePath,
  phoneDisplay,
  phoneHref,
  reservationFormUrl,
  shouldShowFormButton,
  showDoorsOpen,
  venue,
  venueAddress,
  type ApplicationState,
} from "@/content/tarobo-lecture-0131";

// 申し込みの状態（before / open / closed）は、リクエストのたびにサーバー側で判定する。
// revalidate（一定時間ごとの再生成）にしない理由：Cloudflare（OpenNext）の増分キャッシュが既定の dummy のままなので、
// 5分ごとの再生成が保証されず、受付開始時刻を過ぎても受付開始前の表示が残るおそれがあるため。
export const dynamic = "force-dynamic";

export function generateMetadata() {
  return buildMetadata({ title: metaTitle, description: getMetaDescription(showDoorsOpen), path: pagePath });
}

const primaryButton = "inline-flex min-h-12 w-full items-center justify-center bg-ai px-6 py-3 text-center text-lg font-bold text-white transition-colors hover:bg-sumi-dark sm:w-auto";
const secondaryButton = "inline-flex min-h-12 w-full items-center justify-center border-2 border-ai bg-white px-6 py-3 text-center text-lg font-bold text-ai transition-colors hover:bg-paper sm:w-auto";
/** 日本語を文節で折り返す（B9/K1）。Chrome系は auto-phrase、それ以外は通常の折り返しになる */
const phraseWrap = "[word-break:auto-phrase]";
/** 見出し用：文節で折り返し、行の長さをそろえる */
const headingWrap = `${phraseWrap} [text-wrap:balance]`;

/**
 * 見出しを句の塊ごとに折り返す（B9/K1）。各塊は途中で折れない（inline-block＋nowrap）。
 * 空白はそのまま空白として残し、「、」の直後は <wbr> で折り返し位置にする。
 * auto-phrase が効かないブラウザ（Safari など）でも「総集／編」のような語の途中の改行を防ぐ。
 */
function Phrases({ text }: { text: string }) {
  const nodes: React.ReactNode[] = [];
  text.split(/(\s+)/).forEach((chunk, i) => {
    if (!chunk) return;
    if (/^\s+$/.test(chunk)) { nodes.push(" "); return; }
    chunk.split(/(?<=、)/).forEach((part, j) => {
      if (j > 0) nodes.push(<wbr key={`w${i}-${j}`} />);
      nodes.push(<span key={`p${i}-${j}`} className="inline-block whitespace-nowrap">{part}</span>);
    });
  });
  return <>{nodes}</>;
}

/**
 * 申し込みの定型句をひと塊にする（B9/K1）。文言は変えない。
 * - 「（昼／夜／両方）」: 括弧の途中（「（昼／夜／」「両方）」）で折れないよう nowrap の塊
 * - 「ご希望の部」「参加の部と人数」「昼の部」「夜の部」: 「の」と「部」の間で折れないよう .nobr（inline-block）の塊
 * - 「ご希望の部（昼／夜／両方）」: 全体を .nobr の塊にし、その中を「ご希望の部」と「（昼／夜／両方）」の2塊にする。
 *   行に収まれば一塊のまま送り、行より長い狭い幅でだけ2塊の間で折れる（はみ出さない）。
 */
const partChoice = "（昼／夜／両方）";
const partLabel = "ご希望の部";
const KEEP_CHOICE_RE = new RegExp(`(${partLabel}${partChoice}|${partChoice}|参加の部と人数|${partLabel}|昼の部|夜の部)`);
function choiceSpan(key: string | number) {
  return <span key={key} className="inline-block whitespace-nowrap">{partChoice}</span>;
}
function KeepChoice({ text }: { text: string }) {
  return <>{text.split(KEEP_CHOICE_RE).map((part, i) => {
    if (i % 2 === 0) return part;
    if (part === partChoice) return choiceSpan(i);
    if (part === partLabel + partChoice) {
      return <span key={i} className="nobr"><span className="nobr">{partLabel}</span><wbr />{choiceSpan("c")}</span>;
    }
    return <span key={i} className="nobr">{part}</span>;
  })}</>;
}

const textLink = "font-bold text-ai underline underline-offset-4";
/** 文中ではない独立したリンク。スマホで押しやすいよう高さ48px以上にする */
const standaloneLink = `inline-flex min-h-12 items-center ${textLink}`;

function LineButton() {
  return (
    <a href={lineUrl} target="_blank" rel="noopener noreferrer" className={primaryButton}>
      {copy.lineButton}<span className="sr-only">（新しいタブ）</span>
    </a>
  );
}

function PhoneLink() {
  return <a href={phoneHref} className={textLink}>{phoneDisplay}</a>;
}

/** ページ上部と末尾の申込案内（LINEが主、LINEを使わない方は申込欄へ） */
function ApplyLead({ state, showForm }: { state: ApplicationState; showForm: boolean }) {
  if (state === "before") return <p className="mt-6 font-bold leading-8 text-ai">{copy.opensNotice}</p>;
  if (state === "closed") return <p className="mt-6 font-bold leading-8 text-kokihi">{copy.closedNotice}</p>;
  return (
    <div className="mt-8">
      <LineButton />
      <p className="mt-4 leading-8"><KeepChoice text={copy.lineLead} /></p>
      <p className="mt-2 leading-8">{copy.usageLinkBefore}<a href="#apply" className={textLink}>{copy.usageLinkLabel}</a>{copy.usageLinkAfter}</p>
      <p className="mt-2"><a href="#no-line" className={standaloneLink}>{getApplyCopy(showForm).noLineLink} ↓</a></p>
    </div>
  );
}

export default function TaroboLecture0131Page() {
  const state = getApplicationState(new Date());
  const rows = getScheduleRows(showDoorsOpen);
  const showForm = shouldShowFormButton(reservationFormUrl);
  const blocks = getVisibleBlocks(state, showForm);
  const applyCopy = getApplyCopy(showForm);

  return (
    <>
      <Breadcrumbs items={[{ name: "トップ", path: "/" }, { name: lecture.title, path: pagePath }]} />
      {buildEventJsonLd({ siteUrl: SITE_URL, state, showDoors: showDoorsOpen }).map((data) => <JsonLd key={data["@id"]} data={data} />)}

      {/* ファーストビュー */}
      <section className={`border-b border-sumi/15 bg-paper ${phraseWrap}`}>
        <div className="mx-auto grid max-w-6xl lg:grid-cols-[1.1fr_0.9fr]">
          <div className="relative min-h-[240px] lg:order-2 lg:min-h-full">
            <Image src={heroImage.src} alt={heroImage.alt} fill priority sizes="(max-width: 1024px) 100vw, 45vw" className="object-cover object-center" />
          </div>
          <div className="px-5 py-10 md:px-12 md:py-16 lg:order-1">
            <h1 className="[text-wrap:balance] font-serif text-4xl font-bold leading-tight text-sumi-dark md:text-5xl"><Phrases text={lecture.title} /></h1>
            <p className="[text-wrap:balance] mt-4 font-serif text-xl font-bold leading-8 text-ai md:text-2xl"><Phrases text={lecture.subtitle} /></p>
            <p className="mt-5 leading-8">語り手　{lecture.speaker}（{lecture.speakerKana}）</p>
            <div className="mt-6 border-y border-sumi/20 py-5">
              <p className="font-serif text-2xl font-bold text-sumi-dark">{lecture.dateLabel}</p>
              <ul className="mt-3 space-y-1 text-lg leading-8">
                {rows.map((row) => <li key={row.key}><span className="font-bold">{row.label}</span>　{row.start}〜{row.end}</li>)}
              </ul>
              <p className="mt-3 text-lg font-bold">{venue.name}</p>
              <p className="mt-1 font-bold text-kokihi">{lecture.feeLabel}</p>
            </div>
            <ApplyLead state={state} showForm={showForm} />
          </div>
        </div>
      </section>

      <article className={`mx-auto max-w-4xl px-5 py-12 md:py-16 ${phraseWrap}`}>
        {/* 日時と会場 */}
        <section aria-labelledby="schedule-title">
          <h2 id="schedule-title" className={`${headingWrap} text-3xl font-bold text-sumi-dark`}>日時と会場</h2>
          <p className="mt-5 text-xl font-bold text-ai">{lecture.dateLabel}</p>
          <table className="mt-5 w-full border border-sumi/15 bg-white text-left leading-7">
            <thead className="bg-paper text-sm">
              <tr>
                <th scope="col" className="border-b border-sumi/15 px-2 py-3 sm:px-4">部</th>
                {showDoorsOpen && <th scope="col" className="border-b border-sumi/15 px-2 py-3 sm:px-4">開場</th>}
                <th scope="col" className="border-b border-sumi/15 px-2 py-3 sm:px-4">講演の時間</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.key} className="border-b border-sumi/10 last:border-b-0">
                  <th scope="row" className="px-2 py-4 sm:px-4 font-bold">{row.label}</th>
                  {"doorsOpen" in row && <td className="px-2 py-4 sm:px-4 text-lg">{row.doorsOpen}</td>}
                  <td className="px-2 py-4 sm:px-4 text-lg font-bold">
                    <time dateTime={`2027-01-31T${row.start}:00+09:00`}>{row.start}</time>〜{row.end}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-5 leading-8">{lecture.everyone}</p>
          <p className="mt-5 leading-8">会場は{venue.name}です。<br />{venueAddress}</p>
          <p className="mt-5 leading-8">{copy.freeNotice}<br /><strong>{copy.closesNotice.split(lecture.closesLabel).flatMap((part, i) => i === 0 ? [part] : [<span key={i} className="inline-block whitespace-nowrap">{lecture.closesLabel}</span>, part])}</strong></p>
        </section>

        {/* この講演会について */}
        <section aria-labelledby="about-title" className="mt-14">
          <h2 id="about-title" className={`${headingWrap} text-3xl font-bold text-sumi-dark`}>この講演会について</h2>
          <p className="mt-5 leading-8">{lecture.about}</p>
          <p className="mt-4 leading-8"><KeepChoice text={lecture.sameContent} /></p>
          <div className="mt-8 flex items-center gap-5 border-y border-sumi/15 py-6">
            <Image src="/profile.png" alt="前川真司" width={80} height={100} sizes="80px" className="h-24 w-20 object-cover" />
            <div><p className="text-sm text-sumi/80">語り手</p><Link href="/profile" className={standaloneLink}>前川真司のプロフィール</Link></div>
          </div>
        </section>

        {/* 申し込みのしかた */}
        <section id="apply" aria-labelledby="apply-title" className="mt-14 scroll-mt-24 border-l-4 border-kokihi bg-paper p-6 md:p-8">
          <h2 id="apply-title" className={`${headingWrap} text-3xl font-bold text-sumi-dark`}>申し込みのしかた</h2>
          {state === "before" && <p className="mt-5 text-lg font-bold leading-8 text-ai">{copy.opensNotice}</p>}
          {state === "closed" && <p className="mt-5 text-lg font-bold leading-8 text-kokihi">{copy.closedNotice}</p>}
          {state === "closed" && blocks.phoneLinks && <p className="mt-4 leading-8">{copy.closedPhoneBefore}<PhoneLink />{copy.closedPhoneAfter}</p>}
          {blocks.lineButton && <>
            <p className="mt-5 leading-8">{applyCopy.oneMethod}</p>
            <p className="mt-4 leading-8"><KeepChoice text={copy.privacy} /></p>

            <ol className="mt-8 space-y-8">
              {copy.lineSteps.map((step, index) => (
                <li key={step} className="flex gap-4">
                  <span aria-hidden="true" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-kokihi font-serif text-lg text-white">{index + 1}</span>
                  <div className="min-w-0 flex-1">
                    {index === 0 && <div className="mb-4"><LineButton /></div>}
                    <p className="leading-8"><KeepChoice text={step} /></p>
                    {index === 1 && (
                      <blockquote className="mt-4 border border-sumi/15 bg-white px-5 py-4 leading-8">
                        {copy.lineMessageExample.map((line) => <span key={line} className="block"><KeepChoice text={line} /></span>)}
                      </blockquote>
                    )}
                  </div>
                </li>
              ))}
            </ol>

            <section id="no-line" aria-labelledby="no-line-title" className="mt-10 scroll-mt-24 border-t border-sumi/15 pt-8">
              <h3 id="no-line-title" className={`${headingWrap} text-2xl font-bold text-sumi-dark`}>{copy.noLineTitle}</h3>
              <ul className="mt-6 space-y-8">
                <li>
                  {blocks.formButton && <>
                    <a href={reservationFormUrl} target="_blank" rel="noopener noreferrer" className={secondaryButton}>
                      {copy.formButton}<span className="sr-only">（新しいタブ）</span>
                    </a>
                    <p className="mt-4 leading-8">{copy.formText}</p>
                  </>}
                  {blocks.formPreparing && <p className="border border-sumi/15 bg-white px-5 py-4 font-bold leading-8">{copy.formPreparing}</p>}
                </li>
                {blocks.phoneLinks && <li>
                  <p className="mb-4 leading-8">{copy.phoneLead}</p>
                  <a href={phoneHref} className={`${secondaryButton} flex-col gap-1 sm:flex-row sm:gap-3`}>
                    <span>{copy.phoneButton}</span><span className="whitespace-nowrap text-xl tracking-wide">{phoneDisplay}</span>
                  </a>
                  <p className="mt-4 leading-8"><KeepChoice text={copy.phoneText} /></p>
                </li>}
              </ul>
            </section>

            <p className="mt-10 font-bold leading-8">{copy.dayBeforeNotice}</p>
          </>}
        </section>

        {/* アクセス */}
        <section aria-labelledby="access-title" className="mt-14">
          <h2 id="access-title" className={`${headingWrap} text-3xl font-bold text-sumi-dark`}>アクセス</h2>
          <p className="mt-5 text-xl font-bold text-ai">{venue.name}</p>
          <p className="mt-1 leading-8">{venueAddress}</p>
          {access.map((item) => (
            <div key={item.title} className="mt-6">
              <h3 className="text-lg font-bold">{item.title}</h3>
              <p className="mt-2 leading-8">{item.body}</p>
            </div>
          ))}
        </section>

        {/* よくある質問 */}
        <section aria-labelledby="faq-title" className="mt-14">
          <h2 id="faq-title" className={`${headingWrap} text-3xl font-bold text-sumi-dark`}>よくある質問</h2>
          <dl className="mt-6 divide-y divide-sumi/15 border-y border-sumi/15">
            {faqs.filter((faq) => state !== "before" || faq.showBeforeOpen).map((faq) => (
              <div key={faq.question} className="py-5">
                <dt className="font-bold leading-8"><KeepChoice text={faq.question} /></dt>
                <dd className="mt-2 leading-8"><KeepChoice text={faq.answer} /></dd>
              </div>
            ))}
          </dl>
        </section>

        {/* 主催 */}
        <section aria-labelledby="contact-title" className="mt-14">
          <h2 id="contact-title" className={`${headingWrap} text-3xl font-bold text-sumi-dark`}>主催</h2>
          <dl className="mt-5 grid grid-cols-[4em_1fr] gap-x-5 gap-y-3 border border-sumi/15 bg-white p-6 leading-8">
            <dt className="font-bold">主催</dt><dd>{lecture.organizer}</dd>
          </dl>
          <p className="mt-4 text-sm leading-7 text-sumi/80 [overflow-wrap:anywhere]">{copy.pageUrlNotice}</p>
        </section>

        {/* 末尾の申込案内 */}
        <section aria-labelledby="closing-title" className="mt-14 border-t-4 border-ai bg-white p-6 md:p-8">
          <h2 id="closing-title" className={`${headingWrap} text-2xl font-bold text-sumi-dark md:text-3xl`}>{copy.closingTitle}</h2>
          {blocks.lineButton && <p className="mt-4 font-bold leading-8">{copy.closingDeadline}</p>}
          <ApplyLead state={state} showForm={showForm} />
        </section>

        <p className="mt-10"><Link href="/" className={`text-sm ${standaloneLink}`}>前川史観のトップページへ戻る</Link></p>
      </article>
    </>
  );
}
