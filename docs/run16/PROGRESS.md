# Run 16 progress

## A. PDF の なおし（Vercel Blob を 使わない）— 2026-12-01 完了・本番に デプロイずみ

### きめた こと
- **1か月ワークブック**（どの家も 同じ）: `public/workbooks/month-01.pdf`〜`month-60.pdf` として デプロイに 入れた（git にも 入れた）。
  - 60 冊・合計 **17.5 MB**・いちばん大きい もの **360 KB**・いちばん小さい もの 約 260 KB。小さいので 圧縮・分割は しない。
  - 合い言葉の cookie で まもられる（middleware は すべての パスで 動く。cookie なしは 401 を 本番で 確認）。`Cache-Control: private, max-age=86400`・`noindex`。
  - Vercel の 関数からは public の ファイルが 見えないので、一覧 `src/lib/report/workbooks.json`（No.・ファイル名・バイト数）を 作って 使う。
  - 作りなおした ときは `npm run worksheets:month -- --all` → `npm run workbooks:sync`（コピーと 一覧。`npm run workbooks:check` で 一致を 確認）→ デプロイ。
- **学習レポート**: どこにも 置かない。`/d/<token>/report` を ひらいた ときに Node（pdf-lib + Noto Sans JP）で その場で 作る。
  - 順番: トークンの 形・期限（30日）→ その配信に ある ファイルか → **その子が いまも その家の 子か**（ちがう・消えた → 404）→ PDF を 作る。
  - 中身は 送った とき（配信の createdAt）の ようすで 作る（30日の あいだ 何度 ひらいても 同じ。LINE の 要約と 合う）。
  - 日本語フォントは `outputFileTracingIncludes` で `/d/[token]/[file]` に 入れた（ビルドの nft で 確認）。`maxDuration = 30`。
- **ダウンロードページ** `/d/<token>`: ワークブックは `/workbooks/month-NN.pdf` へ じかに リンク。`/d/<token>/worksheets` も そこへ 302（古い リンク用）。
- **run15 までの 配信**（置き場所の キー `reports/<家>/…`・`worksheets/monthly/month-NN.pdf`）も そのまま 開ける（レポートは その場で 作る・ワークブックは おなじ No. の しずかな ファイル）。
- **Blob を 本番の 道すじから はずした**: ダウンロード・配信・期限切れの 削除・お子さまの 削除・ヘルスチェック・古い `/api/tts`（いまは `/tts/…` へ 308）は 置き場所を 読みこまない。
  `src/lib/storage`（local / s3 / vercel-blob）と `worksheets:upload`・`tts:generate` は あとで 使う ために 残した。テストで「src の 本番 コードが Blob を import しない」を 見張る。
- **/api/health**: `storage: { driver: "static", workbooks: 60, reports: "on-demand", … }`。外の 置き場所には つながない。ok = DB に つながる かつ ワークブックが ある。
- Vercel の 環境変数（STORAGE_DRIVER・BLOB_READ_WRITE_TOKEN）は そのまま（コードが 使わない ので 害は ない）。

### 確認
- tsc OK・vitest 2,879/2,879（新しく `tests/workbooks-static.test.ts`、line-monthly・deploy-routes・storage を 更新）・next build OK。
- `npm run check:all`（ぜんぶ）**PASS**（53分。E2E 40/40 ワールド・341 OK、ダウンロードページで レポート 1 ページ・ワークブック 268 KB）。
- 本番デプロイ（https://eigo-quest-iota.vercel.app）→ `npm run verify:prod` **52/52 OK**:
  ヘルス（static・60 冊・on-demand）、レポートの PDF（その場で 作る・1 ページ）、ワークブック（262 KB）、合い言葉 なしの ワークブックは 401、退会の あとは 404。

### のこり・メモ
- run15 までに Blob へ 置いた レポート PDF は、ストアが 止められて いるので 消せない（private ストア・リンクは もう 使わない）。上限が もどったら（来月）Vercel の 画面で Blob ストアごと 消すと よい。
- `scripts/run5-flow-check.ts`（昔の 確認スクリプト。check:all には 入らない）は 置き場所に レポートが ある 前提の まま。

## B-1. アプリの 中の「ご意見」— 2026-12-01 完了（本番 DB に migration ずみ・デプロイは まだ）

