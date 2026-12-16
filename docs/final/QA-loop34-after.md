# run19 QA: スマホで さいごまで あそぶ（scripts/qa-play.ts）

- 日時: 2026-12-16T19:02:40.875Z（7 分・ブラウザ 2 つ）
- ビルド: ふつうの next build（E2E なし・正解の しかけ なし）／ next start ／ 確認用 DB（5544）／ ANTHROPIC_API_KEY なし（かいわは 台本の エンジン）
- 画面: 390×844（スマホ・タッチ）／ おためしモード（レッスン・テスト ごとに あたらしい おためし学習者。それまでの きろくは DB に 入れる）
- ロボット: scripts/lib/e2eRobot.ts の playLesson ＋ scripts/lib/prodRobot.ts の lessonOracle / playTestProd。下の メニューは ロボットの ときだけ pointer-events: none
- テストの 子: 1・2年は 書けない（スペルは まちがえる・1・2年の ゲートに スペルが あれば 失敗）／ 3・4年も スペルは まちがえる（ゲートを スペルで きめない）／ 5・6年は ぜんぶ できる
- けっか: **ぜんぶ PASS**（レッスン 12/12・テスト 4/4）

| しゅるい | もの | 学年 | けっか | 画面の けっか | くわしく | 秒 |
|---|---|---|---|---|---|---|
| レッスン | L66 | 1 | PASS | Lesson 66 クリア！ | ⭕20 / teacher_video:パート 33/33 / flashcards:カード 8 / tpr:エマせんせいが いったら 5 / phonics:ことば 4 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:3 ターン | 62 |
| レッスン | L173 | 1 | PASS | Lesson 173 クリア！ | ⭕20 / teacher_video:パート 34/34 / flashcards:えさがし 4 ＋ カード 4 / tpr:めいれい 8 / phonics:ことば 4 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:4 ターン | 62 |
| レッスン | L205 | 2 | PASS | Lesson 205 クリア！ | ⭕20 / teacher_video:パート 29/29 / flashcards:なぞの カード 8 / tpr:めいれい 8 / phonics:ことば 4 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 42 |
| レッスン | L230 | 2 | PASS | Lesson 230 クリア！ | ⭕20 / teacher_video:パート 29/29 / flashcards:なぞの カード 8 / tpr:エマせんせいが いったら 5 / phonics:ことば 4 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 48 |
| レッスン | L255 | 2 | PASS | Lesson 255 クリア！ | ⭕20 / teacher_video:パート 29/29 / flashcards:なぞの カード 8 / tpr:めいれい 8 / phonics:ことば 4 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 41 |
| レッスン | L311 | 2 | PASS | Lesson 311 クリア！ | ⭕20 / teacher_video:パート 29/29 / flashcards:カード 8 / tpr:めいれい 8 / phonics:ことば 4 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 41 |
| レッスン | L404 | 3 | PASS | Lesson 404 クリア！ | ⭕20 / teacher_video:パート 29/29 / flashcards:カード 8 / tpr:エマせんせいが いったら 5 / phonics:ことば 4 / school_expressions:書きとり 1 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 46 |
| レッスン | L432 | 3 | PASS | Lesson 432 クリア！ | ⭕20 / teacher_video:パート 28/28 / flashcards:なぞの カード 8 / tpr:エマせんせいが いったら 5 / phonics:ことば 4 / school_expressions:書きとり 1 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 44 |
| レッスン | L564 | 3 | PASS | Lesson 564 クリア！ | ⭕20 / teacher_video:パート 29/29 / flashcards:カード 8 / tpr:エマせんせいが いったら 5 / phonics:ことば 4 / school_expressions:書きとり 1 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 44 |
| レッスン | L646 | 4 | PASS | Lesson 646 クリア！ | ⭕20 / teacher_video:パート 29/29 / flashcards:カード 8 / tpr:エマせんせいが いったら 5 / phonics:ことば 3 / school_expressions:書きとり 1 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 45 |
| レッスン | L831 | 5 | PASS | Lesson 831 クリア！ | ⭕22 / teacher_video:パート 27/27 / flashcards:カード 8 / tpr:めいれい 4 / phonics:ことば 4 / school_expressions:書きとり 1 / passage:しつもん 3 / pronunciation:ことば 4（⭐⭐⭐） / quiz:10 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 55 |
| レッスン | L993 | 5 | PASS | Lesson 993 クリア！ | ⭕22 / teacher_video:パート 29/29 / flashcards:カード 8 / tpr:めいれい 4 / phonics:ことば 4 / school_expressions:書きとり 1 / passage:しつもん 3 / pronunciation:ことば 4（⭐⭐⭐） / quiz:10 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 71 |
| まとめ | mini-201-205 | 2 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（listen_choose 4・expression_choose 6・tpr_reflex 1・meaning_choose 4）・🔓 Lesson 206 がひらいた！ | 10 |
| まとめ | mini-221-225 | 2 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（expression_choose 5・listen_choose 3・meaning_choose 4・phonics_sound 3）・🔓 Lesson 226 がひらいた！ | 10 |
| まとめ | mini-436-440 | 3 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（expression_choose 5・listen_choose 2・meaning_choose 4・phonics_sound 2・tpr_reflex 2）・🔓 Lesson 441 がひらいた！ | 11 |
| まとめ | mini-821-825 | 5 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（meaning_choose 3・phonics_sound 4・spell 4・listen_choose 1・expression_choose 3）・🔓 Lesson 826 がひらいた！ | 10 |
