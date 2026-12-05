# FINAL QA: 1,200 レッスン ぜんぶ と ぜんぶの テストを スマホで さいごまで あそぶ（scripts/qa-play.ts --all）

- 日時: 2026-12-05T09:01:11.645Z（4 分・ブラウザ 3 つ）・--resume（おなじ ビルドの まえの 回の PASS 7 こを のこし、のこりを この 回で あそんだ）
- ビルド: ふつうの next build（E2E なし・正解の しかけ なし）／ next start ／ 確認用 DB（5544）／ ANTHROPIC_API_KEY なし（かいわは 台本の エンジン）
- 画面: 390×844（スマホ・タッチ）／ おためしモード（レッスン・テスト ごとに あたらしい おためし学習者。それまでの きろくは DB に 入れる）
- ロボット: scripts/lib/e2eRobot.ts の playLesson ＋ scripts/lib/prodRobot.ts の lessonOracle / playTestProd。下の メニューは ロボットの ときだけ pointer-events: none
- テストの 子: 1・2年は 書けない（スペルは まちがえる・1・2年の ゲートに スペルが あれば 失敗）／ 3・4年も スペルは まちがえる（ゲートを スペルで きめない）／ 5・6年は ぜんぶ できる
- テスト: まとめ・ボス（ゲート）・アリーナ（ミックス。ごうかく と DB の ARENA きろく）・ふくしゅうクエスト（DAILY_CHECK）。--resume の ときは まえの 回の PASS も のこる
- けっか: **ぜんぶ PASS**（レッスン 3/3・テスト 7/7）

| しゅるい | もの | 学年 | けっか | 画面の けっか | くわしく | 秒 |
|---|---|---|---|---|---|---|
| レッスン | L1 | 1 | PASS | Lesson 1 クリア！ | ⭕20 / teacher_video:パート 30/30 / flashcards:カード 8 / tpr:めいれい 8 / phonics:ことば 4 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:3 ターン | 53 |
| レッスン | L401 | 3 | PASS | Lesson 401 クリア！ | ⭕20 / teacher_video:パート 29/29 / flashcards:カード 8 / tpr:めいれい 8 / phonics:ことば 4 / school_expressions:書きとり 1 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 59 |
| レッスン | L1200 | 6 | PASS | Lesson 1200 クリア！ | ⭕22 / teacher_video:パート 27/27 / flashcards:カード 8 / tpr:めいれい 4 / phonics:ことば 5 / school_expressions:書きとり 1 / passage:しつもん 3 / pronunciation:ことば 4（⭐⭐⭐） / quiz:10 問 / speed_listening:12 問（3 ラウンド） / conversation:6 ターン | 68 |
| ふくしゅう | check-1 | 1 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 6 問（meaning_choose 3・phonics_sound 2・expression_choose 1） | 7 |
| まとめ | mini-1-5 | 1 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（listen_choose 3・expression_choose 5・phonics_sound 2・meaning_choose 5）・🔓 Lesson 6 がひらいた！ | 7 |
| アリーナ | arena-1-30 | 1 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 60%） | 12 問（meaning_choose 3・listen_choose 2・speak 6・tpr_reflex 1） | 13 |
| ふくしゅう | check-450 | 3 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 6 問（phonics_sound 2・expression_choose 2・tpr_reflex 1・meaning_choose 1） | 7 |
| アリーナ | arena-1-600 | 3 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 60%） | 12 問（phonics_sound 3・tpr_reflex 3・expression_choose 1・speak 3・listen_choose 1・meaning_choose 1） | 14 |
| ボス | boss-1-1200 | 6 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 75%） | 30 問（spell 17・expression_choose 5・meaning_choose 6・listen_choose 2） | 11 |
| アリーナ | arena-1171-1200 | 6 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 60%） | 12 問（meaning_choose 3・speak 5・expression_choose 1・phonics_sound 3） | 14 |
