# 1/31「天狗の山のひみつ 総集編」案内ページ 引き継ぎ（2026/12/14 作成・同日 Codex レビュー指摘を反映）

- 公開URL：https://maekawashikan.jp/events/tarobo-2027-01-31
- 申込受付の開始：2026/12/14（月）0:00（`applicationOpensAt = "2026-12-14T00:00:00+09:00"`）。公開は今宿さんが `npm run deploy:cloudflare` で行う
- 事実の正本：sources/facts-update-1207.md と 2026/12/14 の決定事項。文言は sources/copy-draft.md（レビュー済み）を土台にした

## 追加・変更したファイル

当初の LP 作業（下の6ファイル）は新規ファイルだけだった。その後、トップへの導線とサイトマップの追加で、既存ファイルを3つ変え（`page.tsx`・`sitemap.ts`・`FreeLectureFeature.tsx`）、新規部品を3つ足した（`Tarobo0131Feature.tsx`・`HideAfter.tsx`・`Phrases.tsx`）。あわせて LP 本体の `src/content/tarobo-lecture-0131.ts` に終了判定（`isLectureOver`・`lectureEndsAt`）を、`tests/tarobo-lecture-0131.test.mjs` にそのテストを足した。詳しくはこの節の末尾「トップ導線・サイトマップ」。これらはすべてコミット aabd27b（2026/12/15）に入っている。

### LP 本体（新規）

- `src/content/tarobo-lecture-0131.ts` … 公開文・設定・判定ロジック・禁止語の定義。**公開前に触るのはこのファイルの先頭だけ**
- `src/app/events/tarobo-2027-01-31/page.tsx` … ページ本体（静的ルートなので `/events/[slug]` より優先される）
- `tests/tarobo-lecture-0131.test.mjs` … `npm test` で一緒に走る
- `scripts/check-tarobo-lp-0131.mjs` … 公開直前の自己点検
- `scripts/render-tarobo-lp-0131.mjs` … ページをメモリ上で実際に描画する共通部品（テストと点検スクリプトが使う）
- `docs/tarobo-lp-0131-handoff.md` … このメモ

### トップ導線・サイトマップ（既存ファイルの変更を含む）

- `src/app/page.tsx`（既存・変更）… トップの講演会欄に `<Tarobo0131Feature />` を足した。欄が 1/31 のためだけに出ているときは、欄ごと `HideAfter` で包む
- `src/app/sitemap.ts`（既存・変更）… `pagePath as tarobo0131Path` を読み込み、静的パスの一覧に足した（`publicEvents` 経由ではない）
- `src/app/components/Tarobo0131Feature.tsx`（新規）… トップの案内カード。`isLectureOver()` が真ならサーバー側で出さない
- `src/app/components/FreeLectureFeature.tsx`（既存・変更）… トップの講演会カードの共通部品。サイト改修側で作られ、当時は git 未追跡だった。`wrapPhrases` を足し、真のときは見出しと副題を `Phrases` で文節ごとに区切る（`Tarobo0131Feature` が使う）
- `src/app/components/Phrases.tsx`（新規）… 見出しを句の塊に分けて、語の途中で改行させない部品。空白と「、」で区切る点は 1/31 ページ内の `Phrases` と同じだが、**実装は同じではない**。1/31 ページ内のほうは塊を `inline-block whitespace-nowrap`（塊の中では折れない）にし、`parts` 指定も `Keep` もない（点検スクリプトがメモリ上で描画するため、この部品を import していない）。こちらは 2026/12/15 の改行修正で、塊を `.nobr`（inline-block のみ・nowrap なし。行より長い塊は中で折れる）に変え、固有名詞・定型句を塊にする `Keep` を足した（下の「改行の修正（2026/12/15）」）
- `src/app/components/HideAfter.tsx`（新規）… 終了時刻（`lectureEndsAt` ＝ 2027-01-31 20:30）を過ぎたら、ブラウザ側で中身を消す。トップは force-dynamic にせず、古いHTMLが配信されてもクライアント側で消えれば足りる、という方針。setTimeout の上限（約24.8日）を超える残り時間は、上限以内で待って再計算する連鎖で扱い、タブが表示に戻ったとき（visibilitychange）にも再判定する

