# オーナーが する こと（じゅんばん どおりに）

アプリの がわは ぜんぶ できて います。ここに あるのは **オーナーの アカウント・お金・判断が いる こと だけ** です。
いまの 状態は いつでも `npm run launch:check`（手元）か 本番の `/admin` →「つながりの状態」で 見られます（キーの 値は 出ません）。
キーを 入れた ときは デスクトップの ひみつファイルにも 書いて ください。

---

## いそぎ（2026-12-15 改善ループ 24）: Claude の ログインが もうすぐ きれます
- 夜の 作業の きろくに「この ログインは **2026-12-19〜12-22 の あいだに** きれる」と 出て います。きれると 改善ループが とまります（本番の アプリは とまりません）。
- おねがい: 12/19 より 前に、ターミナルで `claude auth login`（1分）。じどうの 作業には `claude setup-token` も つかえます。

## いそぎ（2026-12-14 改善ループ 18）: この PC の ディスク
- 12/14 に **C: ドライブ（235 GB）の あきが 0 MB** に なり、エマ先生の 声の 生成と 確認の DB（Docker）が とまりました。
  わたしは この プロジェクトの 中の 消しても よい もの（ビルドの キャッシュ・古い スクリーンショット）だけ 消して 約 4 GB あけました。
  ディスクの 大部分は この プロジェクトの 外（ほかの プロジェクト・Docker・ダウンロード など）です。わたしは さわって いません。
- おねがい: エクスプローラーで C: を 見て、いらない もの（ほかの プロジェクトの 動画の 書き出し・Docker の 使わない イメージ など）を 消して **20 GB いじょう** あけて ください。
  声の ファイルは 1 文字 あたり 2 回（`.data/tts` と `public/tts`）おかれ、1月の のこりの 声で さらに 約 1 GB ふえます。`.data/tts` は お金を はらった 声の 予備 なので 消さないで ください。
- Docker の postgres:16 の イメージが こわれました。時間が ある ときに ターミナルで `docker pull postgres:16`（いまは かわりに embedded-postgres で 確認して います）。

## A. 小さな 有料トライアルの 前に（この じゅんばんで）

### 1. きめる（お金・判断）
- [ ] **月額の 金額**（税込）と **無料体験の 日数**（いまは 14日）。参考: docs/final/research.md（Work list 9）。
  おすすめは **月 1,980円（税込）・14日・カード不要・きょうだい 6人まで 同じ**。はじめの 家族への 割引は 定価を 下げず プロモーションコードで（`BILLING_PROMO_CODES=1`・research.md の 8）。
- [ ] **Vercel の プラン**: 【要確認】Hobby（無料）は 個人の 非商用 むけ。お金を とる サービスは Pro（月 20ドル くらい）が 必要な はず。課金を はじめる 前に Pro に。
- [ ] **Supabase の プラン**: 【要確認】無料プランは しばらく 使われないと 一時停止・自動バックアップの ダウンロード なし。有料の 家族が いる なら Pro（月 25ドル くらい）を 検討。それまでは 7. の バックアップが 本命。
- [ ] **AI の かいわ**（任意）: `ANTHROPIC_API_KEY` を 入れると AI の 返事・採点。入れなくても 台本で うごく。入れる ときは `AI_DAILY_LIMIT`（1日の 上限・既定 3,000回）で 費用の 上限を きめる。

### 2. 法務の【要確認】を うめる
- [ ] 本番の `/terms`・`/privacy`・`/tokushoho`（もとは `docs/legal/*.md`）の【要確認】: 事業者名・住所・連絡先・責任者・金額・日数・委託先（決済代行・メール・LINE・AI・サーバー の 事業者名と 国）。
- [ ] できれば 専門家（弁護士・行政書士）に 見て もらう。とくに: 外国の 事業者への 提供（個人情報保護法 第28条）、こどもの データ、定期購入の 表示（特商法 第12条の6）、返金しない 定め（消費者契約法）。
  あわせて **2026年の 個人情報保護法 改正**（令和8年法律第56号・遅くとも 2028年7月 施行）: 16歳未満は 同意・通知の 相手が 保護者・消去／利用停止を 求めやすく なる → プライバシーポリシーの 書きかたを 見て もらう（research.md の 5-1）。
- [ ] うめた 文を 開発者（つぎの 作業）に わたすか、`docs/legal/*.md` を 自分で 書きかえる（会社名・メールアドレスを 入れると テストが 止まる ので、そのときは `tests/legal.test.ts` も なおす）。

### 3. 独自ドメイン（お金: 年 数千円）→ docs/final/DOMAIN.md
- [ ] ドメインを 買う → Vercel の Domains に 追加 → DNS → 「Valid」。
- [ ] Vercel の 環境変数: `APP_BASE_URL`・`CANONICAL_HOST` を 新しい ドメインに → 再デプロイ。

