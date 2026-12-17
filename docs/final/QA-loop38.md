# run19 QA: スマホで さいごまで あそぶ（scripts/qa-play.ts）

- 日時: 2026-12-17T06:07:32.883Z（14 分・ブラウザ 2 つ）
- ビルド: ふつうの next build（E2E なし・正解の しかけ なし）／ next start ／ 確認用 DB（5544）／ ANTHROPIC_API_KEY なし（かいわは 台本の エンジン）
- 画面: 390×844（スマホ・タッチ）／ おためしモード（レッスン・テスト ごとに あたらしい おためし学習者。それまでの きろくは DB に 入れる）
- ロボット: scripts/lib/e2eRobot.ts の playLesson ＋ scripts/lib/prodRobot.ts の lessonOracle / playTestProd。下の メニューは ロボットの ときだけ pointer-events: none
- テストの 子: 1・2年は 書けない（スペルは まちがえる・1・2年の ゲートに スペルが あれば 失敗）／ 3・4年も スペルは まちがえる（ゲートを スペルで きめない）／ 5・6年は ぜんぶ できる
- けっか: **1 こ FAIL**（レッスン 2/3・テスト 0/0）

| しゅるい | もの | 学年 | けっか | 画面の けっか | くわしく | 秒 |
|---|---|---|---|---|---|---|
| レッスン | L45 | 1 | PASS | Lesson 45 クリア！ | ⭕20 / teacher_video:パート 33/33 / flashcards:なぞの カード 8 / tpr:めいれい 8 / phonics:ことば 5 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:4 ターン | 62 |
| レッスン | L57 | 1 | PASS | Lesson 57 クリア！ | ⭕20 / teacher_video:パート 32/32 / flashcards:なぞの カード 8 / tpr:めいれい 6 / phonics:ことば 5 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:4 ターン | 61 |
| レッスン | L96 | 1 | **FAIL** | Lesson 96 クリア！ | ❗正しく こたえたのに ❌ 1: listen_choose=d（6480ms）❌ 「Blink your eyes.」は「まばたきして」。からだを うごかしながら いうと おぼえやすいよ。 / ロボットが おそかった tpr_reflex=a（10121ms）e ⭕18 ⏱1 / teacher_video:パート 34/34 / flashcards:カード 8 / tpr:エマせんせいが いったら 5 / phonics:ことば 4 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:4 ターン 📷 .tmp/qa-play/QA-loop38/fail-L96-06-21-45.png（📝 .tmp/qa-play/QA-loop38/fail-L96-06-21-45.txt） 🖥 PC（前 3分）: CPU さいだい 97%・あき メモリ さいしょう 230 MB・おくれ さいだい 2000 ms・CPU を つかう もの（全コアの %）: chrome 13%・Claude 4% | 83 |
