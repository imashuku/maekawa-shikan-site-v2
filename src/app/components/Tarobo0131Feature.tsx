import FreeLectureFeature from "./FreeLectureFeature";
import HideAfter from "./HideAfter";
import {
  heroImage,
  isLectureOver,
  lecture,
  lectureEndsAt,
  pagePath,
  sessions,
  venue,
} from "@/content/tarobo-lecture-0131";

/** 1/31「天狗の山のひみつ 総集編」の案内。講演会（夜の部）が終わったら出さない。 */
export default function Tarobo0131Feature() {
  if (isLectureOver()) return null;

  return (
    <HideAfter until={lectureEndsAt}>
      <FreeLectureFeature
        id="tarobo-0131-feature"
        eyebrow="太郎坊｜総集編のご案内"
        title={lecture.title}
        subtitle={lecture.subtitle}
        wrapPhrases
        description={lecture.about}
        dates={[lecture.dateLabel]}
        time={sessions.map((session) => `${session.label} ${session.start}〜${session.end}`)}
        venue={venue.name}
        participation={lecture.feeLabel}
        image={heroImage.src}
        imageAlt={heroImage.alt}
        href={pagePath}
      />
    </HideAfter>
  );
}
