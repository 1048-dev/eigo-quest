# check:e2e レポート（クリックの ロボット・本物の DB）

- 日時: 2026-12-06T10:48:38.763Z
- コマンド: `npm run check:e2e -- --db`
- けっか: **FAIL**（確認 286 OK / 14 NG）・ぜんぶで 1485s
- しらべた もの: worlds, progress, extras, parent, offline

| しらべた もの | OK | NG | 時間 |
|---|---|---|---|
| じゅんび（ビルド・しかけ・時計） | 4 | 0 | 0s |
| タイムトラベル・まとめテスト・ボス・アリーナ | 17 | 0 | 99s |
| 40 ワールド（1 レッスンずつ クリック） | 230 | 8 | 2123s |
| まとめ動画・としょかん・力だめし | 7 | 0 | 39s |
| 保護者の 流れ | 18 | 4 | 219s |
| オフライン（DB 停止・電波なし・スマホ / タブレット） | 10 | 2 | 86s |

## 40 ワールド

| ワールド | レッスン | 画面 | けっか | ステップ | コイン | 時間 |
|---|---|---|---|---|---|---|
| 1 | L1 | 1024x768 | ✅ | teacher_video:パート 30/30 / flashcards:カード 8 / tpr:めいれい 8 / phonics:ことば 4 / school_expressions:おとで えらぼう 1 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:3 ターン | 🪙 +15 | 60s |
| 2 | L32 | 390x844 | ✅ | teacher_video:パート 30/30 / flashcards:なぞの カード 7 / tpr:エマせんせいが いったら 4 / phonics:ことば 4 / school_expressions:おとで えらぼう 1 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:4 ターン | 🪙 +15 | 65s |
| 3 | L63 | 1024x768 | ✅ | teacher_video:パート 35/35 / flashcards:えさがし 6 ＋ カード 2 / tpr:めいれい 8 / phonics:ことば 4 / school_expressions:おとで えらぼう 1 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:4 ターン | 🪙 +15 | 62s |
| 4 | L94 | 390x844 | ✅ | teacher_video:パート 33/33 / flashcards:カード 8 / tpr:エマせんせいが いったら 5 / phonics:ことば 4 / school_expressions:おとで えらぼう 1 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:4 ターン | 🪙 +15 | 63s |
| 5 | L125 | 1024x768 | ✅ | teacher_video:パート 32/32 / flashcards:なぞの カード 8 / tpr:めいれい 8 / phonics:ことば 4 / school_expressions:おとで えらぼう 1 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:4 ターン | 🪙 +15 | 71s |
| 6 | L156 | 390x844 | ✅ | teacher_video:パート 33/33 / flashcards:カード 8 / tpr:エマせんせいが いったら 5 / phonics:ことば 4 / school_expressions:おとで えらぼう 1 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:4 ターン | 🪙 +15 | 86s |
| 7 | L187 | 1024x768 | ❌ | teacher_video:パート 29/29 / flashcards:なぞの カード 8 / tpr:めいれい 8 / phonics:ことば 4 / school_expressions:おとで えらぼう 1 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:4 ターン | 🪙 +15 | 133s |
| 8 | L218 | 390x844 | ✅ | teacher_video:パート 29/29 / flashcards:えさがし 6 ＋ カード 2 / tpr:エマせんせいが いったら 5 / phonics:ことば 4 / school_expressions:おとで えらぼう 1 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 🪙 +15 | 144s |
| 9 | L249 | 1024x768 | ✅ | teacher_video:パート 29/29 / flashcards:カード 8 / tpr:めいれい 8 / phonics:ことば 4 / school_expressions:おとで えらぼう 1 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 🪙 +15 | 64s |
| 10 | L280 | 390x844 | ✅ | teacher_video:パート 29/29 / flashcards:なぞの カード 8 / tpr:エマせんせいが いったら 5 / phonics:ことば 4 / school_expressions:おとで えらぼう 1 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 🪙 +15 | 47s |
| 11 | L311 | 1024x768 | ✅ | teacher_video:パート 29/29 / flashcards:カード 8 / tpr:めいれい 8 / phonics:ことば 4 / school_expressions:おとで えらぼう 1 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 🪙 +15 | 43s |
| 12 | L342 | 390x844 | ✅ | teacher_video:パート 29/29 / flashcards:なぞの カード 8 / tpr:エマせんせいが いったら 5 / phonics:ことば 4 / school_expressions:おとで えらぼう 1 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 🪙 +15 | 45s |
| 13 | L373 | 1024x768 | ✅ | teacher_video:パート 29/29 / flashcards:えさがし 5 ＋ カード 3 / tpr:めいれい 8 / phonics:ことば 4 / school_expressions:おとで えらぼう 1 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 🪙 +15 | 51s |
| 14 | L404 | 390x844 | ✅ | teacher_video:パート 29/29 / flashcards:カード 8 / tpr:エマせんせいが いったら 5 / phonics:ことば 4 / school_expressions:書きとり 1 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 🪙 +15 | 50s |
| 15 | L435 | 1024x768 | ✅ | teacher_video:パート 28/28 / flashcards:なぞの カード 8 / tpr:めいれい 8 / phonics:ことば 4 / school_expressions:書きとり 1 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:6 ターン | 🪙 +15 | 41s |
| 16 | L466 | 390x844 | ✅ | teacher_video:パート 29/29 / flashcards:カード 8 / tpr:エマせんせいが いったら 5 / phonics:ことば 4 / school_expressions:書きとり 1 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 🪙 +15 | 46s |
| 17 | L497 | 1024x768 | ✅ | teacher_video:パート 29/29 / flashcards:なぞの カード 8 / tpr:めいれい 8 / phonics:ことば 4 / school_expressions:書きとり 1 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 🪙 +15 | 48s |
| 18 | L528 | 390x844 | ✅ | teacher_video:パート 31/31 / flashcards:えさがし 5 ＋ カード 3 / tpr:エマせんせいが いったら 5 / phonics:ことば 4 / school_expressions:書きとり 1 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 🪙 +15 | 57s |
| 19 | L559 | 1024x768 | ✅ | teacher_video:パート 29/29 / flashcards:カード 8 / tpr:めいれい 8 / phonics:ことば 4 / school_expressions:書きとり 1 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 🪙 +15 | 46s |
| 20 | L590 | 390x844 | ✅ | teacher_video:パート 29/29 / flashcards:なぞの カード 8 / tpr:エマせんせいが いったら 5 / phonics:ことば 4 / school_expressions:書きとり 1 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:6 ターン | 🪙 +15 | 47s |
| 21 | L621 | 1024x768 | ✅ | teacher_video:パート 29/29 / flashcards:カード 8 / tpr:めいれい 8 / phonics:ことば 3 / school_expressions:書きとり 1 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 🪙 +15 | 46s |
| 22 | L652 | 390x844 | ✅ | teacher_video:パート 29/29 / flashcards:なぞの カード 8 / tpr:エマせんせいが いったら 5 / phonics:ことば 3 / school_expressions:書きとり 1 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 🪙 +15 | 58s |
| 23 | L683 | 1024x768 | ✅ | teacher_video:パート 29/29 / flashcards:えさがし 4 ＋ カード 4 / tpr:めいれい 8 / phonics:ことば 4 / school_expressions:書きとり 1 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 🪙 +15 | 54s |
| 24 | L714 | 390x844 | ✅ | teacher_video:パート 28/28 / flashcards:カード 8 / tpr:エマせんせいが いったら 5 / phonics:ことば 4 / school_expressions:書きとり 1 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 🪙 +15 | 45s |
| 25 | L745 | 1024x768 | ✅ | teacher_video:パート 29/29 / flashcards:なぞの カード 8 / tpr:めいれい 8 / phonics:ことば 4 / school_expressions:書きとり 1 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:6 ターン | 🪙 +15 | 39s |
| 26 | L776 | 390x844 | ✅ | teacher_video:パート 27/27 / flashcards:カード 8 / tpr:エマせんせいが いったら 5 / phonics:ことば 5 / school_expressions:書きとり 1 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 🪙 +15 | 47s |
| 27 | L807 | 1024x768 | ✅ | teacher_video:パート 29/29 / flashcards:カード 8 / tpr:めいれい 4 / phonics:ことば 5 / school_expressions:書きとり 1 / passage:しつもん 3 / pronunciation:ことば 4（⭐⭐⭐） / quiz:10 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 🪙 +15 | 44s |
| 28 | L838 | 390x844 | ✅ | teacher_video:パート 28/28 / flashcards:カード 8 / tpr:めいれい 4 / phonics:ことば 5 / school_expressions:書きとり 1 / passage:しつもん 3 / pronunciation:ことば 4（⭐⭐⭐） / quiz:10 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 🪙 +15 | 50s |
| 29 | L869 | 1024x768 | ✅ | teacher_video:パート 29/29 / flashcards:カード 8 / tpr:めいれい 4 / phonics:ことば 5 / school_expressions:書きとり 1 / passage:しつもん 3 / pronunciation:ことば 4（⭐⭐⭐） / quiz:10 問 / speed_listening:12 問（3 ラウンド） / conversation:6 ターン | 🪙 +15 | 48s |
| 30 | L900 | 390x844 | ✅ | teacher_video:パート 29/29 / flashcards:カード 8 / tpr:めいれい 4 / phonics:ことば 5 / school_expressions:書きとり 1 / passage:しつもん 3 / pronunciation:ことば 4（⭐⭐⭐） / quiz:10 問 / speed_listening:12 問（3 ラウンド） / conversation:6 ターン | 🪙 +15 | 80s |
| 31 | L901 | 1024x768 | ✅ | teacher_video:パート 30/30 / flashcards:カード 8 / tpr:めいれい 4 / phonics:ことば 4 / school_expressions:書きとり 1 / passage:しつもん 3 / pronunciation:ことば 4（⭐⭐⭐） / quiz:10 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 🪙 +15 | 77s |
| 32 | L932 | 390x844 | ✅ | teacher_video:パート 29/29 / flashcards:カード 8 / tpr:めいれい 4 / phonics:ことば 3 / school_expressions:書きとり 1 / passage:しつもん 3 / pronunciation:ことば 4（⭐⭐⭐） / quiz:10 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 🪙 +15 | 56s |
| 33 | L963 | 1024x768 | ✅ | teacher_video:パート 29/29 / flashcards:カード 8 / tpr:めいれい 4 / phonics:ことば 3 / school_expressions:書きとり 1 / passage:しつもん 3 / pronunciation:ことば 4（⭐⭐⭐） / quiz:10 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 🪙 +15 | 55s |
| 34 | L994 | 390x844 | ❌ |  |  | 25s |
| 35 | L1025 | 1024x768 | ❌ |  |  | 24s |
| 36 | L1056 | 390x844 | ❌ |  |  | 25s |
| 37 | L1087 | 1024x768 | ❌ |  |  | 25s |
| 38 | L1118 | 390x844 | ❌ |  |  | 23s |
| 39 | L1149 | 1024x768 | ❌ |  |  | 24s |
| 40 | L1180 | 390x844 | ❌ |  |  | 10s |

