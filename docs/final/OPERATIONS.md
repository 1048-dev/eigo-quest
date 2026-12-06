# 運営の 道具（FINAL 8）: エラーの きろく・運営ページ・DB の バックアップ

## 1. エラーの きろく
- **サーバー**: API の 共通の ラッパー（`withApi`・`withOffline`・`withAuthApi`）で おきた エラーを `src/lib/ops/errorLog.ts` の `logError` が:
  1. Vercel の Runtime Logs に 1行の JSON（`{"level":"error","source":"server","scope":"api:…","name","code","message","fp"}`）
  2. DB の 表 `ErrorEvent` に「同じ エラー × 日本時間の 1日」で 1行（回数を 数える）。毎日の cron（trial-cleanup）が 30日より 前を 消す
  3. `ERROR_WEBHOOK_URL`（Slack／Discord の Incoming Webhook・https だけ）が あれば、同じ エラーは 1時間に 1回 知らせる
- **ブラウザ**: `ErrorReporter`（レイアウト）が 画面の エラー・とりこぼした Promise を `/api/client-error` へ（1ページ 5件まで・拡張機能や ネットワークの ゆれは 送らない）。画面が こわれた ときは `src/app/error.tsx`（かなの「うまく ひらけなかったよ」・もう いちど）。
- **個人情報を 入れない**: Prisma の エラーは 文を のこさない（引数に こどもの こたえ・メールが 入る ことが ある → name と code だけ）。ほかの 文も メール・URL の クエリ・長い 英数字（トークン）・6けた 以上の 数字を ふせて 300文字まで。IP・端末・学習者は 保存しない。ページは 形だけ（`/lesson/[n]`）。
- 見かた: 本番の `/admin` →「エラー（直近7日）」。時刻つきの くわしい ログは Vercel → プロジェクト → Logs。
- 止める: `ERROR_LOG_DB=0`（DB に 書かない。ログだけ）。

## 2. 運営ページ `/admin`
`ADMIN_PASSWORD` で 守る（サイトの 合い言葉の 内側・cookie 12時間・同じ IP から 15分に 5回まで）。
- これまで（run16 B）: 全体の 数・毎日の 学習・レッスン完了・お子さまごとの 進み・どこで 止まったか・「いってみよう」・ご意見
- **FINAL 8 で 足した もの**
  - **つながりの状態**: 公開 URL・メール・LINE ログイン・LINE 公式アカウント・月額課金（テスト／本番）・定期実行・AI・エラーの 知らせ・合い言葉 を OK／要確認／未設定 で。
    値は 出さない。独自ドメインと LINE の コールバック・メールの 差出人の ドメインが ちがう ときも「要確認」。手元では `npm run launch:check -- --env-file .env.production.local`。
  - **エラー（直近7日）**
  - **ご家庭を さがす**（お問い合わせ用）: 登録の メールアドレス か 記号 F-xxxxxx → 登録日・パスワード／暗証番号の 有無・LINE・プランの 状態・お子さま（記号・ニックネーム・学年・クリア・最後の 学習）。メールアドレスは ふせて 表示（`ta***@example.com`）。URL には メールを 入れない（保護者の id だけ）。
  - **無料体験を のばす**（1〜60日。申し込みずみの ご家庭は 決済代行の がわで）。課金が 無効の あいだは 制限が ないので 見た目だけ。
  - **メールの テスト送信**（Resend を 入れた あとの 確認）
- できない こと（わざと）: 学習の 記録の 書きかえ・削除・退会・返金。退会は ご本人が 保護者ページで、返金・解約は 決済代行の ダッシュボードで。
- 運営の 操作は ログに のこる（`[admin] extend-trial F-xxxxxx +7d`。メールアドレスは 出さない）。

## 3. DB の バックアップ
```
npm run db:backup                        # 本番（デスクトップの ひみつファイルの DIRECT_URL）→ ドキュメント\eigo-quest-backups\<日時>\
npm run db:backup -- --keep 8            # のこす 数（既定 8。古い ものから 消す）
npm run db:restore -- --from <フォルダ> --url postgresql://eigo:eigo@127.0.0.1:5544/eigo_restore --secrets <ひみつファイル>
npx tsx scripts/final8-backup-check.ts   # 使いすての DB（5544）で 取る → もどす → 中身を くらべる（8項目）
```
- **読むだけ**: 1つの「READ ONLY・REPEATABLE READ」の トランザクションで ぜんぶの 表を 読む（表どうしの 中身が ずれない・本番に 書けない）。
- 本番の DB が コードより 古い（マイグレーション前）ときも `SELECT *` で 実際に ある 列・表を 読む（ない 表は とばす）。
- 表ごとに `<表>.jsonl.gz`。ひみつファイルに `BACKUP_PASSPHRASE` が あれば **AES-256-GCM で 暗号化**（`.enc`）。FINAL 8 で ひみつファイルに 入れました（**なくすと もどせない**。ひみつファイルごと 安全な ところに 写しを）。
- `manifest.json`: 日時・表ごとの 行数・SHA-256・さいごの マイグレーション。もどす ときに SHA-256 と 行数を くらべる。
- **もどす 先は 手元の DB だけ**（localhost・5432 以外）。本番に まるごと もどす 道具は つくって いない（あやまって 本番を 上書き しない）。本番で こまった ときは、手元に もどして 中身を たしかめ、必要な 行だけ 入れなおす。
- 2026-12-06 に 本番の バックアップを 1回 とった（27表・22,106行・暗号化）。その バックアップを 手元の 5544 に もどして 行数が ぜんぶ 一致する ことも たしかめた（古い スキーマ → いまの スキーマ）。
- **自動で とる**（オーナー）: Windows の タスク スケジューラに 週1回。PowerShell（管理者でなくて よい）で 1回だけ:
  ```
  schtasks /Create /SC WEEKLY /D SUN /ST 03:00 /TN "eigo-quest-db-backup" /TR "cmd /c cd /d C:\Users\EMICLE\eigo-quest-night && npm run db:backup >> %USERPROFILE%\Documents\eigo-quest-backups\backup.log 2>&1"
  ```
  PC が ついて いる 時間に。ときどき `backup.log` と フォルダを 見る。
- Supabase 自身の バックアップ: 【要確認：無料プランでは 自動の バックアップを ダウンロード できない／有料（Pro）で 毎日 7日分】。有料に するまでは この スクリプトが 本命。
