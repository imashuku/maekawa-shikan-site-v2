import Link from "next/link";
import { getUpcomingRealSalon, realLineRegistrationUrl, siteConfig } from "@/content/site";
import { getOpenRealEvent } from "@/lib/real-events";
import { getNextRealSession } from "@/lib/salon-schedule";
import ApplicationForm from "./ApplicationForm";

export const dynamic = "force-dynamic";

export default async function ApplyPage() {
  const event = await getOpenRealEvent().catch((error) => {
    console.error("Apply page event fetch error:", error);
    return null;
  });

  if (event) {
    return <ApplicationForm event={event} />;
  }

  const nextSession = getUpcomingRealSalon();
  const scheduled = getNextRealSession();
  const lineRegistration = scheduled?.registrationViaLine === true;
  const lineUrl = lineRegistration ? realLineRegistrationUrl(scheduled.isoDate) : nextSession.cta.href;

  return (
    <section className="min-h-[70vh] py-20">
      <div className="mx-auto max-w-2xl px-5 text-center">
        <p className="text-xs font-bold tracking-[0.24em] text-kokihi">
          REAL SALON
        </p>
        <h1 className="mt-5 text-balance text-3xl font-bold md:text-5xl">
          {lineRegistration ? "LINEで参加を申し込む" : "Web受付を準備中です"}
        </h1>
        <p className="mt-6 leading-8 text-sumi/70">
          {nextSession.date} {nextSession.time}｜{nextSession.venue}。{nextSession.note}
        </p>
        <p className="mt-3 text-sm leading-7">LINEが開かない方は<a className="underline" href={siteConfig.urls.line}>公式LINE</a>から「{nextSession.date} {lineRegistration ? "参加します" : "参加希望"}」とお送りください。{lineRegistration ? "お名前・参加人数を添えてお送りください。運営からの返信をもって参加確定となります。" : "参加希望の連絡だけで申込確定にはなりません。"}</p>
        <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
          <a
            href={lineUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#057538] px-7 py-4 font-bold text-white"
          >
            {lineRegistration ? "LINEで参加を申し込む" : "参加希望をLINEで伝える"}
          </a>
          <Link
            href="/real"
            className="border border-sumi px-7 py-4 font-bold"
          >
            リアルサロンへ戻る
          </Link>
        </div>
      </div>
    </section>
  );
}
