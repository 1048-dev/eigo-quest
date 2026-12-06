# 独自ドメインの 手順（FINAL 8）

いまの 公開 URL は `https://eigo-quest-iota.vercel.app`（Vercel の 仮の ドメイン）。保護者に 信頼して もらう・メールを 送る（Resend は 自分の ドメインが 必要）・LINE の 審査 の ために、独自ドメインに します。

## 1. ドメインを 買う（オーナー・お金が かかる）
- お名前.com・Cloudflare Registrar など どこでも よい。`.jp` か `.com`（【要確認：年 1,500〜4,000円 くらい】）。
- 例: `eigoquest.jp`。アプリは `app.` などの サブドメインでも、ドメインそのもの（apex）でも よい。下では `<ドメイン>` と 書きます。

## 2. Vercel に つなぐ
1. Vercel の ダッシュボード → プロジェクト eigo-quest → Settings → Domains → **Add** → `<ドメイン>`（apex の ときは `www.<ドメイン>` も いっしょに 追加し、どちらかに リダイレクト）。
2. 画面に 出る DNS の 値を ドメインの 会社の DNS 設定に 入れる:
   - apex（例 `eigoquest.jp`）: **A レコード** → Vercel の 画面に 出る IP
   - サブドメイン（例 `app.eigoquest.jp`）: **CNAME** → Vercel の 画面に 出る 値（`…vercel-dns…`）
3. 数分〜数時間で Vercel の 画面が「Valid Configuration」。HTTPS の 証明書は Vercel が 自動で 出す（無料）。
4. （CLI でも できる: `npx vercel@latest domains add <ドメイン>`）

## 3. アプリの 設定を 新しい ドメインに（ぜんぶ 同じ 日に）
Vercel の 環境変数（production）を かえて 再デプロイ（docs/final/EMAIL-LINE.md の「環境変数の 入れかた」）:

| 変数 | 新しい 値 |
| --- | --- |
| `APP_BASE_URL` | `https://<ドメイン>` |
| `CANONICAL_HOST` | `<ドメイン>`（入れると 古い `*.vercel.app` で ひらいた 画面を 新しい ドメインへ 自動で うつす。API・webhook は うつさない） |
| `LINE_LOGIN_CALLBACK_URL` | `https://<ドメイン>/api/auth/line/callback`（LINE を つかって いる とき） |
| `MAIL_FROM` | `英語クエスト <no-reply@mail.<ドメイン>>`（Resend で 認証した ドメイン） |

外の サービスの 登録も:
- LINE Developers: LINE ログインの コールバック URL・Messaging API の Webhook URL（`https://<ドメイン>/api/line/webhook`）
- Stripe: Webhook の エンドポイント `https://<ドメイン>/api/stripe/webhook`（新しく 追加 → 新しい `whsec_…` を `STRIPE_WEBHOOK_SECRET` に → 古い エンドポイントは 1週間 くらい のこして から 消す）
- Resend: 送信ドメインの 認証（EMAIL-LINE.md の 1）

## 4. たしかめる
- `https://<ドメイン>` が ひらく・合い言葉の 画面（試験公開の あいだ）→ 入れる → レッスン 1。
- `https://eigo-quest-iota.vercel.app/map` を ひらくと `https://<ドメイン>/map` に うつる（CANONICAL_HOST）。**合い言葉は ドメインごと**なので、新しい ドメインで もう一度 入れる。
- `/admin` の「つながりの状態」に「要確認」が ない（ドメインの ちがいを 見つけて くれる）。
- LINE で ログイン・Stripe の テストの 申し込み（webhook が とどく）・パスワード再設定メールの リンクが 新しい ドメイン。

## メモ
- HSTS（`Strict-Transport-Security: max-age=63072000`）を つけて いる ので、いちど HTTPS で ひらいた ブラウザは 2年 HTTP に もどれません。`includeSubDomains` は つけて いない ので、ドメインの ほかの サブドメインには 影響しません。
- 古い `*.vercel.app` は 消さなくて よい（CANONICAL_HOST で 新しい ドメインへ）。
