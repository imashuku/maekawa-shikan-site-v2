import FreeLectureFeature from "./FreeLectureFeature";
import { formatSessionDate, getUpcomingTaroboNights } from "@/lib/salon-schedule";

export default function TaroboFeature() {
  const dates = getUpcomingTaroboNights().map((night) => formatSessionDate(night.isoDate));

  if (dates.length === 0) return null;

  return (
    <FreeLectureFeature
      id="tarobo-feature"
      eyebrow="太郎坊｜今後の開催日程"
      title="天狗の山のひみつ"
      subtitle="太郎坊さん、三夜の謎とき"
      description="山のひみつ、そこから見える歴史、山をつないできた人たち。前川真司と、いつもの太郎坊を見つめ直す三夜です。"
      dates={dates}
      time="各回17:30〜19:30"
      venue="太郎坊自治会館"
      participation="予約優先・当日受付も可"
      image="/tarobo-three-nights.jpg"
      imageAlt="水田に映る赤神山と太郎坊宮"
      href="/tarobo"
    />
  );
}
