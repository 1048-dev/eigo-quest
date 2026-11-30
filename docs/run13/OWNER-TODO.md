# Run 13 - オーナーが 手で すること（いそがない）

## P2 ファイルの置き場所
- いまは **Vercel Blob（private ストア eigo-quest-files・hnd1）** を 使って います。このままで 動きます。
- Supabase Storage に 切りかえたい ときだけ: Supabase の ダッシュボード → Storage → S3 Connection → 「New access key」で S3 の キーを 作り、
  Vercel の 環境変数を `STORAGE_DRIVER=s3`・`S3_BUCKET=eigo-quest-files`・`S3_ENDPOINT=https://<project ref>.supabase.co/storage/v1/s3`・
  `S3_REGION=ap-northeast-1`・`S3_ACCESS_KEY_ID`・`S3_SECRET_ACCESS_KEY` に かえて、`npm run worksheets:upload -- --driver s3` で ワークブックを 上げなおす。
  （S3 の キーは CLI・Management API では 作れない。非公開の バケット eigo-quest-files は もう 作って あります）

## P4 Vercel
- `vercel link` の とき GitHub リポジトリの 接続は「Vercel の アカウントに GitHub の Login Connection が ない」ため できなかった。
  CLI から デプロイ するので 動きには 関係 ない。push で 自動デプロイ したい ときは Vercel の Account Settings → Authentication で GitHub を つなぐ。
- 本番: https://eigo-quest-iota.vercel.app 。合い言葉は デスクトップの ひみつファイルの `SITE_ACCESS_PASSWORD`。ためしてもらう 人には 合い言葉を 別の 方法（口頭・LINE など）で 伝える。
- 合い言葉を かえたい とき: `npx vercel@latest env add SITE_ACCESS_PASSWORD production --force` で 入れなおして `npx vercel@latest deploy --prod`（前の cookie は 使えなく なる）。ひみつファイルも 書きかえる。
