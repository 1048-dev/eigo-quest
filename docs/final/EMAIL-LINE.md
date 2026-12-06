# メールと LINE の スイッチの 入れかた（FINAL 8）

アプリの がわは できています。**キーを Vercel の 環境変数に 入れて 再デプロイ する だけ** で うごきます。
入れて いない あいだは:
- メール: 本番では **送りません**（パスワードの 再設定・メールアドレスの 確認が 届かない）。FINAL 8 から、本番で 送り方が ない ときに サーバーの ディスクへ 書く ことも やめました（リンクの トークンを のこさない）。
- LINE: 「LINEでログイン」ボタンが 出ません。毎月の レポートは 送らず dry-run です。

いまの 状態は 本番の **運営ページ `/admin` の「つながりの状態」**、または 手元で `npm run launch:check` で 見られます（値は 出ません）。

## 環境変数の 入れかた（共通）

```
npx vercel@latest env add 変数名 production     # 値を きかれるので はりつける（画面には 出ない）
npx vercel@latest deploy --prod                  # または Vercel の ダッシュボード → Deployments → いちばん上の「…」→ Redeploy
```

- 値に 空白や 日本語が ある とき（MAIL_FROM など）も そのまま はりつけて よい（" は いらない）。
- 入れた 値は デスクトップの ひみつファイルにも 書いて おく。

---

## 1. メール（Resend）

パスワードを 忘れた 保護者への 再設定メール・LINE だけで 登録した 保護者の メール追加の 確認メール に つかいます（月に 数十通の 見こみ）。

1. **独自ドメインを 先に 用意する**（docs/final/DOMAIN.md）。Resend は 自分の ドメインからしか 他人に 送れません（`*.vercel.app` からは 送れない）。
2. https://resend.com で アカウントを 作る（無料プラン。【要確認：無料の 上限（1か月 3,000通・1日 100通 くらい）】）。
3. Domains → Add Domain → 送信用の サブドメインを おすすめ（例 `mail.example.com`）。リージョンは Tokyo（ap-northeast-1）が あれば それ。
4. 画面に 出る DNS レコード（MX・TXT〈SPF〉・TXT〈DKIM: `resend._domainkey`〉）を ドメインの DNS に 追加 → Verify。数分〜数時間。
   - できれば DMARC も: `_dmarc.example.com` に TXT `v=DMARC1; p=none;`（迷惑メールに 入りにくく なる）。
5. API Keys → Create → 権限は **Sending access**・ドメインは 3 の もの だけ → `re_…` を ひかえる。
6. Vercel に:
   - `MAIL_PROVIDER` = `resend`
   - `RESEND_API_KEY` = `re_…`
   - `MAIL_FROM` = `英語クエスト <no-reply@mail.example.com>`（3 で 認証した ドメインの アドレス）
   - `APP_BASE_URL` = `https://<独自ドメイン>`（メールの リンクの もと。もう ある ときは 独自ドメインに かえる）
7. 再デプロイ → `/admin` → 「メールのテスト送信」で 自分の アドレスに 送る → 届くか（迷惑メールも）見る。
8. 本当の 流れも 1回: ログイン画面 →「パスワードを忘れた」→ 自分の 保護者アカウントの メール → 届いた リンクで 再設定。

ほかの 送信サービス（SMTP）を つかう ときは `MAIL_PROVIDER=smtp`・`SMTP_URL=smtps://user:pass@host:465`・`MAIL_FROM`。

## 2. LINE（ログイン と 毎月の レポート）

くわしい 画面の 手順は **docs/run4/LINE-SETUP.md**（そのまま つかえます）。ここでは 本番（Vercel）での 要点だけ。

1. LINE Developers で プロバイダーを 1つ 作る。**LINE ログイン と 公式アカウント（Messaging API）は かならず 同じ プロバイダー**（ちがうと レポートが 届かない）。
2. LINE 公式アカウントを 作り Messaging API を 有効に（プロバイダーは 1 の もの）。応答設定: Webhook オン・応答メッセージ オフ。
   【要確認：公式アカウントの 無料の メッセージ数（いまの 無料プランは 1か月 200通 くらい）。毎月の レポートは 1家族 1通（きょうだいは 1通に まとまる）なので、だいたい 200家族まで 無料】
3. Messaging API チャネル:
   - チャネルシークレット → `LINE_MESSAGING_CHANNEL_SECRET`
   - チャネルアクセストークン（長期）→ `LINE_MESSAGING_CHANNEL_ACCESS_TOKEN`
   - Webhook URL: `https://<ドメイン>/api/line/webhook` → 再デプロイの あとで「検証」→ 成功・「Webhookの利用」オン・「Webhookの再送」オン
4. LINE ログイン チャネル（おなじ プロバイダー）:
   - チャネル ID → `LINE_LOGIN_CHANNEL_ID`、チャネルシークレット → `LINE_LOGIN_CHANNEL_SECRET`
   - コールバック URL: `https://<ドメイン>/api/auth/line/callback` を LINE に 登録し、**おなじ 値** を `LINE_LOGIN_CALLBACK_URL` に
   - 「リンクされた LINE 公式アカウント」に 2 の アカウント（ログインの とき 友だち追加を すすめる）
   - チャネルを「公開」に する（開発中の ままだと 運営者 しか ログイン できない）
5. `APP_BASE_URL` が 公開 URL に なって いる ことを たしかめて 再デプロイ。`/admin` の「つながりの状態」で LINE の 2行が OK。
6. ためす: 自分の 保護者アカウント → おうちの方 →「LINE の連携」→ 連携 → 「LINE で学習レポート」→「今月のPDFを今すぐ送る」→ 自分の LINE に 届く → 「PDFをひらく」。
7. 毎月の 配信は Vercel Cron（`vercel.json`: 毎月 1〜3日 9:00 JST）が `CRON_SECRET` で よぶ。もう 設定ずみ。

### ドメインを かえた とき
LINE の コールバック URL・Webhook URL・`LINE_LOGIN_CALLBACK_URL`・`APP_BASE_URL` を ぜんぶ 新しい ドメインに。`/admin` が ちがいを「要確認」で 知らせます。
