# check:e2e レポート（クリックの ロボット・本物の DB）

- 日時: 2026-12-24T14:46:54.124Z
- コマンド: `npm run check:e2e -- --db --only progress,extras --no-build --workers 1`
- けっか: **PASS**（確認 27 OK / 0 NG）・ぜんぶで 150s
- しらべた もの: progress, extras

| しらべた もの | OK | NG | 時間 |
|---|---|---|---|
| じゅんび（ビルド・しかけ・時計） | 3 | 0 | 0s |
| タイムトラベル・まとめテスト・ボス・アリーナ | 17 | 0 | 90s |
| まとめ動画・としょかん・力だめし | 7 | 0 | 39s |

## 失敗

なし（スクリーンショットは 失敗した ときだけ docs/run10/report/e2e-failures/ に 保存する）


## メモ

- [build] .next-e2e を つかいまわした（--no-build）
