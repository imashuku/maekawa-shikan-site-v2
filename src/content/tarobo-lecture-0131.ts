// 2027年1月31日（日）「天狗の山のひみつ 総集編」案内ページの公開文と設定。
// 表示は src/app/events/tarobo-2027-01-31/page.tsx。
// 事実の正本は、制作資料 sources/facts-update-1207.md と 2026-12-14 の決定事項。
// このファイルは他のモジュールを import しない（node のテストと点検スクリプトから直接読むため）。

// ============================================================
// 公開前に今宿さんが触る設定（ここだけ直せば、ページ全体に反映されます）
// ============================================================

/**
 * Google フォームの回答用URL。
 * ★公開前に、フォームの回答用URL（https://docs.google.com/forms/d/e/…/viewform）をここに入れる。
 * 空文字のあいだは、フォームのボタンを出さず
 * 「フォームでの受付は準備中です。LINEまたはお電話でお申し込みください。」と表示します。
 * 編集用URL（…/edit）は入れないでください。
 */
export const reservationFormUrl: string = "https://docs.google.com/forms/d/e/1FAIpQLScn20QgduA_LpIBt1Cqd1KjFK6MtzC--tNnshtLn4D27NbfEw/viewform";

/**
 * 開場時刻を表示するかどうか。
 * 前川さんに開場時刻の確認が取れたら true にすると、日時の表に「開場」の列が出ます。
 * false のあいだは、画面・JSON-LD・メタデータのどこにも開場時刻を出しません。
 */
export const showDoorsOpen: boolean = false;

/** 開場時刻の値（showDoorsOpen が true のときだけ使います） */
export const doorsOpen = { day: "13:00", night: "18:00" } as const;

/** 申し込みの受付開始（この時刻から申込ボタンを出します） */
export const applicationOpensAt = "2026-12-14T00:00:00+09:00";

/** 申し込みの締め切り（この時刻を過ぎると「受付は終了しました」に切り替わります） */
export const applicationClosesAt = "2027-01-30T23:59:59+09:00";

// ============================================================
// ここから下は公開文の定数です
// ============================================================

export const pagePath = "/events/tarobo-2027-01-31";
export const isoDate = "2027-01-31";

export const lineUrl = "https://lin.ee/KY9xx1E";
export const phoneDisplay = "080-3204-0317";
export const phoneHref = "tel:08032040317";

export const heroImage = {
  src: "/tarobo-three-nights.jpg",
  alt: "水田に映る赤神山と太郎坊宮",
} as const;

export const lecture = {
  title: "天狗の山のひみつ 総集編",
  subtitle: "太郎坊さん、三夜の謎ときを、一日で",
  speaker: "前川 真司",
  speakerKana: "まえかわ しんじ",
  speakerSchemaName: "前川真司",
  organizer: "前川史観研究所",
  dateLabel: "2027年1月31日（日）",
  feeLabel: "参加無料・事前申込制",
  opensLabel: "2026年12月14日（月）",
  closesLabel: "2027年1月30日（土）",
  dayBeforeLabel: "2027年1月30日",
  about: "10月と11月に開いた三夜の歴史講座を、一日にまとめ直してお届けします。前に聞いた方も、初めての方も、どうぞお越しください。",
  everyone: "昼の部も夜の部も、どなたでもご参加いただけます。",
  sameContent: "昼の部も夜の部も、同じ内容です。どちらか片方で、全体を聞けます。",
} as const;

export const venue = {
  name: "太郎坊宮 参集殿",
  addressRegion: "滋賀県",
  addressLocality: "東近江市",
  streetAddress: "小脇町2247番地",
} as const;

export const venueAddress = `${venue.addressRegion}${venue.addressLocality}${venue.streetAddress}`;

export type SessionKey = "day" | "night";

export const sessions: readonly { key: SessionKey; label: string; start: string; end: string }[] = [
  { key: "day", label: "昼の部", start: "13:30", end: "15:30" },
  { key: "night", label: "夜の部", start: "18:30", end: "20:30" },
];

