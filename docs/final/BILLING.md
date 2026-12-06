# 月額課金（Stripe）の しくみと スイッチの 入れかた（FINAL 8）

いまは **止まっています**（BILLING_ENABLED が 空・Stripe の キーが ない）。この 状態では いままでどおり 料金なし・制限なしです。

## うごき
- **無料体験**: 登録した 日から 14日（`BILLING_TRIAL_DAYS`）。カード不要。課金を 入れる 前に 登録した 家族は `BILLING_STARTS_AT` の 日から 数える。
- **申し込み**: おうちの方の ページ → 「ご利用プラン」→「月額プランに申し込む」→ Stripe Checkout（カード入力）。無料体験中に 申し込んでも、無料体験の おわる 日まで 請求しない（Stripe の trial_end。のこりが 49時間より 短いときは 49時間後）。
- **状態**: Stripe の webhook（`/api/stripe/webhook`）が サブスクを Stripe から 取りなおして `Parent` に 書く（TRIALING / ACTIVE / PAST_DUE / CANCELED・更新日・解約の 予約）。
- **カードの 変更・領収書・解約**: 「お支払いの管理・解約」→ Stripe の カスタマーポータル。
- **無料体験が おわって 申し込みが ない／解約して 期間が おわった**: 子どもは「だれが あそぶ？」で えらべない（402）、マップに「むりょうの きかんが おわったよ」と 出て クエストが 出ない。**記録は 消さない**。としょかん・シールちょう などは そのまま（やわらかい 制限）。
- **カードの 決済失敗（past_due）**: 学習は 止めない。おうちの方の ページで カードの 更新を おねがいする。Stripe の 再請求の 設定で 最後に canceled に なる。
- **退会**: 有効な サブスクを その場で 止めてから アカウントを 消す（止められなければ 退会を 中止）。Stripe の 顧客（請求の 記録）は 経理の ため のこす。
- Stripe に わたすのは 保護者の id と メールアドレスだけ。子どもの 名前・学年・学習記録は わたさない。カード番号は アプリに 来ない。

## テストモードで スイッチを 入れる（運営者が する こと）
1. Stripe の アカウントを 作り、**テストモード** に する（無料）。
2. 商品カタログ → 商品「英語クエスト 月額プラン」→ 価格: 定期・毎月・JPY・金額（税込）。できた `price_…` を ひかえる。
3. 開発者 → API キー → シークレットキー `sk_test_…`。
4. 開発者 → Webhook → エンドポイントを 追加: `https://<本番の ドメイン>/api/stripe/webhook`。イベント:
   `checkout.session.completed`, `customer.subscription.created`, `customer.subscription.updated`, `customer.subscription.deleted`,
   `customer.subscription.paused`, `customer.subscription.resumed`, `customer.subscription.trial_will_end`, `invoice.paid`, `invoice.payment_failed`。
   署名シークレット `whsec_…` を ひかえる。
5. 設定 → Billing → カスタマーポータル: 「サブスクリプションの キャンセル」を オン・**期間の 終了時に キャンセル**、支払い方法の 更新・請求書の 履歴を オン → 保存（テストモードでも 1回 保存が 必要）。
6. Vercel の 環境変数（Production）に: `BILLING_ENABLED=1`・`STRIPE_SECRET_KEY`・`STRIPE_WEBHOOK_SECRET`・`STRIPE_PRICE_ID`・`BILLING_PRICE_JPY`（料金ページの 表示。Price と おなじ 金額）・`BILLING_STARTS_AT`（今日。例 `2027-01-15T00:00:00+09:00`）→ 再デプロイ。
   マイグレーション `20261207090000_billing` は 足すだけ（本番の デプロイで 自動）。
7. テストカード `4242 4242 4242 4242`（期限は 未来・CVC は 何でも）で 申し込み → おうちの方の ページが「無料体験中…お申し込みずみ」に なる → ポータルで 解約 → 「解約の手続きずみ」。
   Stripe の ダッシュボードの テストクロック で 無料体験の おわり・更新・決済失敗 も ためせる。

## 本番に 切りかえる（テストで ぜんぶ たしかめてから）
- Stripe の 本番の 有効化（事業者情報・口座）。本番モードで 2〜5 を やりなおす（キー・Price・Webhook・ポータルは 本番と テストで べつ）。
- `STRIPE_SECRET_KEY=sk_live_…`・`STRIPE_ALLOW_LIVE=1`・本番の `STRIPE_WEBHOOK_SECRET`・`STRIPE_PRICE_ID`。
- 特定商取引法に基づく表記・利用規約・プライバシーポリシーの【要確認】を うめる（価格・日数・事業者情報）。

## 道具・確認
- コード: `src/lib/billing/`（config・access〈プランの 状態〉・stripe〈REST・署名〉・service〈DB〉・pricing〈料金ページの 文〉）、API `src/app/api/billing/*`・`src/app/api/stripe/webhook`、画面 `/pricing`・`src/components/parent/BillingPanel.tsx`。
- テスト: `tests/final-billing.test.ts`（Stripe は fetch の モック）。
- 本物の DB と ブラウザ: `npx next build && npx tsx scripts/final8-billing-screens.ts`（ダミーの テストキー。Stripe には つながない）→ `docs/final/billing/*.png`。
