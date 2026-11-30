# Run 13 progress

## Phase 1 - Supabase の データベース（2026-11-30）

- オーナーの Supabase 組織（1つだけ）に プロジェクト「eigo-quest」を 新しく 作った（前から あった プロジェクトは 0 件）。
  - project ref: `yvyvjwtpaqotuvmzzrzr`
  - region: `ap-northeast-1`（Northeast Asia / Tokyo）・Free プラン・作成直後から ACTIVE_HEALTHY
  - プールの ホスト: `aws-0-ap-northeast-1.pooler.supabase.com`（`supabase link` が 書いた pooler-url で 確認）
- DB パスワードは ランダムに 作り、接続文字列と いっしょに オーナーの デスクトップの ひみつファイルだけに 保存した（リポジトリ・ドキュメントには 書いて いない）。
  - `DATABASE_URL` = トランザクションプール（ポート 6543）＋ `?pgbouncer=true&sslmode=require`
  - `DIRECT_URL` = セッションプール（ポート 5432）＋ `?sslmode=require`（直接の db.<ref>.supabase.co は IPv6 だけなので セッションプールを 使う）
  - ひみつファイルの キー: SUPABASE_DB_PASSWORD・SUPABASE_PROJECT_REF・SUPABASE_REGION・DATABASE_URL・DIRECT_URL
- この PC から 環境変数で 一時的に 接続先を 渡して 実行した（.env は 変えて いない。ローカルの 5432 の DB には さわって いない。localhost を 指して いたら 止まる よう 確認を 入れた）。
  - `prisma migrate deploy`: 13 本 すべて 適用 → `Database schema is up to date!`
  - `npm run db:seed`: 1,200 レッスン・18,043 学習項目・1,520 テスト・100 モンスター・5 ショップ・デモユーザー（ハル）
  - アプリが 使う 6543 の URL でも 読めることを 確認した（件数が 同じ）。
- 決定・気づき:
  - seed は 1 行ずつ upsert するので 遠い DB だと 約 25 分 かかる。トランザクションプール（6543）経由だと とちゅうで 接続が 切られた ので、seed（1回だけの 管理作業）は セッションプール（5432 = DIRECT_URL）で 流した。
  - 切れた 接続が「idle in transaction」の まま 行ロックを 持ちつづけ、次の seed が statement timeout（2分）に なった。自分の seed の 古い セッション 2 つを pg_terminate_backend で 終わらせて から やり直したら 通った。
  - seed は デモユーザー「ハル」（demo-user）も 入れる（ふだんの seed の 動き どおり。保護者の デモアカウントは 入れて いない）。
  - `.gitignore` が `.env` しか 無視して いなかったので、`.env*.local`・`.vercel`・`supabase/.temp/`（Supabase CLI の キャッシュ）を 追加した。tsc・vitest 2,750・next build OK。

## Phase 2 - PDF の 置き場所（2026-11-30）

- まず Supabase Storage を ためした。
  - サービスロールの キー（`supabase projects api-keys` で 一時的に とり、使ったあと 消した）で Storage の REST API から 非公開の バケット `eigo-quest-files` を 作った（PDF だけ）。
  - S3 の アクセスキーは Management API（`/v1/projects/{ref}/storage/buckets` は GET だけ・キー作成の エンドポイントは ない）でも CLI でも 作れなかった → P2 の 指示どおり Vercel Blob に した。手で 切りかえる 方法は OWNER-TODO.md。
- Vercel の プロジェクト `eigo-quest` を `vercel link` で 作った（P4 の 1 を 先に。GitHub の 接続は アカウントの 設定が ない ため できなかった → OWNER-TODO.md。CLI デプロイには 関係 ない）。
  - `vercel link` が `.gitignore` に `.env*` を 足した（`.env.example` まで 無視される）ので もとに もどした（`.env*.local`・`.vercel` は もう 無視して いる）。
