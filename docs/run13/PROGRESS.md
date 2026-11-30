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
