# run19 QA: スマホで さいごまで あそぶ（scripts/qa-play.ts）

- 日時: 2026-12-16T21:54:25.766Z（8 分・ブラウザ 2 つ）
- ビルド: ふつうの next build（E2E なし・正解の しかけ なし）／ next start ／ 確認用 DB（5544）／ ANTHROPIC_API_KEY なし（かいわは 台本の エンジン）
- 画面: 390×844（スマホ・タッチ）／ おためしモード（レッスン・テスト ごとに あたらしい おためし学習者。それまでの きろくは DB に 入れる）
- ロボット: scripts/lib/e2eRobot.ts の playLesson ＋ scripts/lib/prodRobot.ts の lessonOracle / playTestProd。下の メニューは ロボットの ときだけ pointer-events: none
- テストの 子: 1・2年は 書けない（スペルは まちがえる・1・2年の ゲートに スペルが あれば 失敗）／ 3・4年も スペルは まちがえる（ゲートを スペルで きめない）／ 5・6年は ぜんぶ できる
- けっか: **ぜんぶ PASS**（レッスン 12/12・テスト 4/4）

| しゅるい | もの | 学年 | けっか | 画面の けっか | くわしく | 秒 |
|---|---|---|---|---|---|---|
| レッスン | L421 | 3 | PASS | Lesson 421 クリア！ | ⭕20 / teacher_video:パート 29/29 / flashcards:カード 8 / tpr:めいれい 8 / phonics:ことば 4 / school_expressions:書きとり 1 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 55 |
| レッスン | L552 | 3 | PASS | Lesson 552 クリア！ | ⭕20 / teacher_video:パート 29/29 / flashcards:なぞの カード 8 / tpr:エマせんせいが いったら 5 / phonics:ことば 4 / school_expressions:書きとり 1 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 61 |
| レッスン | L661 | 4 | PASS | Lesson 661 クリア！ | ⭕20 / teacher_video:パート 29/29 / flashcards:カード 8 / tpr:めいれい 8 / phonics:ことば 4 / school_expressions:書きとり 1 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 43 |
| レッスン | L769 | 4 | PASS | Lesson 769 クリア！ | ⭕20 / teacher_video:パート 28/28 / flashcards:カード 8 / tpr:めいれい 8 / phonics:ことば 4 / school_expressions:書きとり 1 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 42 |
| レッスン | L823 | 5 | PASS | Lesson 823 クリア！ | ⭕22 / teacher_video:パート 28/28 / flashcards:カード 8 / tpr:めいれい 4 / phonics:ことば 4 / school_expressions:書きとり 1 / passage:しつもん 3 / pronunciation:ことば 4（⭐⭐⭐） / quiz:10 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 74 |
| レッスン | L850 | 5 | PASS | Lesson 850 クリア！ | ⭕22 / teacher_video:パート 27/27 / flashcards:カード 8 / tpr:めいれい 4 / phonics:ことば 4 / school_expressions:書きとり 1 / passage:しつもん 3 / pronunciation:ことば 4（⭐⭐⭐） / quiz:10 問 / speed_listening:12 問（3 ラウンド） / conversation:6 ターン | 62 |
| レッスン | L978 | 5 | PASS | Lesson 978 クリア！ | ⭕22 / teacher_video:パート 28/28 / flashcards:カード 8 / tpr:めいれい 4 / phonics:ことば 3 / school_expressions:書きとり 1 / passage:しつもん 3 / pronunciation:ことば 4（⭐⭐⭐） / quiz:10 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 61 |
| レッスン | L1020 | 6 | PASS | Lesson 1020 クリア！ | ⭕22 / teacher_video:パート 27/27 / flashcards:カード 8 / tpr:めいれい 4 / phonics:ことば 5 / school_expressions:書きとり 1 / passage:しつもん 3 / pronunciation:ことば 4（⭐⭐⭐） / quiz:10 問 / speed_listening:12 問（3 ラウンド） / conversation:6 ターン | 66 |
| レッスン | L1104 | 6 | PASS | Lesson 1104 クリア！ | ⭕22 / teacher_video:パート 27/27 / flashcards:カード 8 / tpr:めいれい 4 / phonics:ことば 3 / school_expressions:書きとり 1 / passage:しつもん 3 / pronunciation:ことば 4（⭐⭐⭐） / quiz:10 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 73 |
| レッスン | L1129 | 6 | PASS | Lesson 1129 クリア！ | ⭕22 / teacher_video:パート 28/28 / flashcards:カード 8 / tpr:めいれい 4 / phonics:ことば 3 / school_expressions:書きとり 1 / passage:しつもん 3 / pronunciation:ことば 4（⭐⭐⭐） / quiz:10 問 / speed_listening:12 問（3 ラウンド） / conversation:6 ターン | 66 |
| レッスン | L1152 | 6 | PASS | Lesson 1152 クリア！ | ⭕22 / teacher_video:パート 27/27 / flashcards:カード 8 / tpr:めいれい 4 / phonics:ことば 3 / school_expressions:書きとり 1 / passage:しつもん 3 / pronunciation:ことば 4（⭐⭐⭐） / quiz:10 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 71 |
| レッスン | L1172 | 6 | PASS | Lesson 1172 クリア！ | ⭕22 / teacher_video:パート 28/28 / flashcards:カード 8 / tpr:めいれい 4 / phonics:ことば 3 / school_expressions:書きとり 1 / passage:しつもん 3 / pronunciation:ことば 4（⭐⭐⭐） / quiz:10 問 / speed_listening:12 問（3 ラウンド） / conversation:6 ターン | 46 |
| まとめ | mini-421-425 | 3 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（meaning_choose 6・tpr_reflex 3・expression_choose 5・phonics_sound 1）・🔓 Lesson 426 がひらいた！ | 10 |
| ボス | boss-1-780 | 4 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 75%） | 30 問（listen_choose 6・expression_choose 16・meaning_choose 8）・🔓 Lesson 781 がひらいた！ | 20 |
| まとめ | mini-1101-1105 | 6 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（spell 5・phonics_sound 2・expression_choose 4・meaning_choose 2・tpr_reflex 2）・🔓 Lesson 1106 がひらいた！ | 10 |
| ボス | boss-1-1140 | 6 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 75%） | 30 問（spell 14・expression_choose 9・listen_choose 3・meaning_choose 4）・🔓 Lesson 1141 がひらいた！ | 15 |