- Vercel Blob の ストア `eigo-quest-files` を **private**・リージョン hnd1（東京）で 作り、Production に つないだ（`BLOB_READ_WRITE_TOKEN` は Vercel が 入れた）。Production に `STORAGE_DRIVER=vercel-blob` も 入れた。
- コード: `STORAGE_DRIVER=vercel-blob` の ドライバー（`src/lib/storage/vercelBlob.ts`・`@vercel/blob` 2.9）。
  - いつも `access: "private"`・ランダムな 名前なし・上書き可。`BLOB_PREFIX` で フォルダを 前に つけられる。エラーには トークンを 出さない（種類だけ）。
  - `@vercel/blob` の エラーは name が "Error" の ままなので クラス名で「無い」を 見分ける（さいしょ head が 失敗して 気づいた）。
  - 決定: vercel-blob は 自動では えらばない（`STORAGE_DRIVER=vercel-blob` が いる）。`.env.production.local` に トークンが あっても、手元の build・E2E が 本番の 置き場所を さわらない ように。
  - `npm run worksheets:upload` に `--driver` と `--env-file` を 追加（この PC では 環境変数を コマンドの 前に 書けない ため）。
  - ヘルスチェックの driver の 型・`.env.example`・`docs/run5/DEPLOY.md`（D. Vercel Blob）を 更新。テスト `tests/storage-vercel-blob.test.ts`（6 件）。
- `.env.production.local`（gitignore 済み）は `BLOB_READ_WRITE_TOKEN` の 行だけに した（`vercel env pull` が 入れる `VERCEL=1` などが 手元の next build に まざらない ように）。トークンは ひみつファイルにも 保存。
- ワークブック: `pip install -r worksheets/requirements.txt` → `npm run worksheets:month -- --all` で 60 冊（month-01〜60・1 冊 約 0.4 MB・63 ページ）を 作りなおし、
  `npm run worksheets:upload -- --driver vercel-blob --env-file .env.production.local` で 60 冊 アップロード。
  - 確認: もう一度 実行すると 60 冊 とばす・month-07 を ドライバーで 読むと 手元の ファイルと 同じ バイト・無い キーは null・Blob の URL を トークンなしで 開くと 403（非公開）。
- tsc・vitest 2,756（1 回目は ワークブック作成と 同時に 走らせて 1 件 落ちたが、もう一度で 全部 通った）・next build OK。
  - P2 の 文の `npm run worksheets` は レッスンごとの ワークシート（アップロードしない もの）なので、アップロードする 1か月ワークブックを 作る `npm run worksheets:month -- --all` を 使った。

## Phase 3 - 合い言葉ゲート（2026-11-30）

- `SITE_ACCESS_PASSWORD` が 入って いる ときだけ、すべての 画面・API・JS などの ファイルを 合い言葉で 守る ように した。空なら いままで どおり（middleware は 何も しない）。
  - 画面: 合い言葉の ページ（401・「試験公開中です。合い言葉を入力してください」・JS なしで 動く フォーム・no-store・noindex）。もどり先（いまの パス）を フォームに 入れる。
  - API: 401 の JSON（`code: "SITE_LOCKED"`）。
  - 止めない もの: `/api/health`・`/api/line/webhook`・`/api/cron/*`（それぞれ じぶんの 認証が ある）と 合い言葉を 受けとる `/api/site-gate`。にた 名前（`/api/healthz` など）は 止める。
- `POST /api/site-gate`（フォームでも JSON でも よい）: 合えば 署名つきの httpOnly cookie `eq_site_gate`（30日・SameSite=Lax・本番は Secure）を つけて もどり先へ 303。ちがえば 401 の 合い言葉ページ。
  - cookie は `v1.<期限>.<HMAC-SHA256>`（鍵 = 合い言葉）。合い言葉を かえると 前の cookie は 使えない。期限切れ・書きかえ・30日より 先の 期限は 通さない。
  - 比べ方: 両方を SHA-256 に して から 全部の バイトを 比べる（時間で ばれない）。前後の 空白は 取る。
  - レート制限: 同じ IP から 15分に 10回（`SharedRateLimiter`・DB で 数える。DB が ないときは メモリ）。こえたら 429（合っていても）。
  - もどり先は 同じ サイトの パスだけ（`//evil.example` などは `/`）。CSRF の Origin 確認も そのまま かかる（ちがう サイトからの POST は 403）。
  - 合い言葉は ログ・答え・HTML に 出さない。
