# FINAL QA: 1,200 レッスン ぜんぶ と ぜんぶの テストを スマホで さいごまで あそぶ（scripts/qa-play.ts --all）

- 日時: 2026-12-05T09:05:20.602Z（18 分・ブラウザ 3 つ）・--resume（おなじ ビルドの まえの 回の PASS 10 こを のこし、のこりを この 回で あそんだ）
- ビルド: ふつうの next build（E2E なし・正解の しかけ なし）／ next start ／ 確認用 DB（5544）／ ANTHROPIC_API_KEY なし（かいわは 台本の エンジン）
- 画面: 390×844（スマホ・タッチ）／ おためしモード（レッスン・テスト ごとに あたらしい おためし学習者。それまでの きろくは DB に 入れる）
- ロボット: scripts/lib/e2eRobot.ts の playLesson ＋ scripts/lib/prodRobot.ts の lessonOracle / playTestProd。下の メニューは ロボットの ときだけ pointer-events: none
- テストの 子: 1・2年は 書けない（スペルは まちがえる・1・2年の ゲートに スペルが あれば 失敗）／ 3・4年も スペルは まちがえる（ゲートを スペルで きめない）／ 5・6年は ぜんぶ できる
- テスト: まとめ・ボス（ゲート）・アリーナ（ミックス。ごうかく と DB の ARENA きろく）・ふくしゅうクエスト（DAILY_CHECK）。--resume の ときは まえの 回の PASS も のこる
- けっか: **44 こ FAIL**（レッスン 57/101・テスト 7/7）

