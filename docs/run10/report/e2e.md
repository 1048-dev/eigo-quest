# check:e2e レポート（クリックの ロボット・本物の DB）

- 日時: 2026-12-21T17:00:00.599Z
- コマンド: `npm run check:e2e -- --only worlds --worlds 7-7 --workers 1 --no-build`
- けっか: **PASS**（確認 10 OK / 0 NG）・ぜんぶで 257s
- しらべた もの: worlds

| しらべた もの | OK | NG | 時間 |
|---|---|---|---|
| じゅんび（ビルド・しかけ・時計） | 3 | 0 | 0s |
| 40 ワールド（1 レッスンずつ クリック） | 7 | 0 | 43s |

## 40 ワールド

| ワールド | レッスン | 画面 | けっか | ステップ | コイン | 時間 |
|---|---|---|---|---|---|---|
| 7 | L187 | 1024x768 | ✅ | teacher_video:パート 29/29 / flashcards:なぞの カード 8 / tpr:めいれい 8 / phonics:ことば 4 / school_expressions:おとで えらぼう 1 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:4 ターン | 🪙 +16 | 43s |

## 失敗

なし（スクリーンショットは 失敗した ときだけ docs/run10/report/e2e-failures/ に 保存する）


## メモ

- [build] .next-e2e を つかいまわした（--no-build）
