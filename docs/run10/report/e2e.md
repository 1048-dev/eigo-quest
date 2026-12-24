# check:e2e レポート（クリックの ロボット・本物の DB）

- 日時: 2026-12-24T09:11:25.570Z
- コマンド: `npm run check:e2e -- --only parent,worlds --worlds 11-11 --no-build --workers 1`
- けっか: **PASS**（確認 33 OK / 0 NG）・ぜんぶで 310s
- しらべた もの: parent, worlds

| しらべた もの | OK | NG | 時間 |
|---|---|---|---|
| じゅんび（ビルド・しかけ・時計） | 3 | 0 | 0s |
| 保護者の 流れ | 23 | 0 | 90s |
| 40 ワールド（1 レッスンずつ クリック） | 7 | 0 | 79s |

## 40 ワールド

| ワールド | レッスン | 画面 | けっか | ステップ | コイン | 時間 |
|---|---|---|---|---|---|---|
| 11 | L311 | 1024x768 | ✅ | teacher_video:パート 29/29 / flashcards:なぞの カード 8 / tpr:めいれい 8 / phonics:ことば 4 / school_expressions:おとで えらぼう 1 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 🪙 +16 | 79s |

## 失敗

なし（スクリーンショットは 失敗した ときだけ docs/run10/report/e2e-failures/ に 保存する）


## メモ

- [build] .next-e2e を つかいまわした（--no-build）