### 改行の修正（2026/12/15・未コミット）

トップ・/real・サイト共通フッターで、語や文節の途中の改行（「4階会議／室」「ひら／く。」など）を直した。この修正は aabd27b には入っておらず、作業ツリーの未コミットの変更として残っている。1/31 ページの本体ファイル（`page.tsx`）は、同日の Codex レビュー対応で、締め切り日「2027年1月30日（土）」と選択肢「（昼／夜／両方）」を1つの塊にする変更だけを入れた（文言は変えていない）。

- `src/app/globals.css` … サイト全体に `word-break: auto-phrase`・`overflow-wrap: break-word`・`line-break: strict`、見出しに `text-wrap: balance`。本文に `text-wrap: pretty` は使わない（Chrome では auto-phrase の区切りを無視して「どう／ぞ」と折るため）。固有名詞用の `.nobr`（inline-block）を定義
- `src/app/components/Phrases.tsx` … 上記のとおり `Keep` を追加、塊を `.nobr` に変更。Codex レビュー対応で「惟喬親王（にまつわる）」「全10回パス」を `Keep` に足した。トップの物語カードの副題にも `Keep` を当て、/real の「この日の開催概要・参加方法 →」は矢印だけが次の行に残らないよう「参加方法 →」を1つの塊にした
- `src/app/events/tarobo-2027-01-31/page.tsx` … 締め切りの文（`copy.closesNotice`）の中の日付（`lecture.closesLabel`）を `inline-block whitespace-nowrap` の塊にした（「2027年1月／30日」と折れていたため）。LINE・電話の案内文と LINE の文例の「（昼／夜／両方）」も、ページ内の `KeepChoice` で同じ塊にした（「（昼／夜／」「両方）」と括弧の途中で折れていたため）。文言は変えていない
- 見出し・短い文言に `Phrases`、会場名・住所・定型句に `Keep` を当てた（よくある質問の質問文は、1文全体が1つの塊になって狭い幅で ▼ の次の行へ落ちたため、`Phrases` から `Keep` に変えた）：`SectionHeading`・`SalonParticipationChoices`・`UpcomingSalonGrid`・`FreeExperience`・`ProfileTeaser`・`StoryHighlights`・`PublicationRoad`・`EngagementWays`・`ParticipationQuestions`・`SiteFooter`・`src/app/real/page.tsx`
- Safari は auto-phrase に対応していないため、`Phrases`／`Keep` で守っていない本文の段落は、Safari では語の途中で折れることがある

## 公開の手順（この順番どおり）

1. **いまの状態を確かめる**（2026/12/15 時点）
   - LP 本体の6ファイルとトップ導線の6ファイルは、コミット aabd27b（ブランチ `site/live-sync-20261214`）に入っている。ステージし直す必要はない
     - LP 本体：`src/content/tarobo-lecture-0131.ts`／`src/app/events/tarobo-2027-01-31/page.tsx`／`tests/tarobo-lecture-0131.test.mjs`／`scripts/check-tarobo-lp-0131.mjs`／`scripts/render-tarobo-lp-0131.mjs`／`docs/tarobo-lp-0131-handoff.md`
     - トップ導線：`src/app/page.tsx`／`src/app/sitemap.ts`／`src/app/components/FreeLectureFeature.tsx`／`src/app/components/Tarobo0131Feature.tsx`／`src/app/components/HideAfter.tsx`／`src/app/components/Phrases.tsx`
   - 上の「改行の修正（2026/12/15）」は未コミット。コミットするときは自分の変更したファイルだけを1つずつステージし、`git add -A` やディレクトリごとのステージはしない
   - **作業コピー（~/workspace/maekawa-lp-0131/site、ブランチ lp/tarobo-2027-01-31）からはコピーしない**。作業コピーの版のほうが古く（受付開始 12/18・フォームURL空のまま）、コピーすると今の内容が消える
