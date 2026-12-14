// GENERATED from scripts/notogawa-templates/feature.tsx.template + src/content/notogawa.ts — DO NOT EDIT
import FreeLectureFeature from "./FreeLectureFeature";
import { notogawaLecture as lecture } from "@/content/notogawa";
import { formatSessionDate } from "@/lib/salon-schedule";

export default function NotogawaFeature() {
  return (
    <FreeLectureFeature
      id="notogawa-feature"
      eyebrow="能登川｜秋の文化祭"
      title={lecture.title}
      subtitle={lecture.subtitle}
      description="身近な遺跡や猪子山、今のまちへ。前川真司が語る東近江一万三千年の物語で、見慣れた能登川の景色を見つめ直します。"
      dates={[formatSessionDate(lecture.isoDate)]}
      time={`${lecture.start}〜${lecture.end}（終了予定）`}
      doors={`${lecture.doors}開場`}
      venue={lecture.venue}
      participation="申込不要・当日そのまま会場へ"
      image="/notogawa-flyer-front.png"
      imageAlt="講演会チラシに使用された能登川の風景"
      flyerPhoto
      href="/notogawa"
    />
  );
}