- 決定: middleware は Edge で 動くので、署名の 確認は Web Crypto だけで 書いた（`src/lib/siteGate.ts`）。DB で 数える レート制限は Node の `/api/site-gate` の ほうで する。middleware の matcher を `/api/:path*` から `/:path*` に した（JS の ファイルにも レッスンの データが 入るので それも 守る）。
- `/api/health` に `gate: { enabled }` を 追加（合い言葉そのものは 出さない）。`.env.example`・`docs/run5/DEPLOY.md` の 環境変数の 表を 更新。
- テスト `tests/site-gate.test.ts`（19 件）。tsc・vitest 2,775・next build OK。
- 手元の 本番ビルド（`next start`・DB は つながらない ダミー・ダミーの 合い言葉）でも 確認: cookie なしで 画面 401・API 401・JS 401、health と cron は 通る、ちがう 合い言葉 401、ちがう サイトからの POST 403、正しい 合い言葉で 303＋cookie（Path・Expires・Secure・HttpOnly・SameSite）、その cookie で 画面・API 200。
  - この PC では 環境変数を コマンドの 前に 書けないので、`.env.production.local` に 一時的に ダミーの 行を 足して、おわったら もとの ファイルに もどした（ローカルの 5432 の DB には つないで いない）。
- Vercel に 本物の 合い言葉を 入れるのは P4。

## Phase 4 - Vercel の プロジェクトと デプロイ（2026-11-30）

- **本番の URL: https://eigo-quest-iota.vercel.app** （ひみつファイルにも `APP_BASE_URL` として 保存）
  - `eigo-quest.vercel.app` は ほかの 人が 使って いたので、Vercel が `eigo-quest-iota.vercel.app`（と `eigo-quest-1066.vercel.app`）を わりあてた。さいしょの デプロイで 名前を 見てから `APP_BASE_URL` を 入れて もう一度 デプロイした。
- プロジェクト `eigo-quest` は P2 で link 済み（そのまま 使った）。リージョン hnd1（vercel.json）。
- Production の 環境変数（**Production だけ**。Preview・Development には 何も 入れて いない → プレビューは 本番の DB を 持たない。ビルドの migrate も 本番だけ）:
  `DATABASE_URL`・`DIRECT_URL`・`APP_TIMEZONE=Asia/Tokyo`・`APP_BASE_URL`・`CRON_SECRET`・`SITE_ACCESS_PASSWORD`・`STORAGE_DRIVER=vercel-blob`・`BLOB_READ_WRITE_TOKEN`（P2 で Vercel が 入れた もの）。
  - メール・LINE・`SEED_DEMO_PARENT` は 入れて いない。
  - `CRON_SECRET`（64 けたの 16進）と 合い言葉（4 文字 × 4 つ・まぎらわしい 字なし）は ランダムに 作り、ひみつファイルだけに 保存（キー: CRON_SECRET・SITE_ACCESS_PASSWORD・APP_BASE_URL）。値は 標準入力で `vercel env add ... production --force` に わたし、出力は 伏せた（やり直しても 同じ 値を 使う）。
- 1 回目の デプロイは Vercel に「Vulnerable version of Next.js detected」で 止められた（next 15.3.2）。
  - 15.3 系の 最新（15.3.9）でも npm audit に middleware を すりぬける 不具合などが のこる ため、15 系の 修正版 **next 15.5.29**（npm の backport タグ）に した。react・react-dom も 19.1.10 に。npm audit で next の 指摘は 0。
  - のこりの audit の 指摘（nodemailer・zod・sharp・postcss・effect・deepmerge-ts）は 今回 さわって いない（メールは 本番で 使わない・zod などは 大きい 版上げに なる）。
