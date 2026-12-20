# check:e2e レポート（クリックの ロボット・本物の DB）

- 日時: 2026-12-20T11:16:40.695Z
- コマンド: `npm run check:e2e -- --db`
- けっか: **FAIL**（確認 337 OK / 8 NG）・ぜんぶで 2609s
- しらべた もの: worlds, progress, extras, parent, offline

| しらべた もの | OK | NG | 時間 |
|---|---|---|---|
| じゅんび（ビルド・しかけ・時計） | 4 | 0 | 0s |
| タイムトラベル・まとめテスト・ボス・アリーナ | 17 | 0 | 169s |
| 40 ワールド（1 レッスンずつ クリック） | 274 | 6 | 2825s |
| まとめ動画・としょかん・力だめし | 7 | 0 | 104s |
| 保護者の 流れ | 21 | 2 | 261s |
| オフライン（DB 停止・電波なし・スマホ / タブレット） | 14 | 0 | 197s |

## 40 ワールド

| ワールド | レッスン | 画面 | けっか | ステップ | コイン | 時間 |
|---|---|---|---|---|---|---|
| 1 | L1 | 1024x768 | ✅ | teacher_video:パート 30/30 / flashcards:カード 8 / tpr:めいれい 8 / phonics:ことば 4 / school_expressions:おとで えらぼう 1 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:3 ターン | 🪙 +16 | 94s |
| 2 | L32 | 390x844 | ✅ | teacher_video:パート 30/30 / flashcards:なぞの カード 7 / tpr:エマせんせいが いったら 4 / phonics:ことば 4 / school_expressions:おとで えらぼう 1 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:4 ターン | 🪙 +16 | 107s |
| 3 | L63 | 1024x768 | ✅ | teacher_video:パート 35/35 / flashcards:えさがし 6 ＋ カード 2 / tpr:めいれい 8 / phonics:ことば 4 / school_expressions:おとで えらぼう 1 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:4 ターン | 🪙 +16 | 91s |
| 4 | L94 | 390x844 | ✅ | teacher_video:パート 33/33 / flashcards:カード 8 / tpr:エマせんせいが いったら 5 / phonics:ことば 4 / school_expressions:おとで えらぼう 1 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:4 ターン | 🪙 +16 | 75s |
| 5 | L125 | 1024x768 | ❌ | teacher_video:パート 32/32 / flashcards:なぞの カード 8 / tpr:めいれい 8 / phonics:ことば 4 / school_expressions:おとで えらぼう 1 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:4 ターン |  | 182s |
| 6 | L156 | 390x844 | ❌ | teacher_video:パート 33/33 / flashcards:カード 8 / tpr:エマせんせいが いったら 5 / phonics:ことば 4 / school_expressions:おとで えらぼう 1 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:4 ターン |  | 173s |
| 7 | L187 | 1024x768 | ✅ | teacher_video:パート 29/29 / flashcards:なぞの カード 8 / tpr:めいれい 8 / phonics:ことば 4 / school_expressions:おとで えらぼう 1 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:4 ターン | 🪙 +16 | 170s |
| 8 | L218 | 390x844 | ✅ | teacher_video:パート 29/29 / flashcards:えさがし 6 ＋ カード 2 / tpr:エマせんせいが いったら 5 / phonics:ことば 4 / school_expressions:おとで えらぼう 1 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 🪙 +16 | 176s |
| 9 | L249 | 1024x768 | ✅ | teacher_video:パート 29/29 / flashcards:カード 8 / tpr:めいれい 8 / phonics:ことば 4 / school_expressions:おとで えらぼう 1 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 🪙 +16 | 53s |
| 10 | L280 | 390x844 | ✅ | teacher_video:パート 29/29 / flashcards:なぞの カード 8 / tpr:エマせんせいが いったら 5 / phonics:ことば 4 / school_expressions:おとで えらぼう 1 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 🪙 +16 | 53s |
| 11 | L311 | 1024x768 | ✅ | teacher_video:パート 29/29 / flashcards:カード 8 / tpr:めいれい 8 / phonics:ことば 4 / school_expressions:おとで えらぼう 1 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 🪙 +16 | 50s |
| 12 | L342 | 390x844 | ✅ | teacher_video:パート 29/29 / flashcards:なぞの カード 8 / tpr:エマせんせいが いったら 5 / phonics:ことば 4 / school_expressions:おとで えらぼう 1 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 🪙 +16 | 51s |
| 13 | L373 | 1024x768 | ✅ | teacher_video:パート 29/29 / flashcards:えさがし 5 ＋ カード 3 / tpr:めいれい 8 / phonics:ことば 4 / school_expressions:おとで えらぼう 1 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 🪙 +16 | 54s |
| 14 | L404 | 390x844 | ✅ | teacher_video:パート 29/29 / flashcards:カード 8 / tpr:エマせんせいが いったら 5 / phonics:ことば 4 / school_expressions:書きとり 1 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 🪙 +16 | 52s |
| 15 | L435 | 1024x768 | ✅ | teacher_video:パート 28/28 / flashcards:なぞの カード 8 / tpr:めいれい 8 / phonics:ことば 4 / school_expressions:書きとり 1 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:6 ターン | 🪙 +16 | 54s |
| 16 | L466 | 390x844 | ✅ | teacher_video:パート 29/29 / flashcards:カード 8 / tpr:エマせんせいが いったら 5 / phonics:ことば 4 / school_expressions:書きとり 1 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 🪙 +16 | 53s |
| 17 | L497 | 1024x768 | ✅ | teacher_video:パート 29/29 / flashcards:なぞの カード 8 / tpr:めいれい 8 / phonics:ことば 4 / school_expressions:書きとり 1 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 🪙 +16 | 53s |
| 18 | L528 | 390x844 | ✅ | teacher_video:パート 31/31 / flashcards:えさがし 5 ＋ カード 3 / tpr:エマせんせいが いったら 5 / phonics:ことば 4 / school_expressions:書きとり 1 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 🪙 +16 | 58s |
| 19 | L559 | 1024x768 | ✅ | teacher_video:パート 29/29 / flashcards:カード 8 / tpr:めいれい 8 / phonics:ことば 4 / school_expressions:書きとり 1 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 🪙 +16 | 51s |
| 20 | L590 | 390x844 | ✅ | teacher_video:パート 29/29 / flashcards:なぞの カード 8 / tpr:エマせんせいが いったら 5 / phonics:ことば 4 / school_expressions:書きとり 1 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:6 ターン | 🪙 +16 | 51s |
| 21 | L621 | 1024x768 | ✅ | teacher_video:パート 29/29 / flashcards:カード 8 / tpr:めいれい 8 / phonics:ことば 3 / school_expressions:書きとり 1 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 🪙 +16 | 42s |
| 22 | L652 | 390x844 | ✅ | teacher_video:パート 29/29 / flashcards:なぞの カード 8 / tpr:エマせんせいが いったら 5 / phonics:ことば 3 / school_expressions:書きとり 1 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 🪙 +16 | 49s |
| 23 | L683 | 1024x768 | ✅ | teacher_video:パート 29/29 / flashcards:えさがし 4 ＋ カード 4 / tpr:めいれい 8 / phonics:ことば 4 / school_expressions:書きとり 1 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 🪙 +16 | 53s |
| 24 | L714 | 390x844 | ✅ | teacher_video:パート 28/28 / flashcards:カード 8 / tpr:エマせんせいが いったら 5 / phonics:ことば 4 / school_expressions:書きとり 1 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 🪙 +16 | 49s |
| 25 | L745 | 1024x768 | ✅ | teacher_video:パート 29/29 / flashcards:なぞの カード 8 / tpr:めいれい 8 / phonics:ことば 4 / school_expressions:書きとり 1 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:6 ターン | 🪙 +16 | 48s |
| 26 | L776 | 390x844 | ✅ | teacher_video:パート 27/27 / flashcards:カード 8 / tpr:エマせんせいが いったら 5 / phonics:ことば 5 / school_expressions:書きとり 1 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 🪙 +16 | 51s |
| 27 | L807 | 1024x768 | ✅ | teacher_video:パート 29/29 / flashcards:カード 8 / tpr:めいれい 4 / phonics:ことば 5 / school_expressions:書きとり 1 / passage:しつもん 3 / pronunciation:ことば 4（⭐⭐⭐） / quiz:10 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 🪙 +16 | 59s |
| 28 | L838 | 390x844 | ✅ | teacher_video:パート 28/28 / flashcards:カード 8 / tpr:めいれい 4 / phonics:ことば 5 / school_expressions:書きとり 1 / passage:しつもん 3 / pronunciation:ことば 4（⭐⭐⭐） / quiz:10 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 🪙 +16 | 53s |
| 29 | L869 | 1024x768 | ✅ | teacher_video:パート 29/29 / flashcards:カード 8 / tpr:めいれい 4 / phonics:ことば 5 / school_expressions:書きとり 1 / passage:しつもん 3 / pronunciation:ことば 4（⭐⭐⭐） / quiz:10 問 / speed_listening:12 問（3 ラウンド） / conversation:6 ターン | 🪙 +16 | 66s |
| 30 | L900 | 390x844 | ✅ | teacher_video:パート 29/29 / flashcards:カード 8 / tpr:めいれい 4 / phonics:ことば 5 / school_expressions:書きとり 1 / passage:しつもん 3 / pronunciation:ことば 4（⭐⭐⭐） / quiz:10 問 / speed_listening:12 問（3 ラウンド） / conversation:6 ターン | 🪙 +16 | 67s |
| 31 | L901 | 1024x768 | ✅ | teacher_video:パート 30/30 / flashcards:カード 8 / tpr:めいれい 4 / phonics:ことば 4 / school_expressions:書きとり 1 / passage:しつもん 3 / pronunciation:ことば 4（⭐⭐⭐） / quiz:10 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 🪙 +16 | 65s |
| 32 | L932 | 390x844 | ✅ | teacher_video:パート 29/29 / flashcards:カード 8 / tpr:めいれい 4 / phonics:ことば 3 / school_expressions:書きとり 1 / passage:しつもん 3 / pronunciation:ことば 4（⭐⭐⭐） / quiz:10 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 🪙 +16 | 56s |
| 33 | L963 | 1024x768 | ✅ | teacher_video:パート 29/29 / flashcards:カード 8 / tpr:めいれい 4 / phonics:ことば 3 / school_expressions:書きとり 1 / passage:しつもん 3 / pronunciation:ことば 4（⭐⭐⭐） / quiz:10 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 🪙 +16 | 67s |
| 34 | L994 | 390x844 | ✅ | teacher_video:パート 27/27 / flashcards:カード 8 / tpr:めいれい 4 / phonics:ことば 4 / school_expressions:書きとり 1 / passage:しつもん 3 / pronunciation:ことば 4（⭐⭐⭐） / quiz:10 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 🪙 +16 | 65s |
| 35 | L1025 | 1024x768 | ✅ | teacher_video:パート 26/26 / flashcards:カード 8 / tpr:めいれい 4 / phonics:ことば 3 / school_expressions:書きとり 1 / passage:しつもん 3 / pronunciation:ことば 4（⭐⭐⭐） / quiz:10 問 / speed_listening:12 問（3 ラウンド） / conversation:6 ターン | 🪙 +16 | 57s |
| 36 | L1056 | 390x844 | ✅ | teacher_video:パート 27/27 / flashcards:カード 8 / tpr:めいれい 4 / phonics:ことば 4 / school_expressions:書きとり 1 / passage:しつもん 3 / pronunciation:ことば 4（⭐⭐⭐） / quiz:10 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 🪙 +16 | 56s |
| 37 | L1087 | 1024x768 | ✅ | teacher_video:パート 27/27 / flashcards:カード 8 / tpr:めいれい 4 / phonics:ことば 3 / school_expressions:書きとり 1 / passage:しつもん 3 / pronunciation:ことば 4（⭐⭐⭐） / quiz:10 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 🪙 +16 | 56s |
| 38 | L1118 | 390x844 | ✅ | teacher_video:パート 30/30 / flashcards:カード 8 / tpr:めいれい 4 / phonics:ことば 3 / school_expressions:書きとり 1 / passage:しつもん 3 / pronunciation:ことば 4（⭐⭐⭐） / quiz:10 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 🪙 +16 | 53s |
| 39 | L1149 | 1024x768 | ✅ | teacher_video:パート 27/27 / flashcards:カード 8 / tpr:めいれい 4 / phonics:ことば 3 / school_expressions:書きとり 1 / passage:しつもん 3 / pronunciation:ことば 4（⭐⭐⭐） / quiz:10 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 🪙 +16 | 57s |
| 40 | L1180 | 390x844 | ✅ | teacher_video:パート 29/29 / flashcards:カード 8 / tpr:めいれい 4 / phonics:ことば 4 / school_expressions:書きとり 1 / passage:しつもん 3 / pronunciation:ことば 4（⭐⭐⭐） / quiz:10 問 / speed_listening:12 問（3 ラウンド） / conversation:6 ターン | 🪙 +16 | 57s |

