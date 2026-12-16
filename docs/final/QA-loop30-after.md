# run19 QA: スマホで さいごまで あそぶ（scripts/qa-play.ts）

- 日時: 2026-12-16T00:15:28.129Z（18 分・ブラウザ 2 つ）
- ビルド: ふつうの next build（E2E なし・正解の しかけ なし）／ next start ／ 確認用 DB（5544）／ ANTHROPIC_API_KEY なし（かいわは 台本の エンジン）
- 画面: 390×844（スマホ・タッチ）／ おためしモード（レッスン・テスト ごとに あたらしい おためし学習者。それまでの きろくは DB に 入れる）
- ロボット: scripts/lib/e2eRobot.ts の playLesson ＋ scripts/lib/prodRobot.ts の lessonOracle / playTestProd。下の メニューは ロボットの ときだけ pointer-events: none
- テストの 子: 1・2年は 書けない（スペルは まちがえる・1・2年の ゲートに スペルが あれば 失敗）／ 3・4年も スペルは まちがえる（ゲートを スペルで きめない）／ 5・6年は ぜんぶ できる
- けっか: **ぜんぶ PASS**（レッスン 18/18・テスト 4/4）

| しゅるい | もの | 学年 | けっか | 画面の けっか | くわしく | 秒 |
|---|---|---|---|---|---|---|
| レッスン | L35 | 1 | PASS | Lesson 35 クリア！ | ⭕20 / teacher_video:パート 28/28 / flashcards:なぞの カード 8 / tpr:めいれい 8 / phonics:ことば 5 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:4 ターン | 44 |
| レッスン | L64 | 1 | PASS | Lesson 64 クリア！ | ⭕20 / teacher_video:パート 35/35 / flashcards:カード 8 / tpr:エマせんせいが いったら 5 / phonics:ことば 4 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:4 ターン | 49 |
| レッスン | L152 | 1 | PASS | Lesson 152 クリア！ | ⭕20 / teacher_video:パート 31/31 / flashcards:なぞの カード 8 / tpr:エマせんせいが いったら 5 / phonics:ことば 4 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:4 ターン | 44 |
| レッスン | L155 | 1 | PASS | Lesson 155 クリア！ | ⭕20 / teacher_video:パート 32/32 / flashcards:なぞの カード 8 / tpr:めいれい 8 / phonics:ことば 4 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:4 ターン | 38 |
| レッスン | L534 | 3 | PASS | Lesson 534 クリア！ | ⭕20 / teacher_video:パート 28/28 / flashcards:カード 8 / tpr:エマせんせいが いったら 5 / phonics:ことば 4 / school_expressions:書きとり 1 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 44 |
| レッスン | L617 | 4 | PASS | Lesson 617 クリア！ | ⭕20 / teacher_video:パート 29/29 / flashcards:なぞの カード 8 / tpr:めいれい 8 / phonics:ことば 4 / school_expressions:書きとり 1 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 39 |
| レッスン | L768 | 4 | PASS | Lesson 768 クリア！ | ⭕20 / teacher_video:パート 29/29 / flashcards:えさがし 4 ＋ カード 4 / tpr:エマせんせいが いったら 5 / phonics:ことば 4 / school_expressions:書きとり 1 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 49 |
| レッスン | L772 | 4 | PASS | Lesson 772 クリア！ | ⭕20 / teacher_video:パート 28/28 / flashcards:なぞの カード 8 / tpr:エマせんせいが いったら 5 / phonics:ことば 4 / school_expressions:書きとり 1 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 43 |
| レッスン | L846 | 5 | PASS | Lesson 846 クリア！ | ⭕22 / teacher_video:パート 29/29 / flashcards:カード 8 / tpr:めいれい 4 / phonics:ことば 3 / school_expressions:書きとり 1 / passage:しつもん 3 / pronunciation:ことば 4（⭐⭐⭐） / quiz:10 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 67 |
| レッスン | L876 | 5 | PASS | Lesson 876 クリア！ | ⭕22 / teacher_video:パート 29/29 / flashcards:カード 8 / tpr:めいれい 4 / phonics:ことば 4 / school_expressions:書きとり 1 / passage:しつもん 3 / pronunciation:ことば 4（⭐⭐⭐） / quiz:10 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 66 |
| レッスン | L901 | 5 | PASS | Lesson 901 クリア！ | ⭕22 / teacher_video:パート 30/30 / flashcards:カード 8 / tpr:めいれい 4 / phonics:ことば 4 / school_expressions:書きとり 1 / passage:しつもん 3 / pronunciation:ことば 4（⭐⭐⭐） / quiz:10 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 69 |
| レッスン | L908 | 5 | PASS | Lesson 908 クリア！ | ⭕22 / teacher_video:パート 30/30 / flashcards:カード 8 / tpr:めいれい 4 / phonics:ことば 4 / school_expressions:書きとり 1 / passage:しつもん 3 / pronunciation:ことば 4（⭐⭐⭐） / quiz:10 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 59 |
| レッスン | L961 | 5 | PASS | Lesson 961 クリア！ | ⭕22 / teacher_video:パート 30/30 / flashcards:カード 8 / tpr:めいれい 4 / phonics:ことば 3 / school_expressions:書きとり 1 / passage:しつもん 3 / pronunciation:ことば 4（⭐⭐⭐） / quiz:10 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 53 |
| レッスン | L992 | 5 | PASS | Lesson 992 クリア！ | ⭕22 / teacher_video:パート 29/29 / flashcards:カード 8 / tpr:めいれい 4 / phonics:ことば 4 / school_expressions:書きとり 1 / passage:しつもん 3 / pronunciation:ことば 4（⭐⭐⭐） / quiz:10 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 65 |
| レッスン | L1042 | 6 | PASS | Lesson 1042 クリア！ | ⭕22 / teacher_video:パート 26/26 / flashcards:カード 8 / tpr:めいれい 4 / phonics:ことば 3 / school_expressions:書きとり 1 / passage:しつもん 3 / pronunciation:ことば 4（⭐⭐⭐） / quiz:10 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 65 |
| レッスン | L1081 | 6 | PASS | Lesson 1081 クリア！ | ⭕22 / teacher_video:パート 25/25 / flashcards:カード 8 / tpr:めいれい 4 / phonics:ことば 3 / school_expressions:書きとり 1 / passage:しつもん 3 / pronunciation:ことば 4（⭐⭐⭐） / quiz:10 問 / speed_listening:12 問（3 ラウンド） / conversation:6 ターン | 71 |
| レッスン | L1103 | 6 | PASS | Lesson 1103 クリア！ | ⭕22 / teacher_video:パート 27/27 / flashcards:カード 8 / tpr:めいれい 4 / phonics:ことば 3 / school_expressions:書きとり 1 / passage:しつもん 3 / pronunciation:ことば 4（⭐⭐⭐） / quiz:10 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 63 |
| レッスン | L1169 | 6 | PASS | Lesson 1169 クリア！ | ⭕22 / teacher_video:パート 26/26 / flashcards:カード 8 / tpr:めいれい 4 / phonics:ことば 5 / school_expressions:書きとり 1 / passage:しつもん 3 / pronunciation:ことば 4（⭐⭐⭐） / quiz:10 問 / speed_listening:12 問（3 ラウンド） / conversation:6 ターン | 74 |
| まとめ | mini-151-155 | 1 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（meaning_choose 6・expression_choose 5・listen_choose 1・phonics_sound 2・tpr_reflex 1）・🔓 Lesson 156 がひらいた！ | 10 |
| まとめ | mini-766-770 | 4 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（expression_choose 6・meaning_choose 6・tpr_reflex 2・phonics_sound 1）・🔓 Lesson 771 がひらいた！ | 10 |
| まとめ | mini-901-905 | 5 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（expression_choose 4・spell 7・meaning_choose 2・tpr_reflex 1・phonics_sound 1）・🔓 Lesson 906 がひらいた！ | 8 |
| まとめ | mini-1081-1085 | 6 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（expression_choose 5・meaning_choose 5・spell 3・phonics_sound 1・listen_choose 1）・🔓 Lesson 1086 がひらいた！ | 9 |
