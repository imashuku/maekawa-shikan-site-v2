const JST_OFFSET_MS = 9 * 60 * 60 * 1000;
const DAY_MS = 24 * 60 * 60 * 1000;
const WEEKDAY_JA = ["日", "月", "火", "水", "木", "金", "土"] as const;

export type OnlineSession = {
  /** 開催日（JST）。表示用の文字列はこの値から生成するので、日付の正本はここだけ */
  isoDate: string;
  title: string;
  subtitle: string;
};

/** オンライン歴史ラウンジ「近江にみちびかれて」全10回（毎月第2木曜 19:00–21:00） */
export const onlineSessions: readonly OnlineSession[] = [
  {
    isoDate: "2026-06-11",
    title: "近江は、私たちのどこにいたのだろう",
    subtitle: "日本史の地図を、近江から広げてみる",
  },
  {
    isoDate: "2026-07-09",
    title: "一万年前の、しあわせのかたち",
    subtitle: "東近江の縄文と土偶が語るもの",
  },
  {
    isoDate: "2026-08-13",
    title: "もしかして、ここが「あの国」？",
    subtitle: "邪馬台国近江説というロマン",
  },
  {
    isoDate: "2026-09-10",
    title: "兄と弟が、国を二つに分けた日",
    subtitle: "ふたつの正義がぶつかった、古代の決断",
  },
  {
    isoDate: "2026-10-08",
    title: "負けた者は、どこへ消えたのか",
    subtitle: "近江に残る源平の伝承と、生きのびる人々の物語",
  },
  {
    isoDate: "2026-11-12",
    title: "同じ血が、争うとき",
    subtitle: "近江を動かした一族たちの素顔",
  },
  {
    isoDate: "2026-12-10",
    title: "刀を置いて、そろばんを持った人たち",
    subtitle: "敗者はなぜ商人になったのか─三井家誕生の物語",
  },
  {
    isoDate: "2027-01-14",
    title: "「悪人」と呼ばれた人の、本当の顔",
    subtitle: "教科書が教えなかった、一期一会のある決断",
  },
  {
    isoDate: "2027-02-11",
    title: "あの会社も、近江から始まった",
    subtitle: "近江商人の挑戦と葛藤",
  },
  {
    isoDate: "2027-03-11",
    title: "あなたの「現在地」が、見えてくる",
    subtitle: "近江から、もっと深い物語の入口へ",
  },
];

function startOfDayJst(isoDate: string): number {
  const time = new Date(`${isoDate}T00:00:00+09:00`).getTime();
  if (Number.isNaN(time)) {
    throw new Error(`開催日の書式が不正です（YYYY-MM-DD）: ${isoDate}`);
  }
  return time;
}

/** "2026-08-13" → "2026/08/13（木）"（曜日はJSTで算出するのでサーバのTZに依存しない） */
export function formatSessionDate(isoDate: string): string {
  const jstMidnight = new Date(startOfDayJst(isoDate) + JST_OFFSET_MS);
  return `${isoDate.replace(/-/g, "/")}（${WEEKDAY_JA[jstMidnight.getUTCDay()]}）`;
}

/** 次の回へ切り替わる時刻＝開催日の翌日 0:00（JST）。当日いっぱいはその回を出し続ける */
export function getSwitchoverTime(isoDate: string): number {
  return startOfDayJst(isoDate) + DAY_MS;
}

export type UpcomingOnlineSession = OnlineSession & { number: number };

/**
 * いま告知すべき回を返す。開催当日は当該回、翌日0:00（JST）以降は次の回。
 * 全10回が終わったあとは null。
 */
export function getNextOnlineSession(
  now = new Date(),
): UpcomingOnlineSession | null {
  const index = onlineSessions.findIndex(
    (session) => now.getTime() < getSwitchoverTime(session.isoDate),
  );
  if (index === -1) return null;
  return { ...onlineSessions[index], number: index + 1 };
}

export type RealSession = {
  /** 開催日（JST） */
  isoDate: string;
  startTime: string;
  endTime?: string;
  venue?: string;
  feeYen?: number;
  capacity?: number;
  afterparty?: boolean;
  registrationViaLine?: boolean;
  title: string;
  /** 前川さんから届く回ごとの演題。未定の回は省略でき、その場合は回次だけを表示する */
  theme?: string;
  note: string;
};

/**
 * リアルサロンの開催日程。
 * オンラインと違い全10回のような決まった連番ではないので、
 * 新しい回が決まったらここに足す。ここが空になると、サイトは
 * 「次回日程は調整中」の表示に切り替わる。
 * 申込の受付期間は src/lib/event-policy.ts が持つ（isoDate を揃えること）。
 */
