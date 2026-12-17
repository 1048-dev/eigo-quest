# run19 QA: スマホで さいごまで あそぶ（scripts/qa-play.ts）

> **とちゅうで 止めた QA**: 76 の うち **2 つ だけ**（L2・L79）。C: の あきが 700 MB を 下回ったので disk-guard が 止めた。下の「ぜんぶ PASS」は この 2 つの こと。のこり 74 は して いない。

- 日時: 2026-12-17T13:41:40.287Z（4 分・ブラウザ 1 つ）
- ビルド: ふつうの next build（E2E なし・正解の しかけ なし）／ next start ／ 確認用 DB（5544）／ ANTHROPIC_API_KEY なし（かいわは 台本の エンジン）
- 画面: 390×844（スマホ・タッチ）／ おためしモード（レッスン・テスト ごとに あたらしい おためし学習者。それまでの きろくは DB に 入れる）
- ロボット: scripts/lib/e2eRobot.ts の playLesson ＋ scripts/lib/prodRobot.ts の lessonOracle / playTestProd。下の メニューは ロボットの ときだけ pointer-events: none
- テストの 子: 1・2年は 書けない（スペルは まちがえる・1・2年の ゲートに スペルが あれば 失敗）／ 3・4年も スペルは まちがえる（ゲートを スペルで きめない）／ 5・6年は ぜんぶ できる
- けっか: **ぜんぶ PASS**（レッスン 2/2・テスト 0/0）

| しゅるい | もの | 学年 | けっか | 画面の けっか | くわしく | 秒 |
|---|---|---|---|---|---|---|
| レッスン | L2 | 1 | PASS | Lesson 2 クリア！ | ⭕20 / teacher_video:パート 34/34 / flashcards:なぞの カード 7 / tpr:エマせんせいが いったら 4 / phonics:ことば 4 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:3 ターン | 50 |
| レッスン | L79 | 1 | PASS | Lesson 79 クリア！ | ⭕20 / teacher_video:パート 31/31 / flashcards:カード 8 / tpr:めいれい 8 / phonics:ことば 4 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:4 ターン | 41 |