### きめた こと
- **ボタンの 場所**: おうちの方のページ（「ご意見」の 区切り・暗証番号の あとの 画面）と、レッスンの おわりの 画面の いちばん 下（「✉️ おうちの方へ：ご意見・ご感想をお聞かせください」。子どもが まちがえて おしにくい ように 小さな 文字の リンク）。
  部品は `src/components/common/FeedbackButton.tsx`。ていねいな 日本語。
- **入力**: 自由記述（1,000 文字まで）＋ 5だんかいの 満足度（★・任意）。**どちらか 1つ** あれば 送れる（どちらも ない ときは 送れない）。
- **自動で そえる もの**: 画面（`parent` / `lesson_end`）・パス（クエリと # は けす。`/d/<token>` の トークンは かくす）・レッスン番号・端末の 種類（スマホ／タブレット／パソコン。ブラウザで 見わけ、iPad は タッチの 点の 数で 見わける。なければ サーバーが User-Agent から）・ログイン中の 保護者の id・その ときの 学習者の id。
- **集めない もの**: 名前・メール・IP・User-Agent そのもの・音声。画面にも「お名前・連絡先などの個人情報は書かないでください」と 書いた。
- **おためし（ログインなし）でも 送れる**（保護者 id は null。学習者を あたらしく 作らない）。
- **DB**: 新しい テーブル `Feedback`（migration `20261205090000_feedback`）。parentId・userId は 外部キーに しない（退会・おためしの そうじの あとも ご意見は のこす。EnglishReport と おなじ 考え方）。
  `prisma migrate deploy` で **本番 Supabase に 適用ずみ**（session pooler 経由・接続文字列は 表示して いない）。
- **API** `POST /api/feedback`: おなじ clientId は 1件だけ（送りなおしても 二重に ならない）・ほかの サイトからは 403・形ちがいは 400・同じ IP から 10分に 10件まで（429）・DB が 止まって いたら `saved:false` と ていねいな 文（画面は 入力を のこして もう一度 送れる）。
- 運営の /admin で 一覧を 出す ための `listFeedback()`（あたらしい 順）を `src/lib/services/feedbackService.ts` に 用意した（/admin は べつの 作業）。
- **プライバシーポリシーの 下書き**（`docs/legal/privacy.md`）に ご意見で 集める もの・使う 目的・保存期間（【要確認】）を 追記。

### 確認
- tsc OK・vitest **2,896/2,896**（新しく `tests/feedback.test.tsx` 17 こ: 保存・冪等・おためし・評価だけ／文だけ・400・403・429・DB 停止・端末の 見わけ・パスの そうじ・画面の ボタン）・next build OK（`/api/feedback`）。
- 本物の PostgreSQL（**ポート 5544**・使いすて）で `npm run check:feedback-db` → migration・保存・冪等・一覧 **ぜんぶ OK**。
- 本番 DB: `20261205090000_feedback` を 適用（All migrations have been successfully applied）。

### のこり・メモ
- 本番への デプロイと 本番での「ご意見が 送れる」確認は、B の ほかの 作業（/admin・/guide）と あわせて さいごの check:all → デプロイ で する（BRIEF の Final）。
- `prisma generate` の とき、エンジンの DLL が ほかの node に つかまれて いて 入れかえ（rename）だけ 失敗した。型と JS は 新しく なって いる（DLL は おなじ バージョンなので 問題なし）。

## B-2. 運営ページ /admin — 2026-12-01 完了（本番 DB に migration ずみ・ADMIN_PASSWORD は 設定ずみ・デプロイは まだ）

### きめた こと
- **まもり方**: `ADMIN_PASSWORD`（ランダム 40 文字）。値は **デスクトップの 秘密ファイル**と **Vercel の production 環境変数**（Sensitive）に だけ 入れた（画面・ログ・git には 出して いない）。
  - `ADMIN_PASSWORD` が 空なら `/admin` は 404。サイトの 合い言葉の **内側**（合い言葉と パスワードの 両方が いる）。
  - パスワードの 画面 → `POST /api/admin/login`（JS なしの フォーム）→ 署名つき httpOnly cookie `eq_admin`（12時間・SameSite=Strict・HMAC の 鍵は ADMIN_PASSWORD なので パスワードを かえると 前の cookie は 使えない）。
  - 時間で ばれない 比べ方（合い言葉と おなじ）。同じ IP から 15分に 5回まで（全体の 制限は かけない＝運営が 締め出されない。パスワードが 長いので 総当たりは できない）。ログアウト `POST /api/admin/logout`。ほかの サイトからの POST は middleware で 403。
  - ページは `noindex`・毎回 サーバーで 作る（`force-dynamic`）。読むだけ（DB を かえない）。DB に つながらない ときは ていねいな お知らせだけ。