### 4. メール（Resend・無料）→ docs/final/EMAIL-LINE.md の 1
**家族に わたす 前に かならず。** これが すむまで、メールで 登録した 家族が パスワードを 忘れると 自分では もどせません（画面は「準備中・ご案内した担当者に ご連絡ください」。記録は のこります）。
- [ ] Resend の アカウント → ドメインを 認証（DNS） → API キー（Sending access）。
- [ ] Vercel: `MAIL_PROVIDER=resend`・`RESEND_API_KEY`・`MAIL_FROM` → 再デプロイ。
- [ ] `/admin` →「メールのテスト送信」で 自分に 届く。

### 5. 課金（Stripe・テストモード）→ docs/final/BILLING.md の「テストモードで スイッチを 入れる」1〜7
- [ ] Stripe の アカウント（テストモード）→ 商品と 月額の Price（1. の 金額）→ シークレットキー → Webhook（`https://<ドメイン>/api/stripe/webhook`）→ カスタマーポータルを 保存。
- [ ] Vercel: `BILLING_ENABLED=1`・`STRIPE_SECRET_KEY`・`STRIPE_WEBHOOK_SECRET`・`STRIPE_PRICE_ID`・`BILLING_PRICE_JPY`・`BILLING_STARTS_AT`（はじめる 日）・（日数を かえる なら）`BILLING_TRIAL_DAYS` → 再デプロイ。
- [ ] テストカード `4242 4242 4242 4242` で 申し込み → 解約 まで ためす。

### 6. LINE（ログイン と 毎月の レポート・無料）→ docs/final/EMAIL-LINE.md の 2（くわしくは docs/run4/LINE-SETUP.md）
- [ ] LINE Developers に プロバイダー → 公式アカウント（Messaging API）と LINE ログインを **同じ プロバイダー** に。
- [ ] Vercel: `LINE_MESSAGING_CHANNEL_ACCESS_TOKEN`・`LINE_MESSAGING_CHANNEL_SECRET`・`LINE_LOGIN_CHANNEL_ID`・`LINE_LOGIN_CHANNEL_SECRET`・`LINE_LOGIN_CALLBACK_URL` → 再デプロイ → LINE で Webhook の「検証」。
- [ ] LINE ログイン チャネルを「公開」に。自分の アカウントで 連携 →「今月のPDFを今すぐ送る」が 届く。

### 7. バックアップを 自動に（無料）→ docs/final/OPERATIONS.md の 3
- [ ] タスク スケジューラに 週1回の `npm run db:backup` を 登録（コマンドは OPERATIONS.md に）。
- [ ] **デスクトップの ひみつファイルの 写しを 安全な 場所に**（`BACKUP_PASSPHRASE` を なくすと バックアップを もどせない。2026-12-06 に 1回目を とりました: ドキュメント\eigo-quest-backups）。

### 8. エラーの 知らせ（任意・無料）
- [ ] Slack か Discord の Incoming Webhook の URL を `ERROR_WEBHOOK_URL` に（同じ エラーは 1時間に 1回 とどく）。入れなくても `/admin` で 見られる。

### 9. さいごの 確認
- [ ] `/admin`「つながりの状態」が ぜんぶ OK（合い言葉 と AI は 未設定でも よい）。
- [ ] 自分で 1家族 作って: 登録 → 子ども → レッスン1 → おうちの方 → 申し込み（テスト）→ LINE → パスワード再設定メール。
- [ ] トライアルの 家族には **合い言葉（SITE_ACCESS_PASSWORD）を 別の 方法で** つたえる（試験公開の あいだは のこす）。

---

## B. 本当に お金を いただく 前に
- [ ] Stripe の 本番の 有効化（事業者情報・口座）→ 本番モードで Price・Webhook・ポータルを 作りなおし → `STRIPE_SECRET_KEY=sk_live_…`・`STRIPE_ALLOW_LIVE=1`・本番の `STRIPE_WEBHOOK_SECRET`・`STRIPE_PRICE_ID`（docs/final/BILLING.md「本番に 切りかえる」）。
- [ ] 2. の【要確認】が ぜんぶ うまって いる・料金ページの 金額 ＝ Stripe の 金額 ＝ 特商法の 表記。
- [ ] 一般公開の ときは `SITE_ACCESS_PASSWORD` を 消して 再デプロイ（`npx vercel@latest env rm SITE_ACCESS_PASSWORD production`）。

## C. 毎月
- [ ] 1日〜3日: LINE の レポートが 送られたか（`/admin` の エラー・Vercel の Logs）。
- [ ] エマ先生の 声の のこり: ElevenLabs の 月の 枠が もどったら `npm run tts:generate`（とちゅうから つづく）→ そのあと 再デプロイ（声は public/tts に 入る ので デプロイで 本番に 出る）。
  2026-12-06 時点: 声の ファイル 3,815（L1〜L88 の 文）。ただし 12月の 内容レビューで 文を なおした ので、**ぜんぶの 文に 声が そろった レッスンは 67**（のこりの 文は ブラウザの 読み上げ）。
  12月の 枠（見つもり 約10万文字）は 使いきり。のこり 約 325万文字 ＝ Creator プランだと 約 3年。早く そろえるなら 上の プラン（お金の 判断）。
- [ ] `/admin` の エラー・ご意見・退会の 理由を 見る。バックアップの フォルダが ふえて いるか。
