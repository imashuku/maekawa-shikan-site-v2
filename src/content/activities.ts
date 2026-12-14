import { notogawaLecture } from "./notogawa";

export type Activity = {
  id: string;
  isoDate: string;
  title: string;
  location: string;
  organizer?: string;
  theme: string;
  description: string;
  topics: readonly string[];
  href?: string;
};

// 実施記録と照合した開催報告。過去の講座名は当時の表記を保持する。
export const activities: readonly Activity[] = [
  {
    id: "notogawa-20261107",
    isoDate: notogawaLecture.isoDate,
    title: notogawaLecture.occasion,
    location: notogawaLecture.venue,
    organizer: notogawaLecture.organizer,
    theme: `${notogawaLecture.title} 〜${notogawaLecture.subtitle}〜`,
    description: "能登川コミュニティセンターで、前川真司が遺跡や山、水辺の暮らしを手がかりに能登川の歴史を語りました。ご来場いただいた皆さま、ありがとうございました。",
    topics: ["相谷熊原遺跡と縄文の暮らし", "正楽寺遺跡・石田遺跡に残る痕跡", "法堂寺跡と古代の能登川", "猪子山、水路、祭りに残る記憶"],
    href: "/notogawa",
  },
  {
    id: "real-20261028",
    isoDate: "2026-10-28",
    title: "深層編の会場講座を開催しました",
    location: "太子ホール",
    theme: "平安時代と近江、惟喬親王と木地師の物語",
    description: "惟喬親王の物語から、奥永源寺に残る木地師の伝承へ。『平家物語』『伊勢物語』の場面や、地名・名字・木の器を手がかりに、都の物語と近江の暮らしのつながりをたどりました。ご参加いただいた皆さま、ありがとうございました。",
    topics: ["平安時代と近江のつながり", "惟喬親王と在原業平の物語", "奥永源寺に残る木地師の伝承", "土地の記憶を伝える地名と名字"],
  },
  {
    id: "php-tsudoi-131",
    isoDate: "2026-01-31",
    title: "第131回「PHPの集い」講演",
    location: "能登川コミュニティーセンター",
    organizer: "PHPはーとふる滋賀・きぬがさ",
    theme: "あなたの知らない日本の原点、歴史が動いた舞台は東近江市にあった",
    description:
      "東近江市の自然・歴史・文化資源について「前川史観」として系統立てて語りました。2億年前から現代へと続く壮大な物語の中で、なぜこの土地が日本史の重要な舞台であり続けたのかを解き明かしました。",
    topics: [
      '東近江の地層の特異さの理由とは？2億年前の赤道から',
      "太郎坊山を生んだ「1.5億年前の巨大カルデラ」とは？",
      "日本最古級の定住集落はなぜこの地に生まれたのか？",
      "万葉集に詠まれた「近江」の知られざる黄金時代",
      "聖徳太子が東近江に残した足跡とは？",
      "あの三井財閥のルーツが東近江にある理由",
    ],
  },
];