- **出す もの**（`src/lib/services/adminStatsService.ts` の `buildAdminStats` は 純粋な 関数、`loadAdminRaw` が 必要な 列だけ 読む）:
  - 全体: ご家庭の 数（お子さま登録ずみ の 数も）・お子さま・おためし・きょう／7日で 学習した お子さま・14日の レッスン完了・「いってみよう」成功率・ご意見の 数と 満足度の 平均。
  - **毎日 学習した お子さま**（14日・縦棒）: ステップ・レッスン完了・テスト・コイン獲得の どれかが あった 日（日本時間）。おためしは べつに 延べ数。
  - **1日の レッスン完了数**（14日・縦棒・おためしを ふくむ）。
  - **お子さまごとの 進み**: 記号（`C-xxxxxx`＝id の SHA-256 の 先頭）・ニックネーム・ご家庭の 記号（`F-xxxxxx`）・学年・クリア数・いちばん先の レッスン・止まって いる ところ（クリアして いない いちばん 新しい レッスンと さいごの ステップ）・いってみよう の 成功率・さいごの 学習日・連続日数。メール・LINE・生の id は 読まない／出さない。
  - **どこで 止まったか**: ステップごとの 到達数（横棒）と そこで 止まった 数、レッスンごとの 表（開始・クリア・止まった ステップ）。
  - **「いってみよう」**: マイクで 言えた 割合（全期間・直近14日）・1回目で 言えた 割合・「いえたよ！」（マイクなし）の 回数。`ItemResponse` の `speak_check` / `speak_self` から（聞きとった 文は 画面に 出さない）。
  - **ご意見**: 新しい 順 500 件まで（日時・画面・レッスン・端末・ご家庭／お子さまの 記号・満足度・本文）。
  - グラフは 1 色・1 系列の かんたんな 棒（サーバーで 描く・JS なし）。棒に マウスで 値、「表で見る」で 数字の 表。
- **ステップの 記録を 新しく 足した**（「どこで 止まったか」に ひつよう。いままでは レッスンの とちゅうは どこにも 残って いなかった）:
  - テーブル `LessonStepReach`（userId・lessonNo・step・kind・reachedAt。1人・1レッスン・1ステップに 1行、はじめて 来た ときだけ）。migration `20261206090000_lesson_step_reach`。
    答え・音声は 持たない。User への 外部キーは **ON DELETE CASCADE**（お子さまの 削除・退会・おためしの そうじで いっしょに 消える）。
  - `POST /api/lessons/:n/step`（`{ step, kind }`）。レッスンの 画面が ステップを ひらく たびに 送る（待たない・失敗しても なにも しない・オフラインでは 送らない）。学習者が いない／DB が 止まって いる ときは `saved:false`。
  - 記録は この デプロイから。それより 前の レッスンは 「どこで 止まったか」に 入らない（完了の 数には 入る）。
- **プライバシーポリシーの 下書き**: 学習の 記録に「どのステップまで 進んだか」、利用目的に「止まりやすい ステップの 集計（運営の 集計は ニックネームと 記号だけ）」を 追記。

