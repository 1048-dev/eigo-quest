# run19 QA: スマホで さいごまで あそぶ（scripts/qa-play.ts）

- 日時: 2026-12-16T05:26:00.536Z（8 分・ブラウザ 2 つ）
- ビルド: ふつうの next build（E2E なし・正解の しかけ なし）／ next start ／ 確認用 DB（5544）／ ANTHROPIC_API_KEY なし（かいわは 台本の エンジン）
- 画面: 390×844（スマホ・タッチ）／ おためしモード（レッスン・テスト ごとに あたらしい おためし学習者。それまでの きろくは DB に 入れる）
- ロボット: scripts/lib/e2eRobot.ts の playLesson ＋ scripts/lib/prodRobot.ts の lessonOracle / playTestProd。下の メニューは ロボットの ときだけ pointer-events: none
- テストの 子: 1・2年は 書けない（スペルは まちがえる・1・2年の ゲートに スペルが あれば 失敗）／ 3・4年も スペルは まちがえる（ゲートを スペルで きめない）／ 5・6年は ぜんぶ できる
- けっか: **ぜんぶ PASS**（レッスン 12/12・テスト 0/0）

| しゅるい | もの | 学年 | けっか | 画面の けっか | くわしく | 秒 |
|---|---|---|---|---|---|---|
| レッスン | L1 | 1 | PASS | Lesson 1 クリア！ | ⭕20 / teacher_video:パート 30/30 / flashcards:カード 8 / tpr:めいれい 8 / phonics:ことば 4 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:3 ターン | 50 |
| レッスン | L2 | 1 | PASS | Lesson 2 クリア！ | ⭕20 / teacher_video:パート 34/34 / flashcards:なぞの カード 7 / tpr:エマせんせいが いったら 4 / phonics:ことば 4 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:3 ターン | 54 |
| レッスン | L45 | 1 | PASS | Lesson 45 クリア！ | ⭕20 / teacher_video:パート 33/33 / flashcards:なぞの カード 8 / tpr:めいれい 8 / phonics:ことば 5 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:4 ターン | 41 |
| レッスン | L130 | 1 | PASS | Lesson 130 クリア！ | ⭕20 / teacher_video:パート 33/33 / flashcards:なぞの カード 8 / tpr:エマせんせいが いったら 5 / phonics:ことば 4 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:4 ターン | 46 |
| レッスン | L300 | 2 | PASS | Lesson 300 クリア！ | ⭕20 / teacher_video:パート 28/28 / flashcards:なぞの カード 8 / tpr:エマせんせいが いったら 5 / phonics:ことば 7 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:6 ターン | 43 |
| レッスン | L420 | 3 | PASS | Lesson 420 クリア！ | ⭕20 / teacher_video:パート 28/28 / flashcards:なぞの カード 8 / tpr:エマせんせいが いったら 5 / phonics:ことば 6 / school_expressions:書きとり 1 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:6 ターン | 43 |
| レッスン | L555 | 3 | PASS | Lesson 555 クリア！ | ⭕20 / teacher_video:パート 29/29 / flashcards:なぞの カード 8 / tpr:めいれい 8 / phonics:ことば 5 / school_expressions:書きとり 1 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:6 ターン | 39 |
| レッスン | L700 | 4 | PASS | Lesson 700 クリア！ | ⭕20 / teacher_video:パート 28/28 / flashcards:なぞの カード 8 / tpr:エマせんせいが いったら 5 / phonics:ことば 5 / school_expressions:書きとり 1 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:6 ターン | 43 |
| レッスン | L800 | 4 | PASS | Lesson 800 クリア！ | ⭕20 / teacher_video:パート 28/28 / flashcards:なぞの カード 8 / tpr:エマせんせいが いったら 5 / phonics:ことば 4 / school_expressions:書きとり 1 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:6 ターン | 44 |
| レッスン | L950 | 5 | PASS | Lesson 950 クリア！ | ⭕22 / teacher_video:パート 29/29 / flashcards:カード 8 / tpr:めいれい 4 / phonics:ことば 5 / school_expressions:書きとり 1 / passage:しつもん 3 / pronunciation:ことば 4（⭐⭐⭐） / quiz:10 問 / speed_listening:12 問（3 ラウンド） / conversation:6 ターン | 73 |
| レッスン | L1100 | 6 | PASS | Lesson 1100 クリア！ | ⭕22 / teacher_video:パート 28/28 / flashcards:カード 8 / tpr:めいれい 4 / phonics:ことば 4 / school_expressions:書きとり 1 / passage:しつもん 3 / pronunciation:ことば 4（⭐⭐⭐） / quiz:10 問 / speed_listening:12 問（3 ラウンド） / conversation:6 ターン | 75 |
| レッスン | L1150 | 6 | PASS | Lesson 1150 クリア！ | ⭕22 / teacher_video:パート 26/26 / flashcards:カード 8 / tpr:めいれい 4 / phonics:ことば 3 / school_expressions:書きとり 1 / passage:しつもん 3 / pronunciation:ことば 4（⭐⭐⭐） / quiz:10 問 / speed_listening:12 問（3 ラウンド） / conversation:6 ターン | 74 |
