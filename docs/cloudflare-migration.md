# 前川史観：Cloudflareへの移転

## 公開先

- 移転先：`https://maekawashikan.jp`
- 旧URL：`https://maekawa-shikan-site-v2.vercel.app`
- Cloudflare Worker名：`maekawa-shikan`
- ドメインの登録・更新はXサーバーで継続する。
- Next.jsの申込APIを維持するため、OpenNextでWorkersへデプロイする。

## 現在の確認結果

- Cloudflare側に無料プランのゾーンを追加し、メール用4レコード（MX、SPF、Google所有権確認、`google._domainkey`のDKIM）を取り込んだ。管理画面の表示と公開DNSを照合した。
- Cloudflareが割り当てたネームサーバー：`hadlee.ns.cloudflare.com`、`martin.ns.cloudflare.com`。
- Xサーバーの保存済み設定を`hadlee.ns.cloudflare.com`、`martin.ns.cloudflare.com`へ変更済み。元の設定は`ns1.xdomain.ne.jp`、`ns2.xdomain.ne.jp`、`ns3.xdomain.ne.jp`。
- Cloudflare向けビルド、Workersのデプロイドライラン、型チェック、既存テスト34件を確認。
- ローカルWorkers環境でトップ・リアル講座・オンライン・プロフィール・申込案内を取得し200。実ブラウザでリアル講座の画面を確認。サイトマップ・robotsは200、存在しないページは404、終了済み会員APIは410。
- Cloudflareへデプロイ済み：`https://maekawa-shikan.stepout-harness.workers.dev`。最新の確認済みバージョンは`d9c0f8d4-302f-4953-83c5-a866415a3f03`。
- Workerのカスタムドメインに`maekawashikan.jp`を接続済み。Cloudflare DNSの管理画面で、Worker用レコードとメール用4レコードの計5件を確認した。
- ユーザーが右パネルでXサーバーにログインした後、XサーバーのDNS一覧とメール用4レコードを照合し、ネームサーバー設定の変更を保存した。保存後の契約情報画面でも指定の2件を確認済み。
- `a.dns.jp`（203.119.1.1）の委任先がCloudflareの2件へ切り替わり、Cloudflareゾーンも`active`になった。Cloudflare Public DNSとGoogle Public DNSの両方でWeb用Aレコードを取得できる。HTTPSは証明書検証を有効にしたcurlと、DNSの上書きをしない右パネルの実ブラウザの両方で開通を確認した。
- Vercelのプロジェクトルートを本番公開済み。ルートIDは`b513fecf-fe06-4ae3-8dab-a649fd616bbe`、公開版IDは`ff1bdd5e-de21-4965-85b6-a1364eecf60b`。APIから`isLive: true`も再取得して確認した。旧サイトのコードの再デプロイはしていない。
- 旧URLのトップ・`/real`・`/online`・`/story/kimigahata`・クエリ付き`/real?utm_source=line&utm_content=history%20salon`は、すべて同じパス・クエリの新URLへ308転送され、転送先200を確認。実ブラウザでも旧`/real?utm_source=migration_check#schedule`から新ドメインへ移り、クエリとフラグメントが保持されることを確認した。
- このチャットの15分間隔ハートビート「前川史観のDNS反映と移転完了」（`dns-2`）は、監視目的を達成したため削除して終了した。
- Cloudflare公開版で主要ページ・画像・サイトマップ・robotsの200、存在しないページの404、受付終了APIの410、入力不足・署名なしの400を確認。
- 実DBの受付終了イベントID11を使ったPOSTで、DB読み取り後に409「この回の受付は終了しています」を返すことを確認。3並列リクエストすべて同じ結果。新規の会員・出席登録は行っていない。
- 新ドメインの確認中に取得した公開環境ログ26イベントはすべて`ok`、例外0・コンソールエラー0。
- DNS切替後もMX・SPF・Google確認TXT・DKIM公開鍵が公開DNSに残っていることを確認した。続くユーザー指示で実メール送受信とiPhone実機確認も実施済み（下記）。実際の新規申込・決済は未確認。
- 補足：確認用端末の標準DNSでは、一部のリクエストがまだ`ENOTFOUND`になる。公開DNSの応答・証明書検証付きHTTPS・右パネルの通常ブラウザで開通を確認しており、端末側に残るキャッシュと区別した。Web取得ツールは新ドメインを取得できなかったため、同ツールによる表示確認は未確認。実際に使用した表示確認はcurlと右パネルのブラウザ。

## 接続設定

ユーザーから移送承認を受け、Vercelの本番環境から以下の2件をCloudflareのSecretsへ移送済み。`wrangler secret list`で登録名を再取得して確認した。

- `TURSO_DATABASE_URL`
- `TURSO_AUTH_TOKEN`

Vercel CLIのAPI応答をメモリ内で受け取り、Wranglerの標準入力へ渡した。値の画面表示と秘密情報ファイルの作成は行っていない。`.env*`の直接読み取りも行っていない。DBの構造と既存データは変更しない。

Workersで実DBアクセスを確認した際、DBライブラリがNode HTTP経由のfetchを使って500になった。`src/lib/db.ts`をHTTP専用クライアントとネイティブfetchへ変更し、同じ実データでローカル・公開環境の両方が409を返すことを確認した。申込APIのエラーログにもスタックを含め、移転後の障害原因を調べられるようにした。

