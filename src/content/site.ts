import {
  formatSessionDate,
  formatRealSessionTime,
  getNextOnlineSession,
  getNextRealSession,
  onlineSessions,
  realSessions,
} from "@/lib/salon-schedule";
import { getRegistrationState } from "@/lib/event-policy";

export const siteConfig = {
  brand: "前川史観",
  project: "それはまことですか？",
  person: "前川真司",
  tagline: "語られなかった歴史に、近江から光を当てる。",
  description:
    "前川真司が近江から日本史を読み解く「前川史観」の公式サイト。オンラインとリアル、二つのサロンにいつからでも参加できます。",
  // 運営情報の正本。会社情報は https://www.step-out.jp/legal とLINE申請情報、
  // メール窓口はプロジェクトの docs/mail-gmail-setup.md に基づく。
  operator: {
    name: "ステップアウトマーケティング合同会社",
    representative: "今宿 裕昭",
    postalCode: "527-0091",
    address: "滋賀県東近江市小脇町1972番地",
    email: "info@maekawashikan.jp",
    phone: "080-3204-0317",
    phoneHref: "tel:08032040317",
    website: "https://www.step-out.jp/",
  },
  urls: {
    line: "https://lin.ee/KY9xx1E",
    lineParticipation: "https://line.me/R/oaMessage/%40918kbaia/?%E5%8F%82%E5%8A%A0",
    note: "https://note.com/maekawa_shikan",
    youtubeEmbed: "https://www.youtube.com/embed/gjrhWpu5CjY",
    onlinePass: "https://yoor.jp/door/michibikarete",
    onlineSingle: "https://buy.stripe.com/aFa7sKfPV0yKgaegRn5c401",
  },
} as const;

export const salonChoices = [
  {
    key: "online",
    eyebrow: "オンライン講座",
    participationTitle: "自宅から参加する",
    participationMethod: "Zoomで受講",
    linkLabel: "オンライン講座を見る",
    title: "近江にみちびかれて",
    summary: "オンライン歴史ラウンジ。身近な土地の歴史を、自宅から深く学びたい方へ。",
    availability: "自宅から深く学ぶ｜気になる回だけでも",
    href: "/online",
  },
  {
    key: "real",
    eyebrow: "会場講座",
    participationTitle: "会場で参加する",
    participationMethod: "会場で講演・対話",
    linkLabel: "会場講座の日程を見る",
    title: "近江をひもとく",
    summary: "近江で同じ場を囲み、前川真司と対話しながら読み解きます。",
    availability: "同じ場で学び、問いを交わす｜初参加も歓迎",
    href: "/real#schedule",
  },
] as const;

export type SalonCard = {
  format: "オンライン" | "リアル";
  date: string;
  time: string | null;
  venue?: string;
  title: string;
  /** 回ごとの演題。見出しとは別行で見せる。持たない回は null */
  theme: string | null;
  note: string;
  cta: { label: string; href: string; external: boolean };
};

export function realLineRegistrationUrl(isoDate: string): string {
  return `https://line.me/R/oaMessage/%40918kbaia/?${encodeURIComponent(`${formatSessionDate(isoDate)}の「近江をひもとく」に申し込みます。\nお名前：\n参加人数：`)}`;
}

const onlineSalon = {
  format: "オンライン",
  time: "19:00–21:00",
  note: "近江の歴史を自宅から深く学びたい方へ。全10回パスは全回、単発購入は選んだ回のアーカイブが対象です。過去の回も1回ずつ購入できます。",
  cta: { label: "詳細を見る", href: "/online", external: false },
} as const;

const realSalon = {
  format: "リアル",
  cta: { label: "参加を申し込む", href: "/apply", external: false },
} as const;

/** 開催日の翌日0:00（JST）に次の回へ切り替わる。全10回終了後は null */
export function getUpcomingOnlineSalon(now = new Date()): SalonCard | null {
  const next = getNextOnlineSession(now);
  if (!next) return null;
  return {
    ...onlineSalon,
    date: formatSessionDate(next.isoDate),
    title: `第${next.number}回｜${next.title}`,
    theme: null,
  };
}

