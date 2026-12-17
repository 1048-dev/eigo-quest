# run19 QA: スマホで さいごまで あそぶ（scripts/qa-play.ts）

- 日時: 2026-12-17T05:10:53.134Z（12 分・ブラウザ 2 つ）
- ビルド: ふつうの next build（E2E なし・正解の しかけ なし）／ next start ／ 確認用 DB（5544）／ ANTHROPIC_API_KEY なし（かいわは 台本の エンジン）
- 画面: 390×844（スマホ・タッチ）／ おためしモード（レッスン・テスト ごとに あたらしい おためし学習者。それまでの きろくは DB に 入れる）
- ロボット: scripts/lib/e2eRobot.ts の playLesson ＋ scripts/lib/prodRobot.ts の lessonOracle / playTestProd。下の メニューは ロボットの ときだけ pointer-events: none
- テストの 子: 1・2年は 書けない（スペルは まちがえる・1・2年の ゲートに スペルが あれば 失敗）／ 3・4年も スペルは まちがえる（ゲートを スペルで きめない）／ 5・6年は ぜんぶ できる
- けっか: **ぜんぶ PASS**（レッスン 16/16・テスト 4/4）

| しゅるい | もの | 学年 | けっか | 画面の けっか | くわしく | 秒 |
|---|---|---|---|---|---|---|
| レッスン | L12 | 1 | PASS | Lesson 12 クリア！ | ⭕20 / teacher_video:パート 31/31 / flashcards:なぞの カード 9 / tpr:エマせんせいが いったら 5 / phonics:ことば 4 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:3 ターン | 51 |
| レッスン | L30 | 1 | PASS | Lesson 30 クリア！ | ⭕20 / teacher_video:パート 30/30 / flashcards:なぞの カード 9 / tpr:エマせんせいが いったら 5 / phonics:ことば 6 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:4 ターン | 51 |
| レッスン | L42 | 1 | PASS | Lesson 42 クリア！ | ⭕20 / teacher_video:パート 31/31 / flashcards:なぞの カード 8 / tpr:エマせんせいが いったら 4 / phonics:ことば 4 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:4 ターン | 62 |
| レッスン | L82 | 1 | PASS | Lesson 82 クリア！ | ⭕20 / teacher_video:パート 35/35 / flashcards:なぞの カード 9 / tpr:エマせんせいが いったら 5 / phonics:ことば 4 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:3 ターン | 85 |
| レッスン | L337 | 2 | PASS | Lesson 337 クリア！ | ⭕20 / teacher_video:パート 29/29 / flashcards:なぞの カード 8 / tpr:めいれい 8 / phonics:ことば 4 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 45 |
| レッスン | L389 | 2 | PASS | Lesson 389 クリア！ | ⭕20 / teacher_video:パート 28/28 / flashcards:カード 8 / tpr:めいれい 8 / phonics:ことば 4 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 60 |
| レッスン | L408 | 3 | PASS | Lesson 408 クリア！ | ⭕20 / teacher_video:パート 29/29 / flashcards:えさがし 6 ＋ カード 2 / tpr:エマせんせいが いったら 5 / phonics:ことば 4 / school_expressions:書きとり 1 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 57 |
| レッスン | L442 | 3 | PASS | Lesson 442 クリア！ | ⭕20 / teacher_video:パート 29/29 / flashcards:なぞの カード 8 / tpr:エマせんせいが いったら 5 / phonics:ことば 4 / school_expressions:書きとり 1 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 57 |
| レッスン | L493 | 3 | PASS | Lesson 493 クリア！ | ⭕20 / teacher_video:パート 29/29 / flashcards:えさがし 4 ＋ カード 4 / tpr:めいれい 8 / phonics:ことば 4 / school_expressions:書きとり 1 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 60 |
| レッスン | L520 | 3 | PASS | Lesson 520 クリア！ | ⭕20 / teacher_video:パート 29/29 / flashcards:なぞの カード 8 / tpr:エマせんせいが いったら 5 / phonics:ことば 4 / school_expressions:書きとり 1 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:6 ターン | 85 |
| レッスン | L522 | 3 | PASS | Lesson 522 クリア！ | ⭕20 / teacher_video:パート 29/29 / flashcards:なぞの カード 8 / tpr:エマせんせいが いったら 5 / phonics:ことば 4 / school_expressions:書きとり 1 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 51 |
| レッスン | L643 | 4 | PASS | Lesson 643 クリア！ | ⭕20 / teacher_video:パート 29/29 / flashcards:えさがし 4 ＋ カード 4 / tpr:めいれい 8 / phonics:ことば 4 / school_expressions:書きとり 1 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 52 |
| レッスン | L896 | 5 | PASS | Lesson 896 クリア！ | ⭕22 / teacher_video:パート 29/29 / flashcards:カード 8 / tpr:めいれい 4 / phonics:ことば 6 / school_expressions:書きとり 1 / passage:しつもん 3 / pronunciation:ことば 4（⭐⭐⭐） / quiz:10 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 76 |
| レッスン | L918 | 5 | PASS | Lesson 918 クリア！ | ⭕22 / teacher_video:パート 29/29 / flashcards:カード 8 / tpr:めいれい 4 / phonics:ことば 4 / school_expressions:書きとり 1 / passage:しつもん 3 / pronunciation:ことば 4（⭐⭐⭐） / quiz:10 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 83 |
| レッスン | L964 | 5 | PASS | Lesson 964 クリア！ | ⭕22 / teacher_video:パート 26/26 / flashcards:カード 8 / tpr:めいれい 4 / phonics:ことば 3 / school_expressions:書きとり 1 / passage:しつもん 3 / pronunciation:ことば 4（⭐⭐⭐） / quiz:10 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 68 |
| レッスン | L1026 | 6 | PASS | Lesson 1026 クリア！ | ⭕22 / teacher_video:パート 28/28 / flashcards:カード 8 / tpr:めいれい 4 / phonics:ことば 3 / school_expressions:書きとり 1 / passage:しつもん 3 / pronunciation:ことば 4（⭐⭐⭐） / quiz:10 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 72 |
| まとめ | mini-1-5 | 1 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（listen_choose 4・meaning_choose 3・expression_choose 6・phonics_sound 2）・🔓 Lesson 6 がひらいた！ | 12 |
| ボス | boss-1-60 | 1 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 75%） | 30 問（meaning_choose 7・expression_choose 15・listen_choose 8）・🔓 Lesson 61 がひらいた！ | 18 |
| ふくしゅう | check-82 | 1 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 6 問（phonics_sound 2・meaning_choose 2・expression_choose 2） | 8 |
| アリーナ | arena-601-630 | 4 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 60%） | 12 問（phonics_sound 5・expression_choose 3・meaning_choose 1・speak 2・tpr_reflex 1） | 10 |