export const copy = {
  opensNotice: `申し込みは、${lecture.opensLabel}からです。`,
  closesNotice: `申し込み締め切りは、昼・夜とも${lecture.closesLabel}です。`,
  closedNotice: "申し込みの受付は終了しました。",
  freeNotice: "昼・夜とも参加無料です。",
  lineButton: "公式LINEで申し込む",
  lineLead: "前川史観の公式LINEの友だち追加の案内が開きます。トークで「1/31参加」と送ってください。お名前、参加人数（ご本人を含む）、ご希望の部（昼／夜／両方）を添えてください。",
  usageLinkBefore: "お名前などの使いみちは、",
  usageLinkLabel: "申し込みのしかた",
  usageLinkAfter: "に書いています。",
  noLineLink: "LINEを使わない方はこちら",
  noLineLinkPhoneOnly: "LINEを使わない方はこちら",
  oneMethod: "申し込みは、LINE・フォーム・お電話の、どれか一つでお願いします。二つ以上の方法で申し込んだ方は、そのことをお知らせください。人数は重ねて数えません。",
  oneMethodPhoneOnly: "申し込みは、LINE・お電話の、どちらか一つでお願いします。二つ以上の方法で申し込んだ方は、そのことをお知らせください。人数は重ねて数えません。",
  privacy: "お申し込みの確認、前日のご案内、欠席の連絡、当日の受付のために、お名前、ふりがな、連絡先、参加の部と人数を使います。案内が不要になったら、公式LINEのトーク、またはこの欄の下にあるお電話でお知らせください。",
  lineSteps: [
    "上のボタンを押します。前川史観の公式LINEを友だちに追加して、トークを開いてください。すでに友だちの方は、前川史観のトークを開いてください。",
    "トークで「1/31参加」と送ってください。お名前、参加人数（ご本人を含む）、ご希望の部（昼／夜／両方）を添えてください。",
    "担当者が内容を確かめて、お返事します。お返事まで、少しお待ちください。このお返事で、申し込みが確定します。",
  ],
  lineMessageExample: ["1/31参加", "お名前", "参加人数（ご本人を含む）", "ご希望の部（昼／夜／両方）"],
  noLineTitle: "LINEを使わない方へ",
  formButton: "フォームで申し込む",
  formText: "上のボタンを押すと、申し込みフォームが開きます。フォームを送信した時点で、申し込みが確定します。画面に「これで申し込みは完了です」と表示されます。申し込んだ内容の控えが、入力したメールアドレスに自動で届きます。",
  formPreparing: "フォームでの受付は準備中です。LINEまたはお電話でお申し込みください。",
  phoneLead: "LINEやフォームでのお申し込みが難しい方は、お電話でも受け付けます。",
  phoneButton: "電話で申し込む",
  phoneText: "スマホでは、番号を押すと電話をかけられます。お電話では、お名前、参加人数（ご本人を含む）、ご希望の部（昼／夜／両方）をお伝えください。お電話のその場で受付完了をお伝えします。",
  closedPhoneBefore: "お申し込み後の変更やキャンセルは、公式LINEのトーク、またはお電話（",
  closedPhoneAfter: "）でお知らせください。",
  dayBeforeNotice: `どの方法で申し込んだ方にも、前日（${lecture.dayBeforeLabel}）に、もう一度ご案内します。`,
  closingTitle: "お会いできるのを楽しみにしています",
  closingDeadline: `申し込みは${lecture.closesLabel}までです。`,
  pageUrlNotice: "この案内のURLは https://maekawashikan.jp/events/tarobo-2027-01-31 です。",
} as const;

export const access = [
  {
    title: "車でお越しの方",
    body: "山上第一駐車場をご利用ください。マルシェのときの駐車場とは違います。拝観料・駐車料はかかりません。",
  },
  {
    title: "電車でお越しの方",
    body: "近江鉄道・太郎坊宮前駅からお越しください。",
  },
] as const;