2. `src/content/tarobo-lecture-0131.ts` の `reservationFormUrl` には、Google フォームの回答用URL（`https://docs.google.com/forms/d/e/<ID>/viewform` の形）が**入力済み**。申込受付は 2026/12/14（月）0:00 から始まっている（`applicationOpensAt`）
   - URLを差し替えるときに通るのはこの形だけ（末尾の `?usp=…` などのクエリは可）。編集用URL（…/edit）、回答一覧（…/responses）、`/forms/` だけ、例示の「…」入りのURLは不正として扱う
   - 参考：URLが空だと、受付中はフォームのボタンを出さず「フォームでの受付は準備中です。LINEまたはお電話でお申し込みください。」と出し、上部・末尾のリンクは「お電話で申し込む方はこちら」、申込欄は「LINE・お電話の、どちらか一つ」に切り替わる
3. `node scripts/check-tarobo-lp-0131.mjs` を実行する
   - 「結果: PASS」が必須。FAIL が1件でもあれば公開しない
4. `npm test` → 全件 pass を確認
5. `npm run build:cloudflare`
   - **`deploy:cloudflare` は再ビルドしない**。直前のビルド結果をそのまま上げるので、必ずこの手順でビルドしてからにする
6. `npm run preview:cloudflare -- --var LOCAL_PREVIEW:true`
   - **ローカル確認専用**。本番デプロイ（手順9）には付けない
   - 付ける理由：`custom-worker.ts` は、`LOCAL_PREVIEW` が `true` のとき以外は正規URL（https://maekawashikan.jp）へ転送するため、付けないとローカルのプレビューが本番へ飛ばされて確認できない
7. プレビューで、スマホ幅の見た目と申込導線（LINE・フォーム・電話）を確認する（下の「実機で確認すること」）
8. 今宿さんのOK
9. `npm run deploy:cloudflare`
10. 公開URL（https://maekawashikan.jp/events/tarobo-2027-01-31）で、もう一度表示と申込導線を確認する

**手順5のあとに設定やファイルを1つでも変えたら、手順5（build:cloudflare）からやり直す。**

## 申し込みの状態の切り替え（リクエストごとに判定）

- ページは `dynamic = "force-dynamic"` で、アクセスのたびにサーバー側で状態を判定する（Cloudflare の増分キャッシュが既定の dummy のままで、一定時間ごとの作り直しが保証されないため）
- 2026/12/14（月）0:00 から、受付中の表示になっている（`applicationOpensAt`）
- before（〜2026/12/13 23:59:59）：「申し込みは、2026年12月14日（月）からです。」だけ。申込ボタン・フォーム・LINE誘導・電話番号（ページ本体）は出さない。JSON-LD の offers も出さない
- open（2026/12/14 0:00〜2027/01/30 23:59:59）：通常表示
- closed（2027/01/31 0:00〜）：「申し込みの受付は終了しました。」
- 2026/12/14 以降は、そのままで受付中の表示を確認できる。受付開始前の表示を見たいときは、`applicationOpensAt` を一時的に未来の日時にして確認し、**必ず元の `2026-12-14T00:00:00+09:00` に戻す**。戻したあとに、点検スクリプト・`npm test`・`npm run build:cloudflare` をやり直す
- メタデータ（検索結果・SNSの説明文）は状態に関係なく、日時・会場・無料・事前申込制までを書く（申込方法は書かない）

### サイト共通フッターについて

- サイト共通フッターには、電話・メール・公式LINEが**全ページに**出る。受付開始前も出る。これは既存の仕様で、このLPでは変えていない（共通部品には触っていない）
- そのため、このページ本体で出していない問い合わせメールも、フッターには表示される。LPだけフッターの連絡先を外すには既存ファイルの変更が要るので、今回はしていない（必要なら別作業で判断）

## 実機で確認すること（プレビューと公開後）

- 公式LINE：**新規の友だち**と**既存の友だち**の両方で、ボタンからトーク画面まで進めること
- フォーム：構築に関わっていないアカウント（一般回答者）で開けること。昼・夜・両方が選べること
- フォーム：送信完了画面の文と、控えメールが届くこと
- 電話ボタン：スマホで押したときの発信先が 080-3204-0317 であること
- スマホ幅：電話ボタンの番号が途中で折り返さないこと、リンクが押しやすいこと
- フォーム側の設定（完了画面「これで申し込みは完了です」、メールアドレス必須、回答のコピーを回答者に送信をオン）は今宿さんの作業

## 残っている【要確認】と、このページでの扱い

