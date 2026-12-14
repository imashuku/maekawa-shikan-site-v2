export type StorySource = { id: string; title: string; url: string; note: string };
export type StorySection = {
  title: string;
  kind: "資料で確認できること" | "地域に伝わる物語" | "読み解く視点";
  paragraphs: string[];
  sourceIds: string[];
};
export type Story = {
  slug: string;
  title: string;
  subtitle: string;
  excerpt: string;
  imageUrl: string;
  updatedAt: string;
  sections: StorySection[];
  sources: StorySource[];
};

export const stories: Story[] = [
  {
    slug: "kimigahata",
    title: "君ヶ畑：木地師の源流",
    subtitle: "惟喬親王の伝承と、木地師をつないだ記録",
    excerpt: "滋賀県東近江市の君ヶ畑と蛭谷は、全国の木地師をつないだ小椋谷の地です。惟喬親王にまつわる伝承と、氏子狩帳などの記録を分けて、その文化をたどります。",
    imageUrl: "/story-kimigahata.png",
    updatedAt: "2026-11-15T13:22:55+09:00",
    sections: [
      {
        title: "木地師とは、どのような人たちか",
        kind: "資料で確認できること",
        paragraphs: ["木地師は、ろくろを使って椀や盆などの木地を作る職人です。東近江市の解説は、良い木を求めて山々を移動した暮らしと、蛭谷・君ヶ畑がその人々を広く結んだ仕組みを紹介しています。"],
        sourceIds: ["forest"],
      },
      {
        title: "惟喬親王とろくろの伝承",
        kind: "地域に伝わる物語",
        paragraphs: ["小椋谷には、文徳天皇の第一皇子・惟喬親王が木地製作の技法を伝えたという話が残ります。東近江市も、木地師の始まりにまつわる伝えとして紹介しています。親王と職人の結びつきは、地域が自らの来歴を語る大切な物語です。", "伝承が残ることと、その出来事が史料で確定することは別です。本記事では、ろくろの発明者や伝承の細部を、確定した史実として扱いません。"],
        sourceIds: ["pamphlet"],
      },
      {
        title: "人の移動を伝える氏子狩帳",
        kind: "資料で確認できること",
        paragraphs: ["蛭谷と君ヶ畑には、各地の木地師を訪ね、神札や往来手形などを通じて保護する仕組みがありました。その記録である氏子狩帳には地名や人名が記され、木地師の分布や移動を考える手がかりになります。"],
        sourceIds: ["forest", "pamphlet"],
      },
      {
        title: "記録と伝承を、重ねながら読む",
        kind: "読み解く視点",
        paragraphs: ["土地の歴史は、記録だけでも、物語だけでも捉えきれません。誰がどこへ移動したのかを記録で確かめ、その人々が何を心のよりどころにしたのかを伝承から考える。君ヶ畑は、その二つを行き来する入口になります。"],
        sourceIds: [],
      },
    ],
    sources: [
      { id: "forest", title: "東近江市「コラム11【木地師文化発祥の地】」", url: "https://www.city.higashiomi.shiga.jp/bunka_sports_shougaigakushu/1010928/1010971/1010982.html", note: "木地師の仕事、蛭谷・君ヶ畑の支配所、氏子かりと氏子狩帳の解説。" },
      { id: "pamphlet", title: "東近江市「木地師のパンフレットができました」", url: "https://www.city.higashiomi.shiga.jp/sangyou_business/shoukougyou/1003687/1003689.html", note: "惟喬親王にまつわる伝承、氏子駈帳・氏子狩帳の内容を紹介。" },
    ],
  },
  {
    slug: "kagaminosato",
    title: "鏡の里：源平の宿命",
    subtitle: "義経の元服伝承と、宗盛を伝える土地",
    excerpt: "竜王町の鏡には源義経の元服伝承が残り、隣接する野洲市大篠原には平宗盛の胴塚が伝わります。源氏と平家にまつわる二つの記憶から、近江の歴史を見つめます。",
    imageUrl: "/story-kagami.png",
    updatedAt: "2026-11-15T13:22:55+09:00",
    sections: [
      {
        title: "鏡の宿に残る、義経の元服伝承",
        kind: "地域に伝わる物語",
        paragraphs: ["源義経が奥州へ向かう途中、鏡の宿で元服したという伝承があります。竜王町観光協会は、元服池や烏帽子掛松などを、その物語を伝える場所として紹介しています。", "これらは義経にまつわる地域の伝承です。残された場所や語りを訪ねることと、当時の行動を細部まで史実として再現することは、分けて考える必要があります。"],
        sourceIds: ["kagami"],
      },
      {
        title: "宗盛父子の最期を伝える場所",
        kind: "地域に伝わる物語",
        paragraphs: ["竜王町観光協会の義経年表は、平宗盛父子が京都へ戻る途中、篠原で最期を迎えたと紹介しています。野洲市の篠原小学校の地域紹介にも、大篠原の「平家終焉の地」と平宗盛の胴塚が取り上げられています。", "本記事では、元服の地から胴塚までの徒歩時間を固定せず、それぞれの土地が伝える記憶として紹介します。"],
        sourceIds: ["timeline", "shinohara"],
      },
      {
        title: "一つの土地を、二つの側から見る",
        kind: "読み解く視点",
        paragraphs: ["義経が新しい名を得た物語と、宗盛父子の最期を伝える場所。同じ近江を歩いても、誰の立場から見るかによって、見えてくる風景は変わります。勝敗だけで物語を閉じず、その土地の人が何を語り継いできたのかにも目を向けたいと思います。"],
        sourceIds: [],
      },
    ],
    sources: [
      { id: "kagami", title: "竜王町観光協会「鏡の里エリア」", url: "https://ryuoh.org/area/kagaminosato/", note: "源義経元服池・烏帽子掛松など、鏡の宿の伝承地を紹介。" },
      { id: "timeline", title: "竜王町観光協会「義経年表と全国の義経ゆかりの物語や伝説」", url: "https://ryuoh.org/historic/yoshitsune_nenpyo/", note: "義経と宗盛父子、篠原にまつわる記述。" },
      { id: "shinohara", title: "野洲市・篠原小学校「地域紹介」", url: "https://www.city.yasu.lg.jp/school/shinohara/shoukai/1464154206656.html", note: "大篠原の平家終焉の地と、平宗盛の胴塚を紹介。" },
    ],
  },
  {
    slug: "zansho",
    title: "残照の系譜：渡来の王と技術",
    subtitle: "天日槍の伝承と、鏡山の須恵器生産",
    excerpt: "竜王町の鏡神社には天日槍の伝承が残り、鏡山のふもとには須恵器を焼いた窯跡が広がります。伝承の人物像と、出土品から見える技術の歴史を分けて読み解きます。",
    imageUrl: "/story-zansho.png",
    updatedAt: "2026-11-15T13:22:55+09:00",
    sections: [
      {
        title: "鏡神社が伝える天日槍の物語",
        kind: "地域に伝わる物語",
        paragraphs: ["鏡神社は、天日槍を祭神として祀る神社です。竜王町観光協会は、新羅から製陶技術を伝えた王子という伝承を紹介しています。", "天日槍が何年に渡来したか、どの技術を本人が直接伝えたかは、この記事では断定しません。伝承の人物像と、考古学的に確認できる生産活動は、別の根拠として読みます。"],
        sourceIds: ["kagami"],
      },
      {
        title: "窯跡が語る須恵器づくり",
        kind: "資料で確認できること",
        paragraphs: ["竜王町教育委員会の展示資料は、鏡山の山麓に須恵器を焼いた窯跡が広がることを紹介しています。須恵器は、朝鮮半島から伝わった製陶技術による古代の焼き物です。", "同資料は、『日本書紀』に登場する近江の鏡村の陶人と天日槍の伝承も取り上げています。文献の物語と窯跡・出土品を突き合わせることで、人と技術のつながりを考えることができます。"],
        sourceIds: ["sueki"],
      },
      {
        title: "技術を運んだ人々を想像する",
        kind: "読み解く視点",
        paragraphs: ["窯を築くには、土や燃料を選び、火を扱う知識と、人々の協力が必要です。伝承に残る一人の名から問いを始め、名の残らなかった作り手の仕事へも視線を広げる。鏡山の窯跡は、そうした歴史の読み方へと誘います。"],
        sourceIds: [],
      },
    ],
    sources: [
      { id: "kagami", title: "竜王町観光協会「鏡の里エリア」", url: "https://ryuoh.org/area/kagaminosato/", note: "鏡神社の祭神と天日槍・製陶技術にまつわる伝承。" },
      { id: "sueki", title: "竜王町教育委員会「古代の焼き物 須恵器 ～鏡山古窯址群と陶人伝承～」（PDF）", url: "https://www.kouminkan.town.ryuoh.shiga.jp/images/20250610pdf.pdf", note: "須恵器の技術、鏡山古窯址群、『日本書紀』の陶人伝承を紹介。" },
    ],
  },
];
