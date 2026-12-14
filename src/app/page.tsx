import EngagementWays from "./components/EngagementWays";
import FreeExperience from "./components/FreeExperience";
import HeroSalonChooser from "./components/HeroSalonChooser";
import ProfileTeaser from "./components/ProfileTeaser";
import PublicationRoad from "./components/PublicationRoad";
import StoryHighlights from "./components/StoryHighlights";
import TaroboFeature from "./components/TaroboFeature";
import Tarobo0131Feature from "./components/Tarobo0131Feature";
import HideAfter from "./components/HideAfter";
import Phrases from "./components/Phrases";
import UpcomingSalonGrid from "./components/UpcomingSalonGrid";
import SalonParticipationChoices from "./components/SalonParticipationChoices";
import { getUpcomingTaroboNights } from "@/lib/salon-schedule";
import { isLectureOver, lectureEndsAt } from "@/content/tarobo-lecture-0131";

// 次回表示を切り替えるため、静的生成の結果を定期的に作り直す
export const revalidate = 300;

export default function Home() {
  const hasTaroboNights = getUpcomingTaroboNights().length > 0;
  // 1/31 総集編は、夜の部が終わるまで案内する（終了後はサーバー側で外し、古い配信はブラウザ側で消す）
  const has0131Lecture = !isLectureOver();
  const hasUpcomingFreeLecture = hasTaroboNights || has0131Lecture;

  const freeLectureSection = (
    <section className="border-y border-sumi/15 bg-paper [word-break:auto-phrase]" aria-labelledby="free-lectures-title">
      <div className="mx-auto max-w-3xl px-5 py-12 md:py-16">
        <p className="text-sm font-bold tracking-[0.16em] text-ai">会場で参加｜無料で楽しむ、近江の歴史</p>
        <h2 id="free-lectures-title" className="mt-4 font-serif text-3xl font-bold leading-snug md:text-4xl"><Phrases parts={["参加無料で、", "前川さんの", "講演を", "聴くチャンス！"]} /></h2>
        <p className="mt-5 text-lg leading-8 text-sumi/80 md:text-xl">太郎坊の山に残る物語を、前川真司とたどります。</p>
      </div>
      <div className="mx-auto max-w-3xl px-5 pb-12 md:pb-16">
        <div className="space-y-8">
          <TaroboFeature />
          <Tarobo0131Feature />
        </div>
      </div>
    </section>
  );

  return (
    <>
      <HeroSalonChooser />
      <div id="lectures" className="scroll-mt-16 md:scroll-mt-20">
        <SalonParticipationChoices />
        <UpcomingSalonGrid />
        {/* 1/31 だけが理由で出している場合は、終了時刻を過ぎたら欄ごと消す */}
        {hasUpcomingFreeLecture && (hasTaroboNights
          ? freeLectureSection
          : <HideAfter until={lectureEndsAt}>{freeLectureSection}</HideAfter>)}
      </div>
      <FreeExperience />
      <ProfileTeaser />
      <StoryHighlights />
      <PublicationRoad />
      <EngagementWays />
    </>
  );
}