| 項目 | このページでの扱い |
| --- | --- |
| 開場時刻（昼13:00／夜18:00） | フラグで出し分け。`showDoorsOpen = false`（いまは画面・JSON-LD・メタデータのどこにも出ない）。前川さんの確認が取れたら `true` にすると表に「開場」列が出る |
| このあとの学び（オンライン歴史ラウンジ／深層編） | 外してある |
| 撮影・録音の可否 | 外してある |
| 前川さんの肖像の使用許可 | 既存サイトで使っている `/profile.png` を、`/events/[slug]` と同じ小さな形で載せている。今回の講演会の告知として使ってよいか念のため確認 |
| 総集編の範囲（三夜の開催地と講座名） | 外してある。「10月と11月に開いた三夜の歴史講座を、一日にまとめ直して」までにとどめた。パンくずも /tarobo へはつながず「トップ › 天狗の山のひみつ 総集編」にした |
| あいさつ文 | 外してある（copy-draft.md の文面のみ） |
| 夜間の道案内（足元・道） | 外してある |
| 問い合わせメール（info@maekawashikan.jp） | ページ本体には出していない（主催・お問い合わせは電話のみ）。共通フッターには出る（上記） |
| 電話の受付時間 | 外してある |
| 徒歩の目安（駅から参集殿）・坂や階段 | 外してある。電車は「近江鉄道・太郎坊宮前駅からお越しください。」のみ |
| 当日受付の有無 | FAQは「事前申込制です。」だけ |
| 定員 | 公開文に出さない。テストと点検スクリプトは、「定員」の語と「〇名」「〇席」の形（数字＋名／席。全角数字も）を検出する。「参加人数」は対象外 |

禁止語の定義は `src/content/tarobo-lecture-0131.ts` の `forbiddenWords` / `forbiddenPatterns` にあり、テストと点検スクリプトで共用している。検査の対象は公開文（content の公開定数・page.tsx の JSX 文字列・メタデータ・JSON-LD）と、**ページを実際に描画したHTML**で、コメントは見ない。

### 実描画の検査（テストと点検スクリプト）

- `scripts/render-tarobo-lp-0131.mjs` が、page.tsx と content を typescript でメモリ上の JS に変換し、react-dom/server で描画する（ファイルは書き出さない）
- next/link・画像部品・パンくず・`@/lib/metadata` は、Next.js なしで描画するための最小の部品に差し替えている。そのため、この検査ではサイト共通のヘッダー・フッター・パンくずの構造化データは見ていない
- テストは12通り（受付前／受付中／受付後 × フォームURLあり／なし × 開場表示あり／なし）を描画し、申込ボタンの出し分け、offers、開場時刻、禁止語、リンク先（#アンカーの参照先 id の実在と、不正なURL）を確かめる
- 点検スクリプトは、いまの設定で3状態を描画して同じ検査をする

## その他

- サイトマップには `sitemap.ts` の静的パスとして載せた（上記）。`public-events.ts` には足していない（`/events/[slug]` 用の一覧で、このページは専用の静的ルートのため）。テストで、sitemap の出力に `/events/tarobo-2027-01-31` がちょうど1件あることを確かめている
- LP 本体とトップ導線はコミット aabd27b に入っている（push 済みかどうか・デプロイの状況は、このメモでは確かめていない）。2026/12/15 の改行修正は未コミットで、デプロイもしていない

## 確認済み（2026/12/14 時点・この作業コピーで実施）

- `npm test`：全68件 pass（実描画12通りを含む）
- `npx tsc --noEmit -p .`：エラーなし
- `npx eslint`（新規ファイルのみ）：エラーなし
- 点検スクリプト：「回答用URLが未入力」の FAIL 1件だけ（想定どおり）。フォームボタンは「非表示（受付期間外）」
- 検査が効くかの確認：表示条件をメモリ上で8通り逆にした（フォームボタン・準備中の文・開場列・申込欄・offers・電話リンクほか）。8通りすべてで実描画の検査が落ちた。ファイルは変えていない
- `npm run build` / `build:cloudflare` / `preview:cloudflare` は今回は実行していない
- スマホ幅のスクリーンショットによる目視、実機での申込導線の確認は未実施（上の「実機で確認すること」で行う）