/** よくある質問。電話番号は「申し込みのしかた」欄の1か所だけに出すので、ここには載せません。 */
export const faqs: readonly { question: string; answer: string; showBeforeOpen: boolean }[] = [
  { question: "参加は無料ですか？", answer: "はい。昼の部も夜の部も無料です。", showBeforeOpen: true },
  { question: "申し込みなしで当日行けますか？", answer: "事前申込制です。", showBeforeOpen: true },
  {
    question: "申し込みの変更やキャンセルはどうすればよいですか？",
    answer: "前川史観の公式LINEのトーク、または「申し込みのしかた」の欄にあるお電話でお知らせください。",
    showBeforeOpen: false,
  },
  { question: "昼と夜の両方に参加できますか？", answer: "はい。申し込むときに、ご希望の部を「両方」とお伝えください。", showBeforeOpen: true },
  { question: "昼の部と夜の部は、同じ内容ですか？", answer: `はい。${lecture.sameContent}`, showBeforeOpen: true },
];

// ============================================================
// 判定ロジック（ページ・テスト・点検スクリプトで共通に使います）
// ============================================================

export type ApplicationState = "before" | "open" | "closed";

/** 申し込みの状態。受付開始前 / 受付中 / 締め切り後 */
export function getApplicationState(now: Date = new Date()): ApplicationState {
  const t = now.getTime();
  if (t < Date.parse(applicationOpensAt)) return "before";
  // 締め切りは 23:59:59 の1秒間を含む（翌日 0:00 から closed）
  if (t < Date.parse(applicationClosesAt) + 1000) return "open";
  return "closed";
}

/**
 * Google フォームの回答用URLとして使える形か。
 * https://docs.google.com/forms/d/e/<ID>/viewform（末尾の / とクエリは可）だけを通す。
 * 編集用URL・/forms/ だけ・回答一覧・例示用の「…」入りURLは通さない。
 */
const FORM_PATH = /^\/forms\/d\/e\/[A-Za-z0-9_-]+\/viewform\/?$/;
export function isValidReservationFormUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:" && parsed.hostname === "docs.google.com" && FORM_PATH.test(parsed.pathname);
  } catch {
    return false;
  }
}

/** フォームのボタンを出すか。URLが空・不正のときは出さない（リンク切れ・# を本番に出さない） */
export function shouldShowFormButton(url: string = reservationFormUrl): boolean {
  return isValidReservationFormUrl(url);
}

/** 状態とフォームの有無から、ページに出すブロックを決める（ページとテストで共通） */
export function getVisibleBlocks(state: ApplicationState, showForm: boolean) {
  const open = state === "open";
  return {
    /** 公式LINEの申込ボタン・申込手順 */
    lineButton: open,
    /** フォームで申し込むボタン */
    formButton: open && showForm,
    /** 「フォームでの受付は準備中です」の文 */
    formPreparing: open && !showForm,
    /** 電話番号リンク。ページ全体で「申し込みのしかた」欄の1か所だけ（受付中は申込用、締切後は変更・キャンセル用） */
    phoneLinks: state !== "before",
    /** JSON-LD の offers */
    offers: open,
  };
}

/** 講演会の終了時刻（最後の部の終了。トップページの案内はこの時刻を過ぎたら出さない） */
export const lectureEndsAt = `${isoDate}T${sessions[sessions.length - 1].end}:00+09:00`;

/** 講演会が終わったか（夜の部の終了時刻以降は true） */
export function isLectureOver(now: Date = new Date()): boolean {
  return now.getTime() >= Date.parse(lectureEndsAt);
}

/** フォームの有無で切り替える申込欄の文 */
export function getApplyCopy(showForm: boolean) {
  return {
    noLineLink: showForm ? copy.noLineLink : copy.noLineLinkPhoneOnly,
    oneMethod: showForm ? copy.oneMethod : copy.oneMethodPhoneOnly,
  };
}

/** 日時の表の行。showDoors が false のときは doorsOpen を含めない */
export function getScheduleRows(showDoors: boolean = showDoorsOpen) {
  return sessions.map((session) => ({
    ...session,
    ...(showDoors ? { doorsOpen: doorsOpen[session.key] } : {}),
  }));
}

export const metaTitle = `${lecture.title}｜${lecture.dateLabel}${venue.name}`;