- `.vercelignore` を 追加: CLI の デプロイで 手元の `.env`（ローカル DB）・`.env.local`・`.env.production.local` や 作業フォルダを 送らない。
- tsc・vitest 2,775・next build OK → コミット。デプロイ 2 回目で Ready（ビルドで prisma migrate deploy は「変更なし」）、`APP_BASE_URL` を 入れて 3 回目も Ready。
- 本番で 確認したこと:
  - `/api/health`: db つながる・storage vercel-blob つながる・cron 設定あり・gate 有効・mail は outbox（送れない＝予定どおり）。
  - cookie なしで 画面 401・API 401、ちがう 合い言葉 401、正しい 合い言葉で 303 と cookie（Path・Expires・Secure・HttpOnly・SameSite）、その cookie で 画面・API 200。
  - cron を トークンなしで 呼ぶと 401。

## Phase 5 - 本番の 確認（2026-11-30〜12-01）

- `/api/health`（本番）: DB つながる・storage vercel-blob（persistent）・cron 設定あり・合い言葉ゲート 有効・メール／LINE は 未設定（予定どおり）。
- **見つけた 不具合（直した）: 合い言葉の フォームが ブラウザでは 403 BAD_ORIGIN に なって 入れなかった。**
  - 合い言葉の ページが `Referrer-Policy: no-referrer` だったので、ブラウザ（Chrome）は フォームの POST に `Origin: null` を つける → middleware の CSRF の 確認が 止めて いた。P3・P4 の 確認は curl（Origin を 自分で つける）だったので 気づかなかった。
  - 決定: 合い言葉の ページを `Referrer-Policy: same-origin` に した（同じ サイトへは 本物の Origin、ほかの サイトへは Referer を 送らない）。CSRF の 確認（`Origin: null` は NG）は かえて いない。テストを 1 件 追加（`tests/site-gate.test.ts`）。
  - tsc・vitest 2,776・next build OK → コミット → `vercel deploy --prod` → 本番の ヘッダーが same-origin に なった ことを 確認。
- 本番を 外から たしかめる `npm run verify:prod`（`scripts/prod-verify.ts`）を 追加。
  - 本番の ビルドには 正解の しかけ（data-e2e-*）が ないので、レッスンは カリキュラムの データ（buildLessonFlow は いつも おなじ 問題・じゅんばん）から、テストは `/api/tests/:id/start` の seed から おなじ 問題を 作りなおして 答える（`scripts/lib/prodRobot.ts`。`playLesson` に「答えを 知っている 係」を わたせる ように した）。
  - ひみつファイルは デスクトップから よむ（値は 画面・ログに 出さない。ダウンロードの トークンも 伏せる）。DB は 読むだけ（保護者 ID と 退会の 確認）。`--gate-api` で 画面の フォームを とばして API で cookie を もらえる（ゲートが こわれた ときに のこりを しらべる 用）。
- 結果（修正の デプロイ後）: **40 OK / 0 NG（約 160 秒）**
  - 合い言葉: ちがう 合い言葉では 入れない・正しい 合い言葉で cookie（httpOnly・Secure）。
  - おためし: スタート画面 → マップ → レッスン1（先生の 授業 19/19 パート → カード → TPR → フォニックス → 書きとり → 発音 → クイズ 8 問 → スピードリスニング 12 問 ぜんぶ ⭕ → かいわ 6 ターン → クリア 🪙+15）。
  - テスト: レッスン2〜5 は クリアの API（レッスンの さいごに 画面が よぶ もの）で すすめ、まとめテスト mini-1-5 を 画面で（1 問 わざと まちがえて 93% ごうかく・Lesson 6 が ひらく・かいせつ 表示）。
  - まとめ動画を さいごまで（🪙+5）・としょかんの おはなし s1-01 ＋ クイズ 3/3（🪙+5）。
  - 保護者: テストの アカウント（example.com）を 登録 → お子さま 追加 → おためしの きろくを ひきつぎ → お子さまで レッスン1 クリア → おうちの方ページ（暗証番号）。
  - 毎月の PDF: 手元から 本番の DB・Blob を つかって `line:monthly --dry-run --parent` → 本番の ダウンロードページ（お子さまの 名前）→ レポート PDF・ワークブック PDF（Vercel Blob）を ダウンロード。
  - 退会: 保護者・お子さま・セッションが DB から 消える・ログイン 401・ダウンロードページは「リンクが使えません」・PDF は 404。テストの データは のこって いない。
  - どの 画面でも JS の エラー・5xx なし。