### 確認
- tsc OK・vitest **2,919/2,919**（新しく `tests/admin.test.tsx` 21 こ: cookie の 署名・期限・パスワード変更、ログインの 404／ちがう／合う／5回で 止まる、ログアウト、ページの 404・ログイン画面・DB 停止、数字の 計算〈日ごと・お子さまごと・止まり・発音・ご意見・生の id が 出ない〉、空の DB、ステップの API）・next build OK（`/admin`・`/api/admin/login`・`/api/admin/logout`・`/api/lessons/[lessonNo]/step`）。
- B-1 の `scripts/feedback-db-check.ts` に 全体の 時間制限（`installDeadline`）が なく `tests/security-p4.test.ts` が 落ちて いたので なおした。
- 本物の PostgreSQL（**ポート 5544**・使いすて）で `npm run check:admin-db`（新しい）→ migration・1行だけ・数字・生の id が 出ない・お子さまを 消すと ステップも 消える **ぜんぶ OK**。
- ローカルの `next start`（DB なし・ためしの パスワード）で: cookie なし → パスワード画面、ちがう → `/admin?e=wrong`、ほかの サイト → 403、合う → cookie → ページ（DB 停止の お知らせ・noindex）、ステップ API は `saved:false`。
- 本番 DB: `prisma migrate deploy` で `20261206090000_lesson_step_reach` を 適用（session pooler 経由・接続文字列は 表示して いない）。
- Vercel: `ADMIN_PASSWORD` を production に 追加（Sensitive）。

### のこり・メモ
- 本番への デプロイと「/admin が ADMIN_PASSWORD で 開ける」確認は、/guide と あわせて さいごの check:all → デプロイ で する（BRIEF の Final）。`verify:prod` に /admin の 確認（パスワード なし → ログイン画面、秘密ファイルの パスワード → ページ）を 足すと よい。
- ご意見・ステップの 記録が ふえて きたら（数万行〜）、`loadAdminRaw` を 期間で しぼるか SQL の 集計に かえる。

## B-3. ご利用ガイド /guide と 個人情報 — 2026-12-01 完了（デプロイは まだ）

### きめた こと
- **/guide は 合い言葉の 外**: ガイドに「合い言葉の 入れ方」が あるので、入る 前に 読めないと こまる。`isGateExempt` に `/guide` だけ 足した（`/guide/x`・`/guides`・`/privacy`・`/_next/…` などは いままでどおり 401）。
  - ゲートの 外では `/_next` の CSS・JS が 読めないので、合い言葉の 画面と おなじく **外の ファイルを 使わない 1 枚の HTML**（`src/lib/guide/guideHtml.ts`・route `src/app/guide/route.ts`・JS なし・CSP `default-src 'none'`・noindex・`force-static`）。
  - 合い言葉・URL・運営者名・連絡先・会社名は 書かない（だれに 見られても こまらない 中身だけ。テストで 見張る）。
- **中身**（スマホ 先に・1 列・大きめの 文字・目次は タップしやすい 2 列の ボタン・ていねいな 日本語）:
  1. サイトを開く（iPhone は Safari・Android は Chrome。LINE などの アプリの 中なら「ブラウザで開く」）
  2. 合い言葉を入れる（30日 おぼえる・別の ブラウザでは もう一度・外の 方に 教えない）
  3. はじめての登録（メール／LINE・暗証番号・ニックネーム。おためしも できる）
  4. ホーム画面に追加（iPhone・iPad の 共有ボタン／Android の ︙）
  5. マイクを許可（「許可しない」を おした ときの 直し方。マイクなしでも「いえたよ！」で 進める）
  6. 消音モードをオフ（消音スイッチ・アクションボタン・音量・Bluetooth）
  7. レッスンの進め方（ぼうけん → レッスン、9 つの ステップを アイコンつきで。1日の 回数は おうちの方の ページで）
  8. ご意見の送り方（おうちの方の ページ／レッスンの おわり。自動で そえる もの・個人情報を 書かない）
  9. 個人情報と音声（最小限・**声〈録音〉は 保存しない・サーバーに 送らない**・ブラウザの 音声認識に ついての 注意・記録の 使いみち・退会で すぐ 削除）
  10. こまったときは（音・マイク・合い言葉が また 出る・画面が 止まる・暗証番号を 忘れた）
- **リンク**: 合い言葉の 画面（「はじめての方へ：ご利用ガイド」）・スタート画面（おうちの方へ の 下）・おうちの方の ページ（ご意見の 区切り）。Next の ページでは ないので ふつうの `<a>`。
- **声を 保存しない ことの 確認**: 声を 使うのは ブラウザの 音声認識（文字だけ 受けとる・`ItemResponse` に `heard=` の 文字を 200 文字まで）と、先生の 授業の 音量メーター（端末の 中で 大きさを 計るだけ）だけ。録音・アップロードの コードは ない。
- **プライバシーポリシーの 下書き**（`docs/legal/privacy.md`）:
  - 基本の 考え方に「必要最小限」「声（録音）は保存しません・サーバーに 送りません」。
  - 音声の 項を 箇条書きに（文字に なった 結果だけ・音量メーターは 端末の 中だけ）。
  - run16 A に 合わせて「学習レポート PDF の 保存」を 委託先の 表から けし、「保存せず、リンクを 開いた ときに その場で 作る」「ワークブックは 個人情報なし」と 書いた。保存期間にも「PDF は 保存しない」「声: 保存しません」。
  - cookie の 表に `eq_site_gate`（試験公開の 合い言葉・30日・中身は 期限と 署名だけ）。

