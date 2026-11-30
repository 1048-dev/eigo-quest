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