ソースにはStripe/Notionの旧APIも残っているが、今回取得したVercel環境変数一覧にStripe/Notionの設定はなかった。`/api/checkout`、`/api/members`、`/api/mypage`は受付終了の410応答。

## ビルドと確認

```sh
npm run build:cloudflare
npm run preview:cloudflare
npx wrangler deploy --dry-run
```

Cloudflare用ビルドでは正規URL・OG画像URL・サイトマップを新ドメインへ向ける。画像は原本配信にし、画像変換サービスの新規契約を前提にしない。既存の`npm run build`によるVercelビルドも維持する。

## 本番切替の順序

1. 実施済み：承認された本番接続設定2件をWorkers Secretsへ登録。
2. 実施済み：Workerを公開し、公開された実URLでページ・画像・申込案内・API・エラーログを確認。
3. 実施済み：Workerのカスタムドメインとして`maekawashikan.jp`を設定。
4. 実施済み：XサーバーのDNSレコード一覧とCloudflareの取り込み結果を照合。メール用4レコードを維持。公開DNSでは親側DSレコードが存在しないことも確認済み。
5. 実施済み：XサーバーでネームサーバーをCloudflare指定の2件へ変更。JP側への委任反映とCloudflare有効化を確認。
6. 実施済み：新ドメインのDNS・HTTPS・主要ページ・画像・申込案内とDB読み取りを確認。続くユーザーの明示指示で実メール送受信とiPhone実機確認も実施。
7. 実施済み：新ドメインの稼働確認後、Vercelプロジェクトルートを`update_route_versions`の`promote`で本番公開。`docs/legacy-vercel-redirect.json`はコード設定で実施する場合の代替案であり、本番には適用していない。
8. 実施済み：旧URLのトップ・リアル講座・オンライン講座・物語ページ・クエリ付きURLが同じパスの新URLへ308転送され、転送先200になることを実測。実ブラウザでフラグメントも保持されることを確認。

旧URLの`/api`と`/_next`は転送対象から除外する。外部サービスのPOST通知と、旧ページを開いている利用者のスクリプト読み込みを維持する。旧Vercelプロジェクトを削除しない。

## メール・スマートフォンの追加確認：2026/11/08（日）

- メール：`info@maekawashikan.jp`と別組織の今宿さんのアカウントの間で、新規送信・受信・実際のGmail画面からのinfo名義返信を確認。受信トレイに届き、info名義の送信・返信の受信ヘッダーはSPF/DKIMともpass。詳細と受信IDはプロジェクトルートの`docs/mail-gmail-setup.md`に記録。
- 実機：ユーザーがiPhoneをロックした後、iPhoneミラーリングで接続。Safariのステータスバーが4Gであることを確認し、構築用PCのDNS設定を使わない通信で新ドメインを開いた。
- トップの見出し・本文・参加ボタン、ハンバーガーメニューの展開と選択、オンライン講座ページの本文・YouTubeサムネイル・次回案内・参加ボタンを実画面で確認。確認した縦向き表示では文字の横はみ出しやボタンの崩れは見られなかった。
- 「全10回パスで参加する」をタップして、YOORの「近江にみちびかれて」の案内ページが開くことを実機で確認。申込・登録・決済は行っていない。
- Safariのアドレス欄に旧`maekawa-shikan-site-v2.vercel.app/real`を入力してアクセス。新`maekawashikan.jp`へ移り、会場講座の見出し・受付終了案内が表示された。メニューからプロフィールへ移動し、本文の折り返しとスクロールも確認した。
- 2026/11/09（月）に共通受信配送ログを再確認。ユーザーによる管理コンソールの本人確認後、同じテストメールのMessage-IDで検索し、前川さんの`shinsan2014@gmail.com`が「Google 内部サーバーに送信済み」、全体が「3/3 通を配信」、一致ルールが「前川史観研究所 info 共通受信」であることを取得した。詳細はプロジェクトルートの`docs/mail-gmail-setup.md`に追記。追加メール送信と設定変更はしていない。
- 未確認：Android・他の画面幅・横向き表示、実際の申込完了・決済、前川さん本人の受信トレイ表示・迷惑メール分類・既読。前川さん本人のinfo名義の送信設定は別手順であり、今回の送受信確認に含めていない。
- この追加確認ではコード・本番設定・DB・メール設定を変更していない。

## 戻し方

- DNS委任変更前：既存URLのサイトはそのまま稼働する。
- 旧URLリダイレクトの適用後：該当するプロジェクトルートを無効化して公開する。設定は削除しない。プロジェクトルートの変更は、サイトのデプロイをロールバックしても戻らない点に注意する。
- Cloudflare側の不具合：Workersの直前の正常バージョンへ戻す。DNSも戻す場合は、Xサーバーの元の3つのネームサーバーと保存済みレコードを使用する。DNSキャッシュがあるため即時復旧とは限らない。

## 参照

- CloudflareのNext.js対応：<https://developers.cloudflare.com/workers/framework-guides/web-apps/nextjs/>
- OpenNextの既存アプリ設定：<https://opennext.js.org/cloudflare/get-started>
- OpenNextの環境変数：<https://opennext.js.org/cloudflare/howtos/env-vars>
- Vercelプロジェクトルートのステージ・公開：<https://vercel.com/docs/cli/routes>
- 既存メール設定の記録：このプロジェクトの`../../docs/mail-gmail-setup.md`

Cloudflareの案内ではvinextも紹介されている。既存のNext.jsビルドを維持しながら移行するため、今回はOpenNextを選択した。
