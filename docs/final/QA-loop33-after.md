# run19 QA: スマホで さいごまで あそぶ（scripts/qa-play.ts）

- 日時: 2026-12-16T14:21:59.593Z（7 分・ブラウザ 2 つ）
- ビルド: ふつうの next build（E2E なし・正解の しかけ なし）／ next start ／ 確認用 DB（5544）／ ANTHROPIC_API_KEY なし（かいわは 台本の エンジン）
- 画面: 390×844（スマホ・タッチ）／ おためしモード（レッスン・テスト ごとに あたらしい おためし学習者。それまでの きろくは DB に 入れる）
- ロボット: scripts/lib/e2eRobot.ts の playLesson ＋ scripts/lib/prodRobot.ts の lessonOracle / playTestProd。下の メニューは ロボットの ときだけ pointer-events: none
- テストの 子: 1・2年は 書けない（スペルは まちがえる・1・2年の ゲートに スペルが あれば 失敗）／ 3・4年も スペルは まちがえる（ゲートを スペルで きめない）／ 5・6年は ぜんぶ できる
- けっか: **ぜんぶ PASS**（レッスン 10/10・テスト 6/6）

| しゅるい | もの | 学年 | けっか | 画面の けっか | くわしく | 秒 |
|---|---|---|---|---|---|---|
| レッスン | L8 | 1 | PASS | Lesson 8 クリア！ | ⭕20 / teacher_video:パート 34/34 / flashcards:えさがし 5 ＋ カード 3 / tpr:エマせんせいが いったら 4 / phonics:ことば 4 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:3 ターン | 65 |
| レッスン | L12 | 1 | PASS | Lesson 12 クリア！ | ⭕20 / teacher_video:パート 31/31 / flashcards:なぞの カード 9 / tpr:エマせんせいが いったら 5 / phonics:ことば 4 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:3 ターン | 44 |
| レッスン | L37 | 1 | PASS | Lesson 37 クリア！ | ⭕20 / teacher_video:パート 32/32 / flashcards:なぞの カード 8 / tpr:めいれい 6 / phonics:ことば 4 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:4 ターン | 55 |
| レッスン | L55 | 1 | PASS | Lesson 55 クリア！ | ⭕20 / teacher_video:パート 31/31 / flashcards:なぞの カード 8 / tpr:めいれい 8 / phonics:ことば 5 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:4 ターン | 38 |
| レッスン | L76 | 1 | PASS | Lesson 76 クリア！ | ⭕20 / teacher_video:パート 30/30 / flashcards:カード 8 / tpr:エマせんせいが いったら 5 / phonics:ことば 4 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:4 ターン | 43 |
| レッスン | L82 | 1 | PASS | Lesson 82 クリア！ | ⭕20 / teacher_video:パート 35/35 / flashcards:なぞの カード 9 / tpr:エマせんせいが いったら 5 / phonics:ことば 4 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:3 ターン | 44 |
| レッスン | L86 | 1 | PASS | Lesson 86 クリア！ | ⭕20 / teacher_video:パート 32/32 / flashcards:カード 8 / tpr:エマせんせいが いったら 5 / phonics:ことば 6 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:4 ターン | 44 |
| レッスン | L170 | 1 | PASS | Lesson 170 クリア！ | ⭕20 / teacher_video:パート 31/31 / flashcards:なぞの カード 8 / tpr:エマせんせいが いったら 5 / phonics:ことば 4 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:4 ターン | 43 |
| レッスン | L533 | 3 | PASS | Lesson 533 クリア！ | ⭕20 / teacher_video:パート 27/27 / flashcards:えさがし 5 ＋ カード 3 / tpr:めいれい 8 / phonics:ことば 4 / school_expressions:書きとり 1 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 47 |
| レッスン | L901 | 5 | PASS | Lesson 901 クリア！ | ⭕22 / teacher_video:パート 30/30 / flashcards:カード 8 / tpr:めいれい 4 / phonics:ことば 4 / school_expressions:書きとり 1 / passage:しつもん 3 / pronunciation:ことば 4（⭐⭐⭐） / quiz:10 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 68 |
| まとめ | mini-1-5 | 1 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（meaning_choose 5・expression_choose 8・phonics_sound 1・tpr_reflex 1）・🔓 Lesson 6 がひらいた！ | 10 |
| ボス | boss-1-30 | 1 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 75%） | 30 問（expression_choose 13・meaning_choose 7・listen_choose 10）・🔓 Lesson 31 がひらいた！ | 18 |
| まとめ | mini-36-40 | 1 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（expression_choose 6・tpr_reflex 1・meaning_choose 6・phonics_sound 2）・🔓 Lesson 41 がひらいた！ | 10 |
| まとめ | mini-81-85 | 1 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（listen_choose 3・expression_choose 6・tpr_reflex 2・meaning_choose 2・phonics_sound 2）・🔓 Lesson 86 がひらいた！ | 10 |
| ボス | boss-1-90 | 1 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 75%） | 30 問（listen_choose 9・expression_choose 15・meaning_choose 6）・🔓 Lesson 91 がひらいた！ | 17 |
| まとめ | mini-601-605 | 4 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（meaning_choose 3・phonics_sound 2・expression_choose 5・listen_choose 2・tpr_reflex 3）・🔓 Lesson 606 がひらいた！ | 11 |