/** 開催日の翌日0:00（JST）に次の回へ切り替わる。次の日程が未登録なら「調整中」 */
/** 不可視の結合子。表示にもコピーにも現れず、その位置での改行だけを止める */
const WORD_JOINER = "\u2060";

/**
 * 「主題　〜副題〜」形式の演題を、折り返しに強くする。
 * スマホ375pxで実測して分かった2つの崩れを潰す。
 *  - 主題が途中で割れる（大化の改新 → 「大化の改」「新」）
 *  - 副題を開く「〜」だけが行末に取り残される
 * 改行は主題と副題のあいだの全角スペースで起きるようになる。
 * 見出しとは別行に置いたうえで、この保険をかける。
 */
function protectThemeWrapping(theme: string): string {
  const opening = theme.indexOf("〜");
  if (opening < 0) return theme;
  const main = theme.slice(0, opening).replace(/(?<=\S)(?=\S)/g, WORD_JOINER);
  const sub = theme.slice(opening).replace(/〜/g, `〜${WORD_JOINER}`);
  return main + sub;
}

export function getUpcomingRealSalon(now = new Date()): SalonCard {
  const next = getNextRealSession(now);
  if (!next) {
    return {
      format: "リアル",
      date: "次回日程は調整中",
      time: null,
      title: "決まり次第、おしらせします",
      theme: null,
      note: "公式LINEにご登録いただくと、次回の日程をいちばん早くお受け取りいただけます。",
      cta: {
        label: "公式LINEで知らせを受け取る",
        href: siteConfig.urls.line,
        external: true,
      },
    };
  }
  return {
    ...realSalon,
    date: formatSessionDate(next.isoDate),
    time: formatRealSessionTime(next),
    venue: next.venue ?? "調整中（近日公開）",
    title: next.title,
    theme: next.theme ? protectThemeWrapping(next.theme) : null,
    note: next.note,
    cta: next.registrationViaLine
      && getRegistrationState(next.isoDate, now) === "draft"
      ? { label: "LINEで参加を申し込む", href: realLineRegistrationUrl(next.isoDate), external: true }
      : getRegistrationState(next.isoDate, now) === "open"
      ? realSalon.cta
      : {
          label: "参加希望をLINEで伝える",
          href: `https://line.me/R/oaMessage/%40918kbaia/?${encodeURIComponent(`${formatSessionDate(next.isoDate)}のリアル講座に参加希望です。詳細の案内をお願いします。`)}`,
          external: true,
        },
  };
}

export function getUpcomingSalons(now = new Date()) {
  return {
    online: getUpcomingOnlineSalon(now),
    real: getUpcomingRealSalon(now),
  };
}

/** 日付表示は salon-schedule の isoDate から生成する（正本の二重持ちを避ける） */
export const onlineCurriculum = onlineSessions.map((session) => ({
  ...session,
  date: formatSessionDate(session.isoDate),
}));

export const realProgram = {
  surface: {
    title: "表層編",
    label: "入口となる全体地図",
    description:
      "近江の1万3000年を体系的にたどる入門編。第2期の詳細は近日公開です。",
  },
  deep: {
    title: "深層編",
    label: "地図の下にある、もう一枚の地図",
    description:
      "前川真司が新しい仮説と物語を掘り下げる旗艦編。表層編未受講でも参加できます。",
    dates: realSessions.map(
      (session) => `${formatSessionDate(session.isoDate)}${session.startTime}`,
    ),
  },
} as const;

export const engagementWays = [
  {
    number: "01",
    title: "参加する",
    body: "オンラインまたはリアル、自分に合う入口から前川史観に触れる。",
    href: "/#salons",
    label: "二つのサロンを見る",
  },
  {
    number: "02",
    title: "紹介する",
    body: "気になった物語やサロンを、歴史の好きな友人へ手渡す。",
    href: "/tarobo#share",
    label: "友人に送る紹介文を見る",
  },
  {
    number: "03",
    title: "出版を応援する",
    body: "出版までの現在地を知り、案内を受け取り、物語が本になる過程に関わる。",
    href: "/publication",
    label: "出版への道を見る",
  },
  {
    number: "04",
    title: "共につくる",
    body: "講演、取材、教育、地域企画など、新しい場で前川史観をひらく。",
    href: "/contact",
    label: "相談する",
  },
] as const;
