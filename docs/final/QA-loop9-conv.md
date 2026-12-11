# run19 QA: スマホで さいごまで あそぶ（scripts/qa-play.ts）

- 日時: 2026-12-11T12:28:44.322Z（10 分・ブラウザ 3 つ）
- ビルド: ふつうの next build（E2E なし・正解の しかけ なし）／ next start ／ 確認用 DB（5544）／ ANTHROPIC_API_KEY なし（かいわは 台本の エンジン）
- 画面: 390×844（スマホ・タッチ）／ おためしモード（レッスン・テスト ごとに あたらしい おためし学習者。それまでの きろくは DB に 入れる）
- ロボット: scripts/lib/e2eRobot.ts の playLesson ＋ scripts/lib/prodRobot.ts の lessonOracle / playTestProd。下の メニューは ロボットの ときだけ pointer-events: none
- テストの 子: 1・2年は 書けない（スペルは まちがえる・1・2年の ゲートに スペルが あれば 失敗）／ 3・4年も スペルは まちがえる（ゲートを スペルで きめない）／ 5・6年は ぜんぶ できる
- けっか: **ぜんぶ PASS**（レッスン 6/6・テスト 0/0）

| しゅるい | もの | 学年 | けっか | 画面の けっか | くわしく | 秒 |
|---|---|---|---|---|---|---|
| レッスン | L1 | 1 | PASS | Lesson 1 クリア！ | ⭕20 / teacher_video:パート 30/30 / flashcards:カード 8 / tpr:めいれい 8 / phonics:ことば 4 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:3 ターン | 63 |
| レッスン | L2 | 1 | PASS | Lesson 2 クリア！ | ⭕20 / teacher_video:パート 34/34 / flashcards:なぞの カード 7 / tpr:エマせんせいが いったら 4 / phonics:ことば 4 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:3 ターン | 68 |
| レッスン | L5 | 1 | PASS | Lesson 5 クリア！ | ⭕20 / teacher_video:パート 36/36 / flashcards:なぞの カード 9 / tpr:めいれい 8 / phonics:ことば 5 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:3 ターン | 65 |
| レッスン | L30 | 1 | PASS | Lesson 30 クリア！ | ⭕20 / teacher_video:パート 30/30 / flashcards:なぞの カード 9 / tpr:エマせんせいが いったら 5 / phonics:ことば 6 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:4 ターン | 56 |
| レッスン | L60 | 1 | PASS | Lesson 60 クリア！ | ⭕20 / teacher_video:パート 29/29 / flashcards:なぞの カード 9 / tpr:エマせんせいが いったら 5 / phonics:ことば 6 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:4 ターン | 57 |
| レッスン | L150 | 1 | PASS | Lesson 150 クリア！ | ⭕20 / teacher_video:パート 32/32 / flashcards:なぞの カード 8 / tpr:エマせんせいが いったら 5 / phonics:ことば 6 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:4 ターン | 55 |