export const realSessions: readonly RealSession[] = [
  {
    isoDate: "2026-08-27",
    startTime: "18:30",
    endTime: "20:30",
    title: "深層編 第1回",
    theme: "大化の改新　〜大津宮・紫香楽宮・保良宮とは何だったのか？〜",
    note: "初めての方へ、冒頭に表層編のダイジェストを用意します。",
  },
  {
    isoDate: "2026-09-30",
    startTime: "18:30",
    endTime: "20:30",
    title: "深層編 第2回",
    theme: "奈良から平安へ〜近江が次の時代に渡したモノは何だったのか〜",
    note: "初めての方へ、冒頭に表層編のダイジェストを用意します。",
  },
  // 日程・開始時刻・会場は確認済み。受付条件は event-policy の状態を参照する。
  {
    isoDate: "2026-10-28",
    startTime: "18:30",
    endTime: "21:00",
    venue: "太子ホール",
    feeYen: 2000,
    capacity: 50,
    afterparty: true,
    title: "深層編",
    note: "参加費2,000円・定員50名。演題・参加方法は近日公開です。受付準備中のため、参加希望のご連絡だけで申込確定にはなりません。懇親会の詳細は別途ご案内します。",
  },
  {
    isoDate: "2026-11-26",
    startTime: "18:30",
    endTime: "21:00",
    feeYen: 2000,
    venue: "SATSUKI-RO",
    registrationViaLine: true,
    title: "近江をひもとく｜深層編",
    theme: "近江の源平〜源義経と佐々木六角・京極の室町時代",
    note: "参加費2,000円。終了は21:00を予定しています。公式LINEでお申し込みください。運営からの返信をもって参加確定となります。",
  },
  {
    isoDate: "2026-12-23",
    startTime: "18:30",
    endTime: "21:00",
    feeYen: 2000,
    venue: "太子ホール",
    registrationViaLine: true,
    title: "近江をひもとく｜深層編",
    theme: "近江商人〜三井家発祥の地・東近江と日本経済の深層",
    note: "参加費2,000円。終了は21:00を予定しています。公式LINEでお申し込みください。運営からの返信をもって参加確定となります。",
  },
  {
    isoDate: "2027-01-28",
    startTime: "18:30",
    venue: "ショッピングプラザアピア 4階会議室",
    title: "近江をひもとく｜深層編",
    theme: "未定",
    note: "演題・参加方法は決まり次第、このページと公式LINEでご案内します。",
  },
  {
    isoDate: "2027-02-25",
    startTime: "18:30",
    venue: "ショッピングプラザアピア 4階会議室",
    title: "近江をひもとく｜深層編",
    theme: "未定",
    note: "演題・参加方法は決まり次第、このページと公式LINEでご案内します。",
  },
  {
    isoDate: "2027-03-25",
    startTime: "18:30",
    venue: "ショッピングプラザアピア 4階会議室",
    title: "近江をひもとく｜深層編",
    theme: "未定",
    note: "演題・参加方法は決まり次第、このページと公式LINEでご案内します。",
  },
  {
    isoDate: "2027-04-29",
    startTime: "18:30",
    venue: "ショッピングプラザアピア 4階会議室",
    title: "近江をひもとく｜深層編",
    theme: "未定",
    note: "演題・参加方法は決まり次第、このページと公式LINEでご案内します。",
  },
  {
    isoDate: "2027-05-27",
    startTime: "18:30",
    venue: "ショッピングプラザアピア 4階会議室",
    title: "近江をひもとく｜深層編",
    theme: "未定",
    note: "演題・参加方法は決まり次第、このページと公式LINEでご案内します。",
  },
];

/** 終了時刻未確定の回は開始時刻だけを表示する。 */
export function formatRealSessionTime(session: RealSession): string {
  return `${session.startTime}〜${session.endTime ?? ""}`;
}

export function getUpcomingRealSessions(now = new Date()): RealSession[] {
  return realSessions.filter(
    (session) => now.getTime() < getSwitchoverTime(session.isoDate),
  );
}

/** オンラインと同じく、開催日の翌日0:00（JST）に次の回へ切り替わる */
export function getNextRealSession(now = new Date()): RealSession | null {
  return (
    realSessions.find(
      (session) => now.getTime() < getSwitchoverTime(session.isoDate),
    ) ?? null
  );
}


/** 太郎坊の三夜。トップ・詳細・紹介文の次回判定を共通にする。 */
export const taroboNights = [
  {
    number: "第一夜",
    isoDate: "2026-10-18",
    title: "その山には、何があるのか",
    subtitle: "山の名前、岩、天狗の伝承をたどる",
    topics: ["「太郎坊」とは誰の名前なのか", "赤神山の岩と山の成り立ち", "山に残る伝承の謎"],
  },
  {
    number: "第二夜",
    isoDate: "2026-11-08",
    title: "その山からは、何が見えるのか",
    subtitle: "見渡す近江の平野に重なる物語",
    topics: ["田んぼに映る、もうひとつの太郎坊", "山のふもとで交わされた恋の歌", "この山から見える歴史の舞台"],
  },
  {
    number: "第三夜",
    isoDate: "2026-11-28",
    title: "その山の、これまでとこれから",
    subtitle: "千年つないできた人たちと、これからの舞台",
    topics: ["江戸時代の山上の通信", "お火焚大祭と鳥居の話", "太郎坊宮の舞台を未来につなぐ仕事"],
  },
] as const;

export function getUpcomingTaroboNights(now = new Date()) {
  return taroboNights.filter((night) => now.getTime() < getSwitchoverTime(night.isoDate));
}

export function getNextTaroboNight(now = new Date()) {
  return getUpcomingTaroboNights(now)[0] ?? null;
}
