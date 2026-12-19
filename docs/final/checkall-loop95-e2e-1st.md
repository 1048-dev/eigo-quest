# check:e2e レポート（クリックの ロボット・本物の DB）

- 日時: 2026-12-19T13:29:07.293Z
- コマンド: `npm run check:e2e -- --db`
- けっか: **FAIL**（確認 343 OK / 1 NG）・ぜんぶで 1877s
- しらべた もの: worlds, progress, extras, parent, offline

| しらべた もの | OK | NG | 時間 |
|---|---|---|---|
| じゅんび（ビルド・しかけ・時計） | 4 | 0 | 0s |
| 40 ワールド（1 レッスンずつ クリック） | 280 | 0 | 2037s |
| タイムトラベル・まとめテスト・ボス・アリーナ | 17 | 0 | 119s |
| まとめ動画・としょかん・力だめし | 5 | 1 | 57s |
| 保護者の 流れ | 23 | 0 | 119s |
| オフライン（DB 停止・電波なし・スマホ / タブレット） | 14 | 0 | 179s |

## 40 ワールド

| ワールド | レッスン | 画面 | けっか | ステップ | コイン | 時間 |
|---|---|---|---|---|---|---|
| 1 | L1 | 1024x768 | ✅ | teacher_video:パート 30/30 / flashcards:カード 8 / tpr:めいれい 8 / phonics:ことば 4 / school_expressions:おとで えらぼう 1 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:3 ターン | 🪙 +16 | 60s |
| 2 | L32 | 390x844 | ✅ | teacher_video:パート 30/30 / flashcards:なぞの カード 7 / tpr:エマせんせいが いったら 4 / phonics:ことば 4 / school_expressions:おとで えらぼう 1 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:4 ターン | 🪙 +16 | 68s |
| 3 | L63 | 1024x768 | ✅ | teacher_video:パート 35/35 / flashcards:えさがし 6 ＋ カード 2 / tpr:めいれい 8 / phonics:ことば 4 / school_expressions:おとで えらぼう 1 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:4 ターン | 🪙 +16 | 66s |
| 4 | L94 | 390x844 | ✅ | teacher_video:パート 33/33 / flashcards:カード 8 / tpr:エマせんせいが いったら 5 / phonics:ことば 4 / school_expressions:おとで えらぼう 1 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:4 ターン | 🪙 +16 | 61s |
| 5 | L125 | 1024x768 | ✅ | teacher_video:パート 32/32 / flashcards:なぞの カード 8 / tpr:めいれい 8 / phonics:ことば 4 / school_expressions:おとで えらぼう 1 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:4 ターン | 🪙 +16 | 68s |
| 6 | L156 | 390x844 | ✅ | teacher_video:パート 33/33 / flashcards:カード 8 / tpr:エマせんせいが いったら 5 / phonics:ことば 4 / school_expressions:おとで えらぼう 1 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:4 ターン | 🪙 +16 | 88s |
| 7 | L187 | 1024x768 | ✅ | teacher_video:パート 29/29 / flashcards:なぞの カード 8 / tpr:めいれい 8 / phonics:ことば 4 / school_expressions:おとで えらぼう 1 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:4 ターン | 🪙 +16 | 101s |
| 8 | L218 | 390x844 | ✅ | teacher_video:パート 29/29 / flashcards:えさがし 6 ＋ カード 2 / tpr:エマせんせいが いったら 5 / phonics:ことば 4 / school_expressions:おとで えらぼう 1 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 🪙 +16 | 89s |
| 9 | L249 | 1024x768 | ✅ | teacher_video:パート 29/29 / flashcards:カード 8 / tpr:めいれい 8 / phonics:ことば 4 / school_expressions:おとで えらぼう 1 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 🪙 +16 | 41s |
| 10 | L280 | 390x844 | ✅ | teacher_video:パート 29/29 / flashcards:なぞの カード 8 / tpr:エマせんせいが いったら 5 / phonics:ことば 4 / school_expressions:おとで えらぼう 1 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 🪙 +16 | 43s |
| 11 | L311 | 1024x768 | ✅ | teacher_video:パート 29/29 / flashcards:カード 8 / tpr:めいれい 8 / phonics:ことば 4 / school_expressions:おとで えらぼう 1 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 🪙 +16 | 38s |
| 12 | L342 | 390x844 | ✅ | teacher_video:パート 29/29 / flashcards:なぞの カード 8 / tpr:エマせんせいが いったら 5 / phonics:ことば 4 / school_expressions:おとで えらぼう 1 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 🪙 +16 | 43s |
| 13 | L373 | 1024x768 | ✅ | teacher_video:パート 29/29 / flashcards:えさがし 5 ＋ カード 3 / tpr:めいれい 8 / phonics:ことば 4 / school_expressions:おとで えらぼう 1 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 🪙 +16 | 45s |
| 14 | L404 | 390x844 | ✅ | teacher_video:パート 29/29 / flashcards:カード 8 / tpr:エマせんせいが いったら 5 / phonics:ことば 4 / school_expressions:書きとり 1 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 🪙 +16 | 43s |
| 15 | L435 | 1024x768 | ✅ | teacher_video:パート 28/28 / flashcards:なぞの カード 8 / tpr:めいれい 8 / phonics:ことば 4 / school_expressions:書きとり 1 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:6 ターン | 🪙 +16 | 39s |
| 16 | L466 | 390x844 | ✅ | teacher_video:パート 29/29 / flashcards:カード 8 / tpr:エマせんせいが いったら 5 / phonics:ことば 4 / school_expressions:書きとり 1 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 🪙 +16 | 42s |
| 17 | L497 | 1024x768 | ✅ | teacher_video:パート 29/29 / flashcards:なぞの カード 8 / tpr:めいれい 8 / phonics:ことば 4 / school_expressions:書きとり 1 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 🪙 +16 | 39s |
| 18 | L528 | 390x844 | ✅ | teacher_video:パート 31/31 / flashcards:えさがし 5 ＋ カード 3 / tpr:エマせんせいが いったら 5 / phonics:ことば 4 / school_expressions:書きとり 1 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 🪙 +16 | 50s |
| 19 | L559 | 1024x768 | ✅ | teacher_video:パート 29/29 / flashcards:カード 8 / tpr:めいれい 8 / phonics:ことば 4 / school_expressions:書きとり 1 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 🪙 +16 | 39s |
| 20 | L590 | 390x844 | ✅ | teacher_video:パート 29/29 / flashcards:なぞの カード 8 / tpr:エマせんせいが いったら 5 / phonics:ことば 4 / school_expressions:書きとり 1 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:6 ターン | 🪙 +16 | 44s |
| 21 | L621 | 1024x768 | ✅ | teacher_video:パート 29/29 / flashcards:カード 8 / tpr:めいれい 8 / phonics:ことば 3 / school_expressions:書きとり 1 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 🪙 +16 | 40s |
| 22 | L652 | 390x844 | ✅ | teacher_video:パート 29/29 / flashcards:なぞの カード 8 / tpr:エマせんせいが いったら 5 / phonics:ことば 3 / school_expressions:書きとり 1 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 🪙 +16 | 44s |
| 23 | L683 | 1024x768 | ✅ | teacher_video:パート 29/29 / flashcards:えさがし 4 ＋ カード 4 / tpr:めいれい 8 / phonics:ことば 4 / school_expressions:書きとり 1 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 🪙 +16 | 45s |
| 24 | L714 | 390x844 | ✅ | teacher_video:パート 28/28 / flashcards:カード 8 / tpr:エマせんせいが いったら 5 / phonics:ことば 4 / school_expressions:書きとり 1 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 🪙 +16 | 45s |
| 25 | L745 | 1024x768 | ✅ | teacher_video:パート 29/29 / flashcards:なぞの カード 8 / tpr:めいれい 8 / phonics:ことば 4 / school_expressions:書きとり 1 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:6 ターン | 🪙 +16 | 40s |
| 26 | L776 | 390x844 | ✅ | teacher_video:パート 27/27 / flashcards:カード 8 / tpr:エマせんせいが いったら 5 / phonics:ことば 5 / school_expressions:書きとり 1 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 🪙 +16 | 44s |
| 27 | L807 | 1024x768 | ✅ | teacher_video:パート 29/29 / flashcards:カード 8 / tpr:めいれい 4 / phonics:ことば 5 / school_expressions:書きとり 1 / passage:しつもん 3 / pronunciation:ことば 4（⭐⭐⭐） / quiz:10 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 🪙 +16 | 47s |
| 28 | L838 | 390x844 | ✅ | teacher_video:パート 28/28 / flashcards:カード 8 / tpr:めいれい 4 / phonics:ことば 5 / school_expressions:書きとり 1 / passage:しつもん 3 / pronunciation:ことば 4（⭐⭐⭐） / quiz:10 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 🪙 +16 | 48s |
| 29 | L869 | 1024x768 | ✅ | teacher_video:パート 29/29 / flashcards:カード 8 / tpr:めいれい 4 / phonics:ことば 5 / school_expressions:書きとり 1 / passage:しつもん 3 / pronunciation:ことば 4（⭐⭐⭐） / quiz:10 問 / speed_listening:12 問（3 ラウンド） / conversation:6 ターン | 🪙 +16 | 48s |
| 30 | L900 | 390x844 | ✅ | teacher_video:パート 29/29 / flashcards:カード 8 / tpr:めいれい 4 / phonics:ことば 5 / school_expressions:書きとり 1 / passage:しつもん 3 / pronunciation:ことば 4（⭐⭐⭐） / quiz:10 問 / speed_listening:12 問（3 ラウンド） / conversation:6 ターン | 🪙 +16 | 51s |
| 31 | L901 | 1024x768 | ✅ | teacher_video:パート 30/30 / flashcards:カード 8 / tpr:めいれい 4 / phonics:ことば 4 / school_expressions:書きとり 1 / passage:しつもん 3 / pronunciation:ことば 4（⭐⭐⭐） / quiz:10 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 🪙 +16 | 51s |
| 32 | L932 | 390x844 | ✅ | teacher_video:パート 29/29 / flashcards:カード 8 / tpr:めいれい 4 / phonics:ことば 3 / school_expressions:書きとり 1 / passage:しつもん 3 / pronunciation:ことば 4（⭐⭐⭐） / quiz:10 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 🪙 +16 | 48s |
| 33 | L963 | 1024x768 | ✅ | teacher_video:パート 29/29 / flashcards:カード 8 / tpr:めいれい 4 / phonics:ことば 3 / school_expressions:書きとり 1 / passage:しつもん 3 / pronunciation:ことば 4（⭐⭐⭐） / quiz:10 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 🪙 +16 | 47s |
| 34 | L994 | 390x844 | ✅ | teacher_video:パート 27/27 / flashcards:カード 8 / tpr:めいれい 4 / phonics:ことば 4 / school_expressions:書きとり 1 / passage:しつもん 3 / pronunciation:ことば 4（⭐⭐⭐） / quiz:10 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 🪙 +16 | 49s |
| 35 | L1025 | 1024x768 | ✅ | teacher_video:パート 26/26 / flashcards:カード 8 / tpr:めいれい 4 / phonics:ことば 3 / school_expressions:書きとり 1 / passage:しつもん 3 / pronunciation:ことば 4（⭐⭐⭐） / quiz:10 問 / speed_listening:12 問（3 ラウンド） / conversation:6 ターン | 🪙 +16 | 46s |
| 36 | L1056 | 390x844 | ✅ | teacher_video:パート 27/27 / flashcards:カード 8 / tpr:めいれい 4 / phonics:ことば 4 / school_expressions:書きとり 1 / passage:しつもん 3 / pronunciation:ことば 4（⭐⭐⭐） / quiz:10 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 🪙 +16 | 46s |
| 37 | L1087 | 1024x768 | ✅ | teacher_video:パート 27/27 / flashcards:カード 8 / tpr:めいれい 4 / phonics:ことば 3 / school_expressions:書きとり 1 / passage:しつもん 3 / pronunciation:ことば 4（⭐⭐⭐） / quiz:10 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 🪙 +16 | 49s |
| 38 | L1118 | 390x844 | ✅ | teacher_video:パート 30/30 / flashcards:カード 8 / tpr:めいれい 4 / phonics:ことば 3 / school_expressions:書きとり 1 / passage:しつもん 3 / pronunciation:ことば 4（⭐⭐⭐） / quiz:10 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 🪙 +16 | 50s |
| 39 | L1149 | 1024x768 | ✅ | teacher_video:パート 27/27 / flashcards:カード 8 / tpr:めいれい 4 / phonics:ことば 3 / school_expressions:書きとり 1 / passage:しつもん 3 / pronunciation:ことば 4（⭐⭐⭐） / quiz:10 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 🪙 +16 | 48s |
| 40 | L1180 | 390x844 | ✅ | teacher_video:パート 29/29 / flashcards:カード 8 / tpr:めいれい 4 / phonics:ことば 4 / school_expressions:書きとり 1 / passage:しつもん 3 / pronunciation:ことば 4（⭐⭐⭐） / quiz:10 問 / speed_listening:12 問（3 ラウンド） / conversation:6 ターン | 🪙 +16 | 45s |

## 失敗

- [extras] まとめ動画（とちゅうで 止まった） — locator.waitFor: Timeout 10000ms exceeded. / - waiting for getByRole('heading', { name: 'さいごまで みたね！' }) to be visible / PC（前 3分）: CPU さいだい 87%・あき メモリ さいしょう 89 MB・おくれ さいだい 508226 ms → [スクリーンショット](e2e-failures/01-extras-_.png)