- スクリーンショット: `docs/run13/screens/`（合い言葉・スタート・マップ・先生の 授業・クリア・テスト結果・まとめ動画・としょかん・おうちの方・毎月の ダウンロード）。
- メモ: 退会した あとの ダウンロードページは 200 の「リンクが使えません」（期限切れと おなじ 表示）。名前も ファイルも 出ないので そのまま に した。

## おわりに - オーナーへの 朝の メモ（2026-12-01）

- `docs/run13/MORNING.md` を 書いた（ひみつの 値は 書いて いない）。内容: 本番の アドレス・合い言葉は デスクトップの ひみつファイルの `SITE_ACCESS_PASSWORD` の 行・スマホでの 開き方（30日 cookie・まちがいの 回数制限・ホーム画面に追加・マイクの 許可）・動いて いる こと（verify:prod 40 OK）・まだ 設定して いない もの（メール・LINE・独自ドメイン・GitHub 接続）・オーナーが する こと（OWNER-TODO.md への 案内と 一般公開までの 流れ）・こまった ときの health。
- ひみつファイルは キーの 名前だけ 確かめた（値は 読んで いない・出して いない）。LINE が 未設定の ときの 画面の 文（「準備中」）は コードで 確かめて から 書いた。
- コードの 変更は なし（ドキュメントだけ）。

## 朝の メモの 見なおし（2026-12-01・再実行）

- `docs/run13/MORNING.md` は 前の 実行で もう できて いた（07da30f）。BRIEF の「やりなおしても 安全に」に したがい、作りなおさず 中身が いまも 正しいかを 確かめた。
  - 本番 https://eigo-quest-iota.vercel.app: 合い言葉 なしで 401（ゲート 有効）。`/api/health`: DB つながる・storage vercel-blob（persistent）・cron 設定あり・gate 有効・メール（outbox）／LINE は 未設定（予定どおり）。
  - ひみつファイルに `SITE_ACCESS_PASSWORD` の 行が ある ことを 確かめた（値は 読んで いない・出して いない）。
  - コードと 照らし合わせ: cookie 30日（`GATE_TTL_MS`）・まちがいは 15分に 10回まで（`siteGateLimiter`）・画面の 文「試験公開中です。合い言葉を入力してください。」— メモの とおり。
- 決定: MORNING.md は かえない（なおす ところが なかった）。コードの 変更も なし。

## 朝の メモの 見なおし（2026-12-01・3回目）

- もう一度 たのまれたので、BRIEF を 読みなおし、`docs/run13/MORNING.md` が いまも 正しいかを 確かめた。
  - 本番: 合い言葉 なしで 401（ゲート 有効）。`/api/health`: ok・DB つながる・storage vercel-blob（persistent）・cron 設定あり・gate 有効・メール（outbox・送れない）／LINE（すべて false）は 未設定で 予定どおり。
  - ひみつファイルに `SITE_ACCESS_PASSWORD` の 行が 1つ ある ことを 数で 確かめた（値は 読んで いない・出して いない）。`docs/run13/OWNER-TODO.md` も ある。
- 決定: MORNING.md は かえない（なおす ところ なし）。コードの 変更も なし（tsc・vitest・build は 対象外）。

## 朝の メモの 見なおし（2026-12-01・4回目）

- また たのまれたので、BRIEF を 読みなおし、`docs/run13/MORNING.md` を 本番・ひみつファイル・OWNER-TODO と 照らし合わせた。
  - `/api/health`: ok・DB つながる・storage vercel-blob（persistent）・cron 設定あり・gate 有効・メール（outbox・送れない）／LINE（すべて false）は 未設定で 予定どおり。
  - ひみつファイルに `SITE_ACCESS_PASSWORD` の 行が 1つ ある ことを 数だけで 確かめた（値は 読んで いない・出して いない）。
  - `docs/run13/OWNER-TODO.md`（P2 置き場所・P4 Vercel／合い言葉の かえかた）と MORNING.md の「オーナーが する こと」は 食いちがい なし。
- 決定: MORNING.md は かえない（なおす ところ なし）。コードの 変更も なし（tsc・vitest・build は 対象外）。