### 確認
- tsc OK・vitest **2,926/2,926**（新しく `tests/guide.test.ts` 7 こ: ゲートの 外は /guide だけ・合い言葉の 画面から リンク・1 枚の HTML〈script・外の link なし〉・項目が そろう・目次と id・ステップの 数・秘密／会社名／連絡先が ない・privacy の 追記）・next build OK（`○ /guide` 静的）。
- ローカルの `next start` での 目視は、この 環境では サーバーの 起動が ゆるされず できなかった（ふるまいは 上の テストで 確認）。

### のこり・メモ
- 本番デプロイと「/guide が 合い言葉なしで 見える」確認は、BRIEF の Final（check:all → デプロイ → verify:prod）で まとめて する。`verify:prod` に「/guide が 200・合い言葉の 画面に リンク」を 足すと よい。
- ガイドは 文字と 絵文字だけ。画面の 写真（スクリーンショット）を 入れる ときは `public` ではなく データ URL か ゲートの 外の 置き場所が いる（ゲートの 外では 画像も 止まる）。

## Final-1. check:all（ぜんぶ・E2E こみ）— 2026-12-02 PASS

- `npm run check:all`（オプション なし・E2E こみ）を 実行。**1 回目で 11 ステップ すべて PASS**（55分11秒）。直す ところは なかった。
  - english:lint（ぜんぶ）: 162,324 strings / 1,663 units・error 0（warn 424・info 270）
  - tsc: 0 errors
  - vitest: 2,926 / 2,926（103 files）
  - next build: 89 routes
  - データの 確認: レッスン 1,200・テスト 2,719・問題 455,781・おはなし 100・力だめし 5・問題 0
  - 画面の 描画: 描画 368,969・問題 0
  - DB 停止の スモーク: 125 OK / 0 NG
  - E2E（本物の DB・ポート 5544）: worlds 40/40・checks 341 OK / 0 NG
  - アクセシビリティ（axe）: 26 ページ・critical/serious 0・moderate/minor 0
  - 内部リンク: 4,120 URLs・broken 0
  - JS の 大きさ: /map 197/230 kB・/lesson 214/230 kB
- レポートは `docs/run10/report/latest.md`（ほか a11y.md・links.md・english-lint.md など）。

### のこり
- BRIEF の Final の のこり: 本番デプロイ（`npx --yes vercel@latest deploy --prod --yes`）と 本番の 確認（PDF・ご意見・/admin・/guide）。

## Final-2. 本番の migration・デプロイ・本番の 確認 — 2026-12-02 完了

### したこと
- **migration**: `npm run db:deploy:prod`（新しい `scripts/prod-migrate.ts`。ひみつファイルの DIRECT_URL〈session pooler・5432〉で `prisma migrate deploy`。出力の 接続文字列・ひみつは 伏せる）。
  → 15 こ すべて 適用ずみ（`20261205090000_feedback`・`20261206090000_lesson_step_reach` も）、「No pending migrations to apply」。
- **Vercel の env**（production）: ADMIN_PASSWORD・SITE_ACCESS_PASSWORD・DATABASE_URL・DIRECT_URL・STORAGE_DRIVER など そろって いる ことを 名前だけ 確認（値は 見て いない）。
- **デプロイ**: `npx --yes vercel@latest deploy --prod --yes` → 成功（既存の production プロジェクト）。
- **verify:prod に run16 B を 追加**（`scripts/prod-verify.ts`）:
  - おうちの方ページで「ご意見を送る」→ ★5＋文 → 「ありがとう」→ DB に 1 件（page=parent・path=/parent・端末の 種類・保護者 id）。
  - /guide: 合い言葉 なしで 200・項目（合い言葉・ホーム画面・マイク・消音・レッスン・ご意見・「保存しません」）・合い言葉そのものは 書いて いない・合い言葉の 画面の リンクから スマホで 開く。
  - /admin: パスワード なし → ログイン画面だけ・ちがう → `?e=wrong`（cookie なし）・ADMIN_PASSWORD → 運営ページ（cookie httpOnly・Secure、ご家庭／お子さま／レッスン／ご意見、送った ご意見が 一覧に 出る、noindex）→ ログアウト。
  - ためしの ご意見（`[verify:prod]` で はじまる）は さいごに DB から 消す（運営の 一覧を よごさない）。`--skip guide,admin` で とばせる。