| しゅるい | もの | 学年 | けっか | 画面の けっか | くわしく | 秒 |
|---|---|---|---|---|---|---|
| レッスン | L1 | 1 | PASS | Lesson 1 クリア！ | ⭕20 / teacher_video:パート 30/30 / flashcards:カード 8 / tpr:めいれい 8 / phonics:ことば 4 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:3 ターン | 53 |
| レッスン | L2 | 1 | PASS | Lesson 2 クリア！ | ⭕20 / teacher_video:パート 34/34 / flashcards:カード 7 / tpr:めいれい 6 / phonics:ことば 4 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:3 ターン | 50 |
| レッスン | L3 | 1 | PASS | Lesson 3 クリア！ | ⭕20 / teacher_video:パート 34/34 / flashcards:カード 7 / tpr:めいれい 6 / phonics:ことば 4 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:3 ターン | 48 |
| レッスン | L4 | 1 | PASS | Lesson 4 クリア！ | ⭕20 / teacher_video:パート 34/34 / flashcards:カード 8 / tpr:めいれい 6 / phonics:ことば 4 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:3 ターン | 51 |
| レッスン | L5 | 1 | PASS | Lesson 5 クリア！ | ⭕20 / teacher_video:パート 36/36 / flashcards:カード 9 / tpr:めいれい 8 / phonics:ことば 5 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:3 ターン | 48 |
| レッスン | L6 | 1 | PASS | Lesson 6 クリア！ | ⭕20 / teacher_video:パート 33/33 / flashcards:カード 7 / tpr:めいれい 6 / phonics:ことば 4 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:3 ターン | 45 |
| レッスン | L7 | 1 | PASS | Lesson 7 クリア！ | ⭕20 / teacher_video:パート 35/35 / flashcards:カード 8 / tpr:めいれい 6 / phonics:ことば 4 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:3 ターン | 48 |
| レッスン | L8 | 1 | PASS | Lesson 8 クリア！ | ⭕20 / teacher_video:パート 34/34 / flashcards:カード 8 / tpr:めいれい 6 / phonics:ことば 4 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:3 ターン | 45 |
| レッスン | L9 | 1 | PASS | Lesson 9 クリア！ | ⭕20 / teacher_video:パート 34/34 / flashcards:カード 8 / tpr:めいれい 6 / phonics:ことば 4 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:3 ターン | 45 |
| レッスン | L10 | 1 | PASS | Lesson 10 クリア！ | ⭕20 / teacher_video:パート 34/34 / flashcards:カード 8 / tpr:めいれい 6 / phonics:ことば 5 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:3 ターン | 47 |
| レッスン | L11 | 1 | PASS | Lesson 11 クリア！ | ⭕20 / teacher_video:パート 35/35 / flashcards:カード 9 / tpr:めいれい 8 / phonics:ことば 4 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:3 ターン | 47 |
| レッスン | L12 | 1 | PASS | Lesson 12 クリア！ | ⭕20 / teacher_video:パート 31/31 / flashcards:カード 9 / tpr:めいれい 8 / phonics:ことば 4 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:3 ターン | 46 |
| レッスン | L13 | 1 | PASS | Lesson 13 クリア！ | ⭕20 / teacher_video:パート 29/29 / flashcards:カード 8 / tpr:めいれい 6 / phonics:ことば 4 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:3 ターン | 46 |
| レッスン | L14 | 1 | PASS | Lesson 14 クリア！ | ⭕20 / teacher_video:パート 30/30 / flashcards:カード 8 / tpr:めいれい 8 / phonics:ことば 4 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:3 ターン | 50 |
| レッスン | L15 | 1 | PASS | Lesson 15 クリア！ | ⭕20 / teacher_video:パート 31/31 / flashcards:カード 10 / tpr:めいれい 10 / phonics:ことば 5 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:3 ターン | 47 |
| レッスン | L16 | 1 | PASS | Lesson 16 クリア！ | ⭕20 / teacher_video:パート 30/30 / flashcards:カード 8 / tpr:めいれい 6 / phonics:ことば 4 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:3 ターン | 48 |
| レッスン | L17 | 1 | PASS | Lesson 17 クリア！ | ⭕20 / teacher_video:パート 32/32 / flashcards:カード 8 / tpr:めいれい 6 / phonics:ことば 4 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:3 ターン | 45 |
| レッスン | L18 | 1 | PASS | Lesson 18 クリア！ | ⭕20 / teacher_video:パート 31/31 / flashcards:カード 8 / tpr:めいれい 6 / phonics:ことば 4 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:3 ターン | 46 |
| レッスン | L19 | 1 | PASS | Lesson 19 クリア！ | ⭕20 / teacher_video:パート 32/32 / flashcards:カード 8 / tpr:めいれい 6 / phonics:ことば 4 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:3 ターン | 46 |
| レッスン | L20 | 1 | PASS | Lesson 20 クリア！ | ⭕20 / teacher_video:パート 30/30 / flashcards:カード 8 / tpr:めいれい 6 / phonics:ことば 5 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:4 ターン | 47 |
| レッスン | L21 | 1 | PASS | Lesson 21 クリア！ | ⭕20 / teacher_video:パート 31/31 / flashcards:カード 8 / tpr:めいれい 6 / phonics:ことば 4 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:3 ターン | 47 |
| レッスン | L22 | 1 | PASS | Lesson 22 クリア！ | ⭕20 / teacher_video:パート 32/32 / flashcards:カード 8 / tpr:めいれい 6 / phonics:ことば 4 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:3 ターン | 52 |
| レッスン | L23 | 1 | PASS | Lesson 23 クリア！ | ⭕20 / teacher_video:パート 32/32 / flashcards:カード 9 / tpr:めいれい 6 / phonics:ことば 4 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:3 ターン | 48 |
| レッスン | L24 | 1 | PASS | Lesson 24 クリア！ | ⭕20 / teacher_video:パート 32/32 / flashcards:カード 8 / tpr:めいれい 6 / phonics:ことば 4 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:3 ターン | 47 |
| レッスン | L25 | 1 | PASS | Lesson 25 クリア！ | ⭕20 / teacher_video:パート 32/32 / flashcards:カード 9 / tpr:めいれい 8 / phonics:ことば 5 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:3 ターン | 49 |
| レッスン | L26 | 1 | PASS | Lesson 26 クリア！ | ⭕20 / teacher_video:パート 32/32 / flashcards:カード 8 / tpr:めいれい 6 / phonics:ことば 4 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:4 ターン | 47 |
| レッスン | L27 | 1 | PASS | Lesson 27 クリア！ | ⭕20 / teacher_video:パート 30/30 / flashcards:カード 9 / tpr:めいれい 8 / phonics:ことば 4 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:3 ターン | 48 |
| レッスン | L28 | 1 | PASS | Lesson 28 クリア！ | ⭕20 / teacher_video:パート 31/31 / flashcards:カード 8 / tpr:めいれい 6 / phonics:ことば 4 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:3 ターン | 51 |
| レッスン | L29 | 1 | PASS | Lesson 29 クリア！ | ⭕20 / teacher_video:パート 30/30 / flashcards:カード 8 / tpr:めいれい 6 / phonics:ことば 4 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:4 ターン | 45 |
| レッスン | L30 | 1 | PASS | Lesson 30 クリア！ | ⭕20 / teacher_video:パート 30/30 / flashcards:カード 9 / tpr:めいれい 8 / phonics:ことば 6 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:4 ターン | 50 |
| レッスン | L31 | 1 | PASS | Lesson 31 クリア！ | ⭕20 / teacher_video:パート 31/31 / flashcards:カード 7 / tpr:めいれい 6 / phonics:ことば 4 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:4 ターン | 44 |
| レッスン | L32 | 1 | PASS | Lesson 32 クリア！ | ⭕20 / teacher_video:パート 30/30 / flashcards:カード 7 / tpr:めいれい 6 / phonics:ことば 4 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:4 ターン | 48 |
| レッスン | L33 | 1 | PASS | Lesson 33 クリア！ | ⭕20 / teacher_video:パート 34/34 / flashcards:カード 9 / tpr:めいれい 8 / phonics:ことば 4 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:4 ターン | 48 |
| レッスン | L34 | 1 | PASS | Lesson 34 クリア！ | ⭕20 / teacher_video:パート 32/32 / flashcards:カード 8 / tpr:めいれい 6 / phonics:ことば 5 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:3 ターン | 46 |
| レッスン | L35 | 1 | PASS | Lesson 35 クリア！ | ⭕20 / teacher_video:パート 28/28 / flashcards:カード 8 / tpr:めいれい 8 / phonics:ことば 5 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:4 ターン | 48 |
| レッスン | L36 | 1 | PASS | Lesson 36 クリア！ | ⭕20 / teacher_video:パート 33/33 / flashcards:カード 8 / tpr:めいれい 6 / phonics:ことば 4 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:4 ターン | 46 |
| レッスン | L37 | 1 | PASS | Lesson 37 クリア！ | ⭕20 / teacher_video:パート 32/32 / flashcards:カード 8 / tpr:めいれい 6 / phonics:ことば 4 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:4 ターン | 45 |
| レッスン | L38 | 1 | PASS | Lesson 38 クリア！ | ⭕20 / teacher_video:パート 31/31 / flashcards:カード 8 / tpr:めいれい 6 / phonics:ことば 4 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:4 ターン | 48 |
| レッスン | L39 | 1 | PASS | Lesson 39 クリア！ | ⭕20 / teacher_video:パート 32/32 / flashcards:カード 8 / tpr:めいれい 6 / phonics:ことば 4 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:4 ターン | 48 |
| レッスン | L40 | 1 | PASS | Lesson 40 クリア！ | ⭕20 / teacher_video:パート 29/29 / flashcards:カード 7 / tpr:めいれい 6 / phonics:ことば 5 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:3 ターン | 48 |
| レッスン | L41 | 1 | PASS | Lesson 41 クリア！ | ⭕20 / teacher_video:パート 32/32 / flashcards:カード 8 / tpr:めいれい 6 / phonics:ことば 4 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:4 ターン | 45 |
| レッスン | L42 | 1 | PASS | Lesson 42 クリア！ | ⭕20 / teacher_video:パート 31/31 / flashcards:カード 8 / tpr:めいれい 6 / phonics:ことば 4 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:4 ターン | 46 |
| レッスン | L43 | 1 | PASS | Lesson 43 クリア！ | ⭕20 / teacher_video:パート 32/32 / flashcards:カード 8 / tpr:めいれい 6 / phonics:ことば 4 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:3 ターン | 45 |
| レッスン | L44 | 1 | PASS | Lesson 44 クリア！ | ⭕20 / teacher_video:パート 33/33 / flashcards:カード 9 / tpr:めいれい 8 / phonics:ことば 4 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:4 ターン | 50 |
| レッスン | L45 | 1 | PASS | Lesson 45 クリア！ | ⭕20 / teacher_video:パート 33/33 / flashcards:カード 8 / tpr:めいれい 8 / phonics:ことば 5 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:4 ターン | 47 |
| レッスン | L46 | 1 | PASS | Lesson 46 クリア！ | ⭕20 / teacher_video:パート 31/31 / flashcards:カード 8 / tpr:めいれい 6 / phonics:ことば 4 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:3 ターン | 49 |
| レッスン | L47 | 1 | PASS | Lesson 47 クリア！ | ⭕20 / teacher_video:パート 33/33 / flashcards:カード 8 / tpr:めいれい 6 / phonics:ことば 4 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:4 ターン | 45 |
| レッスン | L48 | 1 | PASS | Lesson 48 クリア！ | ⭕20 / teacher_video:パート 33/33 / flashcards:カード 8 / tpr:めいれい 6 / phonics:ことば 5 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:4 ターン | 47 |
| レッスン | L49 | 1 | PASS | Lesson 49 クリア！ | ⭕20 / teacher_video:パート 34/34 / flashcards:カード 9 / tpr:めいれい 8 / phonics:ことば 5 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:4 ターン | 49 |
| レッスン | L50 | 1 | PASS | Lesson 50 クリア！ | ⭕20 / teacher_video:パート 32/32 / flashcards:カード 8 / tpr:めいれい 8 / phonics:ことば 5 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:3 ターン | 47 |
| レッスン | L51 | 1 | PASS | Lesson 51 クリア！ | ⭕20 / teacher_video:パート 29/29 / flashcards:カード 8 / tpr:めいれい 6 / phonics:ことば 4 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:3 ターン | 49 |
| レッスン | L52 | 1 | PASS | Lesson 52 クリア！ | ⭕20 / teacher_video:パート 33/33 / flashcards:カード 9 / tpr:めいれい 8 / phonics:ことば 5 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:3 ターン | 50 |
| レッスン | L53 | 1 | PASS | Lesson 53 クリア！ | ⭕20 / teacher_video:パート 32/32 / flashcards:カード 9 / tpr:めいれい 8 / phonics:ことば 4 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:3 ターン | 51 |
| レッスン | L54 | 1 | **FAIL** |  | ❗とちゅうで 止まった: elementHandle.waitForElementState: Target page, context or browser has been closed / [2m    - retrying wait for hidden action[22m / [2m      - waiting 100ms[22m / [2m  - retrying wait for hidden action[22m / [2m    - waiting 500ms[22m 📷 .tmp/qa-final/fail-L54.png | 44 |
| レッスン | L55 | 1 | **FAIL** |  | ❗とちゅうで 止まった: elementHandle.waitForElementState: Target page, context or browser has been closed / [2m    - retrying wait for hidden action[22m / [2m    - waiting 20ms[22m / [2m    - retrying wait for hidden action[22m / [2m      - waiting 100ms[22m 📷 .tmp/qa-final/fail-L55.png | 36 |
| レッスン | L56 | 1 | **FAIL** |  | ❗とちゅうで 止まった: おためしで あそぶ → マップに 行けない: page.goto: Target page, context or browser has been closed / [2m  - navigating to "http://localhost:3460/welcome", waiting until "domcontentloaded"[22m 📷 .tmp/qa-final/fail-trial-1796462560864.png | 0 |
| レッスン | L57 | 1 | **FAIL** |  | ❗とちゅうで 止まった: locator.click: Target page, context or browser has been closed / <launching> C:\Users\EMICLE\AppData\Local\ms-playwright\chromium_headless_shell-1255\chrome-headless-shell-win64\chrome-headless-shell.exe --disable-field-trial-config --disable-background-networking --disable-background-timer-throttling --disable-backgrounding-occluded-windows --disable-back-forward-cache --disable-breakpad --disable-component-extensions-with-background-pages --disable-component-update --no-default-browser-check --disable-default-apps --disable-dev-shm-usage --disable-edgeupdater --disable-extensions --disable-features=AvoidUnnecessaryBeforeUnloadCheckSync,DestroyProfileOnBrowserClose,HttpsUpgrades,HttpsFirstBalancedModeAutoEnable,LensOverlay,MediaRouter,PaintHolding,ThirdPartyStoragePartitioning,AvoidCorsURLLoaderRestartOnRedirect,TcpPortRandomizationWin,OptimizationHints,NetworkTimeServiceQu | 14 |
| レッスン | L58 | 1 | **FAIL** |  | ❗とちゅうで 止まった: locator.click: Target page, context or browser has been closed / [2m    - waiting for element to be visible, enabled and stable[22m / [2m    - element is visible, enabled and stable[22m / [2m    - scrolling into view if needed[22m / [2m    - done scrolling[22m 📷 .tmp/qa-final/fail-L58.png | 14 |
| レッスン | L59 | 1 | **FAIL** |  | ❗とちゅうで 止まった: locator.textContent: Target page, context or browser has been closed / <launching> C:\Users\EMICLE\AppData\Local\ms-playwright\chromium_headless_shell-1255\chrome-headless-shell-win64\chrome-headless-shell.exe --disable-field-trial-config --disable-background-networking --disable-background-timer-throttling --disable-backgrounding-occluded-windows --disable-back-forward-cache --disable-breakpad --disable-component-extensions-with-background-pages --disable-component-update --no-default-browser-check --disable-default-apps --disable-dev-shm-usage --disable-edgeupdater --disable-extensions --disable-features=AvoidUnnecessaryBeforeUnloadCheckSync,DestroyProfileOnBrowserClose,HttpsUpgrades,HttpsFirstBalancedModeAutoEnable,LensOverlay,MediaRouter,PaintHolding,ThirdPartyStoragePartitioning,AvoidCorsURLLoaderRestartOnRedirect,TcpPortRandomizationWin,OptimizationHints,NetworkTimeSer | 14 |
| レッスン | L61 | 1 | PASS | Lesson 61 クリア！ | ⭕20 / teacher_video:パート 33/33 / flashcards:カード 8 / tpr:めいれい 8 / phonics:ことば 4 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:3 ターン | 52 |
| レッスン | L62 | 1 | PASS | Lesson 62 クリア！ | ⭕20 / teacher_video:パート 32/32 / flashcards:カード 8 / tpr:めいれい 8 / phonics:ことば 4 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:3 ターン | 50 |
| レッスン | L63 | 1 | **FAIL** |  | ❗とちゅうで 止まった: browserContext.newPage: Target crashed | 0 |
| レッスン | L64 | 1 | **FAIL** |  | ❗とちゅうで 止まった: browserContext.newPage: Target crashed | 0 |
| レッスン | L65 | 1 | **FAIL** |  | ❗とちゅうで 止まった: browserContext.newPage: Target crashed | 0 |
| レッスン | L66 | 1 | **FAIL** |  | ❗とちゅうで 止まった: browserContext.newPage: Target crashed | 0 |
| レッスン | L67 | 1 | **FAIL** |  | ❗とちゅうで 止まった: browserContext.newPage: Target crashed | 0 |
| レッスン | L68 | 1 | **FAIL** |  | ❗とちゅうで 止まった: browserContext.newPage: Target crashed | 0 |
| レッスン | L69 | 1 | **FAIL** |  | ❗とちゅうで 止まった: browserContext.newPage: Target crashed | 0 |
| レッスン | L70 | 1 | **FAIL** |  | ❗とちゅうで 止まった: browserContext.newPage: Target crashed | 0 |
| レッスン | L71 | 1 | **FAIL** |  | ❗とちゅうで 止まった: browserContext.newPage: Target crashed | 0 |
| レッスン | L72 | 1 | **FAIL** |  | ❗とちゅうで 止まった: browserContext.newPage: Target crashed | 0 |
| レッスン | L73 | 1 | **FAIL** |  | ❗とちゅうで 止まった: browserContext.newPage: Target crashed | 0 |
| レッスン | L74 | 1 | **FAIL** |  | ❗とちゅうで 止まった: browserContext.newPage: Target crashed | 0 |
| レッスン | L75 | 1 | **FAIL** |  | ❗とちゅうで 止まった: browserContext.newPage: Target crashed | 0 |
| レッスン | L76 | 1 | **FAIL** |  | ❗とちゅうで 止まった: browserContext.newPage: Target crashed | 0 |
| レッスン | L77 | 1 | **FAIL** |  | ❗とちゅうで 止まった: browserContext.newPage: Target crashed | 0 |
| レッスン | L78 | 1 | **FAIL** |  | ❗とちゅうで 止まった: browserContext.newPage: Target crashed | 0 |
| レッスン | L79 | 1 | **FAIL** |  | ❗とちゅうで 止まった: browserContext.newPage: Target crashed | 0 |
| レッスン | L80 | 1 | **FAIL** |  | ❗とちゅうで 止まった: browserContext.newPage: Target crashed | 0 |
| レッスン | L81 | 1 | **FAIL** |  | ❗とちゅうで 止まった: browserContext.newPage: Target crashed | 0 |
| レッスン | L82 | 1 | **FAIL** |  | ❗とちゅうで 止まった: browserContext.newPage: Target crashed | 0 |
| レッスン | L83 | 1 | **FAIL** |  | ❗とちゅうで 止まった: browserContext.newPage: Target crashed | 0 |
| レッスン | L84 | 1 | **FAIL** |  | ❗とちゅうで 止まった: browserContext.newPage: Target crashed | 0 |
| レッスン | L85 | 1 | **FAIL** |  | ❗とちゅうで 止まった: browserContext.newPage: Target crashed | 0 |
| レッスン | L86 | 1 | **FAIL** |  | ❗とちゅうで 止まった: browserContext.newPage: Target crashed | 0 |
| レッスン | L87 | 1 | **FAIL** |  | ❗とちゅうで 止まった: browserContext.newPage: Target crashed | 0 |
| レッスン | L88 | 1 | **FAIL** |  | ❗とちゅうで 止まった: browserContext.newPage: Target crashed | 0 |
| レッスン | L89 | 1 | **FAIL** |  | ❗とちゅうで 止まった: browserContext.newPage: Target crashed | 0 |
| レッスン | L90 | 1 | **FAIL** |  | ❗とちゅうで 止まった: browserContext.newPage: Target crashed | 0 |
| レッスン | L91 | 1 | **FAIL** |  | ❗とちゅうで 止まった: browserContext.newPage: Target crashed | 0 |
| レッスン | L92 | 1 | **FAIL** |  | ❗とちゅうで 止まった: browserContext.newPage: Target crashed | 0 |
| レッスン | L93 | 1 | **FAIL** |  | ❗とちゅうで 止まった: browserContext.newPage: Target crashed | 0 |
| レッスン | L94 | 1 | **FAIL** |  | ❗とちゅうで 止まった: browserContext.newPage: Target crashed | 0 |
| レッスン | L95 | 1 | **FAIL** |  | ❗とちゅうで 止まった: browserContext.newPage: Target crashed | 0 |
| レッスン | L96 | 1 | **FAIL** |  | ❗とちゅうで 止まった: browserContext.newPage: Target crashed | 0 |
| レッスン | L97 | 1 | **FAIL** |  | ❗とちゅうで 止まった: browserContext.newPage: Target crashed | 0 |
| レッスン | L99 | 1 | **FAIL** |  | ❗とちゅうで 止まった: browserContext.newPage: Target crashed | 0 |
| レッスン | L100 | 1 | **FAIL** |  | ❗とちゅうで 止まった: browserContext.newPage: Target crashed | 0 |
| レッスン | L101 | 1 | **FAIL** |  | ❗とちゅうで 止まった: browserContext.newPage: Target crashed | 0 |
| レッスン | L401 | 3 | PASS | Lesson 401 クリア！ | ⭕20 / teacher_video:パート 29/29 / flashcards:カード 8 / tpr:めいれい 8 / phonics:ことば 4 / school_expressions:書きとり 1 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 59 |
| レッスン | L1200 | 6 | PASS | Lesson 1200 クリア！ | ⭕22 / teacher_video:パート 27/27 / flashcards:カード 8 / tpr:めいれい 4 / phonics:ことば 5 / school_expressions:書きとり 1 / passage:しつもん 3 / pronunciation:ことば 4（⭐⭐⭐） / quiz:10 問 / speed_listening:12 問（3 ラウンド） / conversation:6 ターン | 68 |
| ふくしゅう | check-1 | 1 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 6 問（meaning_choose 3・phonics_sound 2・expression_choose 1） | 7 |
| まとめ | mini-1-5 | 1 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（listen_choose 3・expression_choose 5・phonics_sound 2・meaning_choose 5）・🔓 Lesson 6 がひらいた！ | 7 |
| アリーナ | arena-1-30 | 1 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 60%） | 12 問（meaning_choose 3・listen_choose 2・speak 6・tpr_reflex 1） | 13 |
| ふくしゅう | check-450 | 3 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 6 問（phonics_sound 2・expression_choose 2・tpr_reflex 1・meaning_choose 1） | 7 |
| アリーナ | arena-1-600 | 3 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 60%） | 12 問（phonics_sound 3・tpr_reflex 3・expression_choose 1・speak 3・listen_choose 1・meaning_choose 1） | 14 |
| ボス | boss-1-1200 | 6 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 75%） | 30 問（spell 17・expression_choose 5・meaning_choose 6・listen_choose 2） | 11 |
| アリーナ | arena-1171-1200 | 6 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 60%） | 12 問（meaning_choose 3・speak 5・expression_choose 1・phonics_sound 3） | 14 |
