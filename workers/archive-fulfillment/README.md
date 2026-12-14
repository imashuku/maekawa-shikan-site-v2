# 単発チケットの視聴案内

専用のCloudflare WorkerがStripeの支払い確定通知を受け取り、決済時に選ばれた回の限定公開リンクを送る。公開サイトと出版支援のWebhookから独立しており、テスト用と本番用のWorker・D1・Payment Linkも分離する。

## 接続

1. 設定の対象環境を指定し、専用D1に `wrangler d1 migrations apply ORDERS --remote` を適用する。テストは `--env ''`、本番は `--env production`。いずれも `--config workers/archive-fulfillment/wrangler.jsonc` を付ける。
2. 対象環境の `MAIL_FROM` に認証済み送信元を設定し、送信専用の `RESEND_API_KEY` をWorkerのシークレットに登録する。メールの返信先は `info@maekawashikan.jp`。
3. 視聴リンクは運用ガイドの指定表を正本とする。秘密情報の出力を避けるため、`node --experimental-strip-types workers/archive-fulfillment/archive-config.mjs | npx wrangler secret put ARCHIVE_LINKS_JSON --env '' --config workers/archive-fulfillment/wrangler.jsonc` のように直接渡す。本番は `--env production` を使う。
4. 対応するStripeモードでアカウントのWebhookを追加する。宛先は専用Workerの `/stripe`。通常の決済完了 `checkout.session.completed` と、遅れて確定する決済 `checkout.session.async_payment_succeeded` を指定する。宛先の署名用シークレットを `STRIPE_SIGNING_SECRET` に登録する。署名の検証にStripe APIキーは不要。
5. テスト環境で第5回のテストカード決済を行い、Webhook応答、D1の対象回と送信結果、受信メール、未ログインの実再生を照合する。同じイベントをStripeから再送し、追加送信されないことも照合する。本番の接続はこの確認後に行う。

## 送付状況の確認

- `queued` / `sending` は自動処理の待機中。Stripeには台帳への保存後に成功応答を返す。保存できなければ失敗を返し、Stripe側の再送に任せる。
- `awaiting_archive` は視聴リンクの登録待ち。運用ガイドに追加し、上記のコマンドでWorkerのリンク設定を更新すると定期処理で再開する。開催前のZoom案内は運用ガイドの手順で対応する。
- `accepted` はメールサービスが受け付けた状態。受信箱への到着を示すものではない。配信状況やバウンスはResendで `provider_id` を照合する。
- `needs_review` は運営による確認対象。金額・回・宛先の不一致や再試行期限切れなどが含まれる。再送前に、Stripeの決済詳細、`provider_id` またはResend上の `stripe_session` タグ、送付済みメールを照合する。旧注文をまとめて再送しない。

CloudflareのD1管理画面でテスト／本番を確認してから、次の読み取りクエリを使う。

```sql
SELECT session_id, round, status, reason, attempts, provider_id
FROM archive_orders
WHERE status <> 'accepted'
ORDER BY created_at;
```

同じCheckout Sessionを台帳の主キーとし、同時送信を条件付き更新で防ぐ。通信結果が不明なときは、同じ本文とResendの重複防止キーで再試行する。Resend側の重複防止期間は24時間のため、初回試行から23時間で自動再試行を打ち切り、運営確認へ回す。

停止が必要な場合はStripeのこの宛先を無効にし、Workerの定期処理も停止する。再接続時は、停止中の決済と台帳を照合してからStripeで対象イベントを再送する。