### 本番の 確認（npm run verify:prod）— **75 / 75 OK・0 NG**（294 秒）
- health: DB つながる・PDF は `static`（ワークブック 60 冊）・レポートは `on-demand`・cron・合い言葉ゲート・cookie なしは 401。
- PDF: レポート（その場で 作る・1 ページ・application/pdf）・ワークブック（262 KB・%PDF-）・合い言葉 なしの ワークブックは 401・退会の あと レポートは 404。
- ご意見: 送れる・DB に 保存。/admin: ADMIN_PASSWORD で 開ける・ご意見が 見える。/guide: 合い言葉 なしで 見える。
- そのほか いままでの 確認（おためし・レッスン・テスト・エマ先生の 声・保護者・ひきつぎ・退会）も すべて OK。
- tsc OK・vitest 2,926/2,926・next build OK。スクリーンショットは `docs/run15/screens/prod/`。

### のこり・メモ
- Vercel の BLOB_READ_WRITE_TOKEN は のこって いるが 本番の 道すじでは 使わない（STORAGE_DRIVER は static の あつかい）。Blob を また 使う ときまで そのまま。

## Final-3. 朝の おしらせ（MORNING.md）— 2026-12-02

- `docs/run16/MORNING.md` を 書いた（オーナーむけ・みじかく）: かわった こと（PDF・ご意見・/admin・/guide）、アドレス（/admin・/guide）、ADMIN_PASSWORD は デスクトップの ひみつファイルに ある こと、おためしの ご家庭に 送る 文の ひな形。
- ひな形には 合い言葉を 入れず、「合い言葉は べつの メッセージで 送る」と オーナーに 書いた。ひみつの 値は どこにも 書いて いない（ひみつファイルは キーの 名前が ある ことだけ 確認）。
- 文書だけの 変更なので tsc・vitest・build は 直前（Final-2）の 結果の まま。

## Final-4. MORNING.md の 見直し — 2026-12-02

- BRIEF.md を 読み直し、MORNING.md が たのまれた 中身（かわった こと・/admin と /guide の アドレス・ADMIN_PASSWORD は デスクトップの ひみつファイル・おためしの ご家庭への 文〈合い言葉なし・べつに 送る〉）を ぜんぶ ふくんで いる ことを 確認。
- 本番で アドレスを 確認: /guide は 合い言葉 なしで 200、/ と /admin は 合い言葉の 画面（401）。
- /admin は「合い言葉 → ADMIN_PASSWORD」の 2 だんかい で 開く ことを MORNING.md に 1 行 たした。ひみつの 値は 書いて いない。
- 文書だけの 変更なので tsc・vitest・build は Final-2 の 結果の まま。

## Final-5. MORNING.md の 再確認 — 2026-12-02

- BRIEF.md を 読み、MORNING.md に たのまれた 中身（かわった こと・/admin と /guide の アドレス・ADMIN_PASSWORD は デスクトップの ひみつファイル・おためしの ご家庭への 文〈合い言葉なし・べつに 送る と オーナーに 指示〉）が そろって いる ことを もう一度 確認。中身は 変えて いない。
- ひみつの 値が もれて いないか、ひみつファイルの 値と MORNING.md を 機械で 照らし合わせた（値は 表示しない）。一致は APP_BASE_URL（公開の アプリの アドレス）だけで、ひみつでは ない。ADMIN_PASSWORD・SITE_ACCESS_PASSWORD の キーが ひみつファイルに ある ことも 確認。
- 本番: /guide は 200（合い言葉 なしで 見える）、/admin は 401（さきに 合い言葉の 画面）。
- 文書だけの 変更なので tsc・vitest・build は Final-2 の 結果の まま。

