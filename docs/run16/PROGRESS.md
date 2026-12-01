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