export function getMetaDescription(showDoors: boolean = showDoorsOpen): string {
  const times = getScheduleRows(showDoors)
    .map((row) => `${row.label}${row.start}〜${row.end}${"doorsOpen" in row ? `（開場${row.doorsOpen}）` : ""}`)
    .join("・");
  return `前川真司が語る「${lecture.title}」。${lecture.dateLabel}${times}、${venue.name}（${venueAddress}）。${lecture.feeLabel}。`;
}

/** 昼・夜それぞれの Event の JSON-LD。offers は受付中（open）のときだけ付ける */
export function buildEventJsonLd({
  siteUrl,
  state,
  showDoors = showDoorsOpen,
}: {
  siteUrl: string;
  state: ApplicationState;
  showDoors?: boolean;
}) {
  const url = `${siteUrl}${pagePath}`;
  return getScheduleRows(showDoors).map((row) => ({
    "@context": "https://schema.org",
    "@type": "Event",
    "@id": `${url}#event-${row.key}`,
    name: `${lecture.title}（${row.label}）`,
    description: `${lecture.subtitle}。${lecture.about}${lecture.sameContent}`,
    url,
    startDate: `${isoDate}T${row.start}:00+09:00`,
    endDate: `${isoDate}T${row.end}:00+09:00`,
    ...("doorsOpen" in row ? { doorTime: `${isoDate}T${row.doorsOpen}:00+09:00` } : {}),
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    image: [`${siteUrl}${heroImage.src}`],
    isAccessibleForFree: true,
    location: {
      "@type": "Place",
      name: venue.name,
      address: {
        "@type": "PostalAddress",
        addressCountry: "JP",
        addressRegion: venue.addressRegion,
        addressLocality: venue.addressLocality,
        streetAddress: venue.streetAddress,
      },
    },
    performer: { "@type": "Person", "@id": `${siteUrl}/profile#person`, name: lecture.speakerSchemaName, url: `${siteUrl}/profile` },
    organizer: { "@type": "Organization", "@id": `${siteUrl}/#event-organizer`, name: lecture.organizer, url: siteUrl },
    ...(getVisibleBlocks(state, false).offers
      ? {
          offers: {
            "@type": "Offer",
            price: 0,
            priceCurrency: "JPY",
            url: `${url}#apply`,
            availability: "https://schema.org/InStock",
            validFrom: applicationOpensAt,
          },
        }
      : {}),
  }));
}

// ============================================================
// 公開文に出してはいけない語（テストと点検スクリプトで共用）
// 対象は公開文だけ（content の公開定数・page.tsx の JSX 文字列・メタデータ・JSON-LD）。コメントは対象外。
// ============================================================

/** そのまま含まれていたら NG の語 */
export const forbiddenWords: readonly string[] = [
  "定員", "先着", "満席", "目標", "若い衆", "宮司", "OK", "【要確認", "要確認", "TODO",
  "info@", "徒歩", "当日受付", "夜間",
];

/** 形で検出する語（「30名」「30席」などの人数・席数。「参加人数」は対象外） */
export const forbiddenPatterns: readonly RegExp[] = [/[0-9０-９]+名/, /[0-9０-９]+席/];

/** text に含まれる禁止語を返す（無ければ空配列） */
export function findForbidden(text: string): string[] {
  const hits = forbiddenWords.filter((word) => text.includes(word));
  for (const pattern of forbiddenPatterns) {
    const m = text.match(pattern);
    if (m) hits.push(m[0]);
  }
  return hits;
}

/** page.tsx のソースから、コメントを除いた公開文（JSX のテキストと文字列リテラル）を取り出す */
export function extractPageStrings(source: string): string[] {
  const code = source
    .replace(/\{\/\*[\s\S]*?\*\/\}/g, "")
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/^\s*\/\/.*$/gm, "");
  const out: string[] = [];
  for (const m of code.matchAll(/"([^"\n]*)"|`([^`]*)`/g)) out.push(m[1] ?? m[2]);
  for (const m of code.matchAll(/>([^<>{}]+)</g)) if (m[1].trim()) out.push(m[1].trim());
  return out;
}