## 失敗

- [worlds] W6 L156: かいわ さいごまで（4 ターン） — {"turns":4,"conv":0} / PC（前 3分）: CPU さいだい 100%・あき メモリ さいしょう 269 MB・おくれ さいだい 588 ms・CPU を つかう もの（全コアの %）: chrome 51%・node 11% → [スクリーンショット](e2e-failures/02-worlds-W6_L156_4_.png)
- [worlds] W6 L156: クリア画面「でんぱが とどかないみたい」 — でんぱが とどかないみたい / PC（前 3分）: CPU さいだい 100%・あき メモリ さいしょう 269 MB・おくれ さいだい 588 ms・CPU を つかう もの（全コアの %）: chrome 51%・node 11% → [スクリーンショット](e2e-failures/03-worlds-W6_L156_.png)
- [worlds] W6 L156: DB に 完了（quizScore undefined）・コイン 0→0 — null / PC（前 3分）: CPU さいだい 100%・あき メモリ さいしょう 269 MB・おくれ さいだい 588 ms・CPU を つかう もの（全コアの %）: chrome 51%・node 11% → [スクリーンショット](e2e-failures/04-worlds-W6_L156_DB_quizScore_undefined_0_0.png)
- [worlds] W5 L125: かいわ さいごまで（4 ターン） — {"turns":4,"conv":0} / PC（前 3分）: CPU さいだい 100%・あき メモリ さいしょう 269 MB・おくれ さいだい 588 ms・CPU を つかう もの（全コアの %）: chrome 51%・node 11% → [スクリーンショット](e2e-failures/05-worlds-W5_L125_4_.png)
- [worlds] W5 L125: クリア画面「でんぱが とどかないみたい」 — でんぱが とどかないみたい / PC（前 3分）: CPU さいだい 100%・あき メモリ さいしょう 269 MB・おくれ さいだい 588 ms・CPU を つかう もの（全コアの %）: chrome 51%・node 11% → [スクリーンショット](e2e-failures/06-worlds-W5_L125_.png)
- [worlds] W5 L125: DB に 完了（quizScore undefined）・コイン 0→0 — null / PC（前 3分）: CPU さいだい 100%・あき メモリ さいしょう 269 MB・おくれ さいだい 588 ms・CPU を つかう もの（全コアの %）: chrome 51%・node 11% → [スクリーンショット](e2e-failures/07-worlds-W5_L125_DB_quizScore_undefined_0_0.png)
- [parent] 暗証番号（とちゅうで 止まった） — locator.waitFor: Timeout 30000ms exceeded. / - waiting for getByRole('heading', { name: 'お子さまのようす' }) to be visible / PC（前 3分）: CPU さいだい 100%・あき メモリ さいしょう 269 MB・おくれ さいだい 588 ms・CPU を つかう もの（全コアの %）: chrome 51%・node 11% → [スクリーンショット](e2e-failures/01-parent-_.png)
- [parent] 保護者（C）: 画面の エラー・5xx なし — ["503 GET http://localhost:3600/api/parent/overview","503 GET http://localhost:3600/api/parent/overview"] / PC（前 3分）: CPU さいだい 100%・あき メモリ さいしょう 333 MB・おくれ さいだい 2411 ms・CPU を つかう もの（全コアの %）: chrome 54% → [スクリーンショット](e2e-failures/08-parent-_C_5xx_.png)

## メモ

- [worlds] W5 L125: ロボットが おそかった listen_choose=c（2445ms）❌ 「party」は「パーティー」だよ。もういちど きいてみよう！