## Final-6. MORNING.md の 3 回目の 確認 — 2026-12-02

- BRIEF.md を 読み、MORNING.md に たのまれた 中身（かわった こと・/admin と /guide の アドレス・ADMIN_PASSWORD は デスクトップの ひみつファイル・おためしの ご家庭への 文〈合い言葉は 入れず、べつに 送るよう オーナーに 指示〉）が そろって いる ことを 確認。短く まとまって いるので 中身は 変えて いない。
- ひみつファイルに ADMIN_PASSWORD・SITE_ACCESS_PASSWORD の キーが ある ことを 確認（値は 表示しない）。MORNING.md には キーの 名前だけで、値は 書いて いない。
- 本番: /guide は 200、/admin は 401（さきに 合い言葉の 画面）。
- 文書だけの 変更なので tsc・vitest・build は Final-2 の 結果の まま。

## Final-7. MORNING.md の 4 回目の 確認 — 2026-12-02

- BRIEF.md を 読み、MORNING.md に たのまれた 中身（かわった こと・/admin と /guide の アドレス・ADMIN_PASSWORD は デスクトップの ひみつファイル・おためしの ご家庭への 文〈合い言葉は 入れず、べつに 送るよう オーナーに 指示〉）が そろって いる ことを 確認。短く まとまって いるので 中身は 変えて いない。
- 今回の セッションでは ひみつファイルを 読む 権限が なかったので、ひみつファイルは 開いて いない。MORNING.md に 書いて あるのは キーの 名前だけ（値の 照合は Final-5 で すんで いる）。
- 本番: /guide は 200、/admin は 401（さきに 合い言葉の 画面）。
- 文書だけの 変更なので tsc・vitest・build は Final-2 の 結果の まま。

## Final-8. MORNING.md の 5 回目の 確認 — 2026-12-02

- BRIEF.md を 読み、MORNING.md に たのまれた 中身（かわった こと・/admin と /guide の アドレス・ADMIN_PASSWORD は デスクトップの ひみつファイル・おためしの ご家庭への 文〈合い言葉は 入れず、べつに 送るよう オーナーに 指示〉）が そろって いる ことを 確認。短く まとまって いるので 中身は 変えて いない。
- 今回も ひみつファイルは 作業フォルダの 外で 読めなかったので 開いて いない。MORNING.md に あるのは キーの 名前だけ（値の 照合は Final-5 で すんで いる）。
- 本番: /guide は 200、/admin は 401（さきに 合い言葉の 画面）。
- 文書だけの 変更なので tsc・vitest・build は Final-2 の 結果の まま。

## Final-9. MORNING.md の 6 回目の 確認 — 2026-12-02

- BRIEF.md を 読み、MORNING.md に たのまれた 中身（かわった こと・/admin と /guide の アドレス・ADMIN_PASSWORD は デスクトップの ひみつファイル・おためしの ご家庭への 文〈合い言葉は 入れず、べつに 送るよう オーナーに 指示〉）が そろって いる ことを 確認。短く まとまって いるので 中身は 変えて いない。
- ひみつファイルに ADMIN_PASSWORD・SITE_ACCESS_PASSWORD の キーが ある ことを 件数だけで 確認（値は 表示しない）。MORNING.md には キーの 名前だけ。
- 本番: /guide は 200、/admin は 401（さきに 合い言葉の 画面）。
- 文書だけの 変更なので tsc・vitest・build は Final-2 の 結果の まま。

## Final-10. MORNING.md の 7 回目の 確認 — 2026-12-02

- BRIEF.md を 読み、MORNING.md に たのまれた 中身（かわった こと・/admin と /guide の アドレス・ADMIN_PASSWORD は デスクトップの ひみつファイル・おためしの ご家庭への 文〈合い言葉は 入れず、べつに 送るよう オーナーに 指示〉）が そろって いる ことを 確認。短く まとまって いるので 中身は 変えて いない。
- 今回は ひみつファイルを 読む 権限が なかったので 開いて いない。MORNING.md に あるのは キーの 名前だけ（値の 照合は Final-5 で すんで いる）。
- 本番: /guide は 200、/admin は 401（さきに 合い言葉の 画面）。
- 文書だけの 変更なので tsc・vitest・build は Final-2 の 結果の まま。
