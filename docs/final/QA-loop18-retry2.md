# run19 QA: スマホで さいごまで あそぶ（scripts/qa-play.ts）

- 日時: 2026-12-14T05:55:02.187Z（3 分・ブラウザ 1 つ）
- ビルド: ふつうの next build（E2E なし・正解の しかけ なし）／ next start ／ 確認用 DB（5544）／ ANTHROPIC_API_KEY なし（かいわは 台本の エンジン）
- 画面: 390×844（スマホ・タッチ）／ おためしモード（レッスン・テスト ごとに あたらしい おためし学習者。それまでの きろくは DB に 入れる）
- ロボット: scripts/lib/e2eRobot.ts の playLesson ＋ scripts/lib/prodRobot.ts の lessonOracle / playTestProd。下の メニューは ロボットの ときだけ pointer-events: none
- テストの 子: 1・2年は 書けない（スペルは まちがえる・1・2年の ゲートに スペルが あれば 失敗）／ 3・4年も スペルは まちがえる（ゲートを スペルで きめない）／ 5・6年は ぜんぶ できる
- けっか: **ぜんぶ PASS**（レッスン 1/1・テスト 2/2）

| しゅるい | もの | 学年 | けっか | 画面の けっか | くわしく | 秒 |
|---|---|---|---|---|---|---|
| レッスン | L1 | 1 | PASS | Lesson 1 クリア！ | ⭕20 / teacher_video:パート 30/30 / flashcards:カード 8 / tpr:めいれい 8 / phonics:ことば 4 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:3 ターン | 46 |
| まとめ | mini-901-905 | 5 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（spell 4・phonics_sound 1・expression_choose 2・meaning_choose 4・listen_choose 2・tpr_reflex 2）・🔓 Lesson 906 がひらいた！ | 10 |
| まとめ | mini-906-910 | 5 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（spell 2・phonics_sound 2・listen_choose 2・meaning_choose 4・expression_choose 4・tpr_reflex 1）・🔓 Lesson 911 がひらいた！ | 12 |
