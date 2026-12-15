# run19 QA: スマホで さいごまで あそぶ（scripts/qa-play.ts）

- 日時: 2026-12-15T19:05:54.210Z（9 分・ブラウザ 2 つ）
- ビルド: ふつうの next build（E2E なし・正解の しかけ なし）／ next start ／ 確認用 DB（5544）／ ANTHROPIC_API_KEY なし（かいわは 台本の エンジン）
- 画面: 390×844（スマホ・タッチ）／ おためしモード（レッスン・テスト ごとに あたらしい おためし学習者。それまでの きろくは DB に 入れる）
- ロボット: scripts/lib/e2eRobot.ts の playLesson ＋ scripts/lib/prodRobot.ts の lessonOracle / playTestProd。下の メニューは ロボットの ときだけ pointer-events: none
- テストの 子: 1・2年は 書けない（スペルは まちがえる・1・2年の ゲートに スペルが あれば 失敗）／ 3・4年も スペルは まちがえる（ゲートを スペルで きめない）／ 5・6年は ぜんぶ できる
- けっか: **ぜんぶ PASS**（レッスン 18/18・テスト 7/7）

| しゅるい | もの | 学年 | けっか | 画面の けっか | くわしく | 秒 |
|---|---|---|---|---|---|---|
| レッスン | L1 | 1 | PASS | Lesson 1 クリア！ | ⭕20 / teacher_video:パート 30/30 / flashcards:カード 8 / tpr:めいれい 8 / phonics:ことば 4 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:3 ターン | 44 |
| レッスン | L15 | 1 | PASS | Lesson 15 クリア！ | ⭕20 / teacher_video:パート 31/31 / flashcards:なぞの カード 10 / tpr:めいれい 10 / phonics:ことば 5 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:3 ターン | 44 |
| レッスン | L16 | 1 | PASS | Lesson 16 クリア！ | ⭕20 / teacher_video:パート 30/30 / flashcards:カード 8 / tpr:エマせんせいが いったら 4 / phonics:ことば 4 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:3 ターン | 42 |
| レッスン | L28 | 1 | PASS | Lesson 28 クリア！ | ⭕20 / teacher_video:パート 31/31 / flashcards:えさがし 4 ＋ カード 4 / tpr:エマせんせいが いったら 4 / phonics:ことば 4 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:3 ターン | 48 |
| レッスン | L31 | 1 | PASS | Lesson 31 クリア！ | ⭕20 / teacher_video:パート 31/31 / flashcards:カード 7 / tpr:めいれい 6 / phonics:ことば 4 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:4 ターン | 37 |
| レッスン | L36 | 1 | PASS | Lesson 36 クリア！ | ⭕20 / teacher_video:パート 33/33 / flashcards:カード 8 / tpr:エマせんせいが いったら 4 / phonics:ことば 4 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:4 ターン | 41 |
| レッスン | L40 | 1 | PASS | Lesson 40 クリア！ | ⭕20 / teacher_video:パート 29/29 / flashcards:なぞの カード 7 / tpr:エマせんせいが いったら 4 / phonics:ことば 5 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:3 ターン | 41 |
| レッスン | L44 | 1 | PASS | Lesson 44 クリア！ | ⭕20 / teacher_video:パート 33/33 / flashcards:カード 9 / tpr:エマせんせいが いったら 5 / phonics:ことば 4 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:4 ターン | 42 |
| レッスン | L50 | 1 | PASS | Lesson 50 クリア！ | ⭕20 / teacher_video:パート 32/32 / flashcards:なぞの カード 8 / tpr:エマせんせいが いったら 5 / phonics:ことば 5 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:3 ターン | 42 |
| レッスン | L54 | 1 | PASS | Lesson 54 クリア！ | ⭕20 / teacher_video:パート 32/32 / flashcards:カード 8 / tpr:エマせんせいが いったら 4 / phonics:ことば 4 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:4 ターン | 41 |
| レッスン | L56 | 1 | PASS | Lesson 56 クリア！ | ⭕20 / teacher_video:パート 33/33 / flashcards:カード 9 / tpr:エマせんせいが いったら 5 / phonics:ことば 4 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:3 ターン | 42 |
| レッスン | L57 | 1 | PASS | Lesson 57 クリア！ | ⭕20 / teacher_video:パート 32/32 / flashcards:なぞの カード 8 / tpr:めいれい 6 / phonics:ことば 5 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:4 ターン | 38 |
| レッスン | L58 | 1 | PASS | Lesson 58 クリア！ | ⭕20 / teacher_video:パート 33/33 / flashcards:えさがし 6 ＋ カード 2 / tpr:エマせんせいが いったら 4 / phonics:ことば 5 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:3 ターン | 49 |
| レッスン | L59 | 1 | PASS | Lesson 59 クリア！ | ⭕20 / teacher_video:パート 34/34 / flashcards:カード 9 / tpr:めいれい 8 / phonics:ことば 4 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:4 ターン | 38 |
| レッスン | L60 | 1 | PASS | Lesson 60 クリア！ | ⭕20 / teacher_video:パート 29/29 / flashcards:なぞの カード 9 / tpr:エマせんせいが いったら 5 / phonics:ことば 6 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:4 ターン | 43 |
| レッスン | L120 | 1 | PASS | Lesson 120 クリア！ | ⭕20 / teacher_video:パート 29/29 / flashcards:なぞの カード 8 / tpr:エマせんせいが いったら 5 / phonics:ことば 6 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:4 ターン | 42 |
| レッスン | L819 | 5 | PASS | Lesson 819 クリア！ | ⭕22 / teacher_video:パート 29/29 / flashcards:カード 8 / tpr:めいれい 4 / phonics:ことば 4 / school_expressions:書きとり 1 / passage:しつもん 3 / pronunciation:ことば 4（⭐⭐⭐） / quiz:10 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 68 |
| レッスン | L1041 | 6 | PASS | Lesson 1041 クリア！ | ⭕22 / teacher_video:パート 25/25 / flashcards:カード 8 / tpr:めいれい 4 / phonics:ことば 3 / school_expressions:書きとり 1 / passage:しつもん 3 / pronunciation:ことば 4（⭐⭐⭐） / quiz:10 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 53 |
| アリーナ | arena-1-30 | 1 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 60%） | 12 問（expression_choose 2・phonics_sound 4・speak 4・tpr_reflex 1・meaning_choose 1） | 9 |
| ボス | boss-1-30 | 1 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 75%） | 30 問（meaning_choose 12・listen_choose 6・expression_choose 12）・🔓 Lesson 31 がひらいた！ | 16 |
| まとめ | mini-31-35 | 1 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（expression_choose 5・meaning_choose 4・phonics_sound 2・listen_choose 2・tpr_reflex 2）・🔓 Lesson 36 がひらいた！ | 11 |
| ふくしゅう | check-36 | 1 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 6 問（phonics_sound 2・listen_choose 3・expression_choose 1） | 8 |
| ふくしゅう | check-59 | 1 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 6 問（listen_choose 2・phonics_sound 2・expression_choose 2） | 7 |
| アリーナ | arena-31-60 | 1 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 60%） | 12 問（speak 3・listen_choose 2・phonics_sound 5・tpr_reflex 2） | 10 |
| ボス | boss-1-60 | 1 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 75%） | 30 問（expression_choose 16・listen_choose 7・meaning_choose 7）・🔓 Lesson 61 がひらいた！ | 18 |