## 失敗

- [worlds] W7 L187: クイズ・スピードは ぜんぶ ⭕（18 問・ロボットが おそくて 時間切れ 1） — {"ok":18,"ng":1,"late":1,"wrong":["listen_choose=a（1244ms）❌ 「present」は「プレゼント」だよ。もういちど きいてみよう！","ロボットが おそかった listen_choose=d（3077ms）❌ 「candle」は「ろうそく」だよ。もういちど きいてみよう！"]} → [スクリーンショット](e2e-failures/03-worlds-W7_L187_18_1_.png)
- [worlds] ワールド35（L1025）（とちゅうで 止まった） — おためし学習者が DB に できない
- [worlds] ワールド34（L994）（とちゅうで 止まった） — おためし学習者が DB に できない → [スクリーンショット](e2e-failures/05-worlds-_34_L994_.png)
- [worlds] ワールド37（L1087）（とちゅうで 止まった） — おためし学習者が DB に できない
- [worlds] ワールド36（L1056）（とちゅうで 止まった） — おためし学習者が DB に できない → [スクリーンショット](e2e-failures/07-worlds-_36_L1056_.png)
- [worlds] ワールド38（L1118）（とちゅうで 止まった） — おためし学習者が DB に できない → [スクリーンショット](e2e-failures/09-worlds-_38_L1118_.png)
- [worlds] ワールド39（L1149）（とちゅうで 止まった） — おためし学習者が DB に できない → [スクリーンショット](e2e-failures/10-worlds-_39_L1149_.png)
- [worlds] ワールド40（L1180）（とちゅうで 止まった） — おためし学習者が DB に できない → [スクリーンショット](e2e-failures/11-worlds-_40_L1180_.png)
- [parent] npm run line:monthly -- --dry-run（終了コード 0） — データベースに接続できません（DATABASE_URL を確認してください）。 
- [parent] ダウンロードページ（お子さまごと 0 つ）:  — {"urls":0,"names":[]} → [スクリーンショット](e2e-failures/01-parent-_0_.png)
- [parent] レポートの ボタン — ["http://localhost:3600/workbooks/month-01.pdf","http://localhost:3600/workbooks/month-01.pdf"] → [スクリーンショット](e2e-failures/02-parent-_.png)
- [parent] 退会（とちゅうで 止まった） — locator.click: Timeout 30000ms exceeded. / - waiting for locator('section').filter({ has: getByRole('heading', { name: '退会' }) }).getByRole('button', { name: '退会する' }) → [スクリーンショット](e2e-failures/04-parent-_.png)
- [offline] 電波が きれた: レッスン2 の きろくを もういちど おくる（とちゅうで 止まった） — おためし学習者が DB に できない → [スクリーンショット](e2e-failures/12-offline-_2_.png)
- [offline] 電波が きれた: まとめテスト mini-1-5 を もういちど さいてん（とちゅうで 止まった） — おためし学習者が DB に できない → [スクリーンショット](e2e-failures/13-offline-_mini-1-5_.png)

## メモ

- [worlds] W7 L187: ロボットが おそかった listen_choose=d（3077ms）❌ 「candle」は「ろうそく」だよ。もういちど きいてみよう！
