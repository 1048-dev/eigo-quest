# run19 QA: スマホで さいごまで あそぶ（scripts/qa-play.ts）

- 日時: 2026-12-11T22:19:19.579Z（11 分・ブラウザ 3 つ）
- ビルド: ふつうの next build（E2E なし・正解の しかけ なし）／ next start ／ 確認用 DB（5544）／ ANTHROPIC_API_KEY なし（かいわは 台本の エンジン）
- 画面: 390×844（スマホ・タッチ）／ おためしモード（レッスン・テスト ごとに あたらしい おためし学習者。それまでの きろくは DB に 入れる）
- ロボット: scripts/lib/e2eRobot.ts の playLesson ＋ scripts/lib/prodRobot.ts の lessonOracle / playTestProd。下の メニューは ロボットの ときだけ pointer-events: none
- テストの 子: 1・2年は 書けない（スペルは まちがえる・1・2年の ゲートに スペルが あれば 失敗）／ 3・4年も スペルは まちがえる（ゲートを スペルで きめない）／ 5・6年は ぜんぶ できる
- けっか: **1 こ FAIL**（レッスン 4/4・テスト 49/50）

| しゅるい | もの | 学年 | けっか | 画面の けっか | くわしく | 秒 |
|---|---|---|---|---|---|---|
| レッスン | L225 | 2 | PASS | Lesson 225 クリア！ | ⭕20 / teacher_video:パート 29/29 / flashcards:なぞの カード 8 / tpr:めいれい 8 / phonics:ことば 4 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 68 |
| レッスン | L225 | 2 | PASS | Lesson 225 クリア！ | ⭕20 / teacher_video:パート 29/29 / flashcards:なぞの カード 8 / tpr:めいれい 8 / phonics:ことば 4 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 63 |
| レッスン | L285 | 2 | PASS | Lesson 285 クリア！ | ⭕20 / teacher_video:パート 28/28 / flashcards:なぞの カード 8 / tpr:めいれい 8 / phonics:ことば 4 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 68 |
| レッスン | L285 | 2 | PASS | Lesson 285 クリア！ | ⭕20 / teacher_video:パート 28/28 / flashcards:なぞの カード 8 / tpr:めいれい 8 / phonics:ことば 4 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:5 ターン | 68 |
| まとめ | mini-1-5 | 1 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（expression_choose 6・meaning_choose 5・listen_choose 3・phonics_sound 1）・🔓 Lesson 6 がひらいた！ | 19 |
| まとめ | mini-6-10 | 1 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（listen_choose 3・meaning_choose 5・expression_choose 6・phonics_sound 1）・🔓 Lesson 11 がひらいた！ | 19 |
| まとめ | mini-11-15 | 1 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（expression_choose 6・listen_choose 4・meaning_choose 4・phonics_sound 1）・🔓 Lesson 16 がひらいた！ | 16 |
| まとめ | mini-16-20 | 1 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（expression_choose 6・listen_choose 1・meaning_choose 8）・🔓 Lesson 21 がひらいた！ | 15 |
| まとめ | mini-21-25 | 1 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（expression_choose 5・meaning_choose 7・listen_choose 2・phonics_sound 1）・🔓 Lesson 26 がひらいた！ | 14 |
| ボス | boss-1-30 | 1 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 75%） | 30 問（expression_choose 12・listen_choose 6・meaning_choose 12）・🔓 Lesson 31 がひらいた！ | 22 |
| まとめ | mini-31-35 | 1 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（expression_choose 5・phonics_sound 4・meaning_choose 3・tpr_reflex 1・listen_choose 2）・🔓 Lesson 36 がひらいた！ | 14 |
| まとめ | mini-36-40 | 1 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（expression_choose 5・meaning_choose 6・tpr_reflex 2・phonics_sound 1・listen_choose 1）・🔓 Lesson 41 がひらいた！ | 14 |
| まとめ | mini-41-45 | 1 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（phonics_sound 1・expression_choose 6・listen_choose 4・meaning_choose 2・tpr_reflex 2）・🔓 Lesson 46 がひらいた！ | 18 |
| まとめ | mini-46-50 | 1 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（meaning_choose 5・listen_choose 2・expression_choose 5・phonics_sound 3）・🔓 Lesson 51 がひらいた！ | 17 |
| まとめ | mini-51-55 | 1 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（expression_choose 5・meaning_choose 8・listen_choose 1・phonics_sound 1）・🔓 Lesson 56 がひらいた！ | 17 |
| ボス | boss-1-60 | 1 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 75%） | 30 問（expression_choose 14・listen_choose 6・meaning_choose 10）・🔓 Lesson 61 がひらいた！ | 24 |
| まとめ | mini-61-65 | 1 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（tpr_reflex 1・expression_choose 6・listen_choose 4・meaning_choose 3・phonics_sound 1）・🔓 Lesson 66 がひらいた！ | 17 |
| まとめ | mini-66-70 | 1 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（listen_choose 4・tpr_reflex 2・expression_choose 6・meaning_choose 2・phonics_sound 1）・🔓 Lesson 71 がひらいた！ | 19 |
| まとめ | mini-71-75 | 1 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（expression_choose 6・listen_choose 4・meaning_choose 3・tpr_reflex 2）・🔓 Lesson 76 がひらいた！ | 18 |
| まとめ | mini-76-80 | 1 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（expression_choose 6・phonics_sound 2・listen_choose 3・meaning_choose 3・tpr_reflex 1）・🔓 Lesson 81 がひらいた！ | 22 |
| まとめ | mini-81-85 | 1 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（expression_choose 6・phonics_sound 2・meaning_choose 5・listen_choose 2）・🔓 Lesson 86 がひらいた！ | 20 |
| ボス | boss-1-90 | 1 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 75%） | 30 問（meaning_choose 13・listen_choose 3・expression_choose 14）・🔓 Lesson 91 がひらいた！ | 35 |
| まとめ | mini-91-95 | 1 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（meaning_choose 5・expression_choose 6・phonics_sound 1・listen_choose 2・tpr_reflex 1）・🔓 Lesson 96 がひらいた！ | 36 |
| まとめ | mini-96-100 | 1 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（expression_choose 5・meaning_choose 4・tpr_reflex 2・listen_choose 2・phonics_sound 2）・🔓 Lesson 101 がひらいた！ | 33 |
| まとめ | mini-101-105 | 1 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（expression_choose 6・meaning_choose 4・phonics_sound 2・listen_choose 2・tpr_reflex 1）・🔓 Lesson 106 がひらいた！ | 34 |
| まとめ | mini-106-110 | 1 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（expression_choose 7・listen_choose 3・tpr_reflex 1・meaning_choose 4）・🔓 Lesson 111 がひらいた！ | 35 |
| まとめ | mini-111-115 | 1 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（listen_choose 2・meaning_choose 6・phonics_sound 1・expression_choose 5・tpr_reflex 1）・🔓 Lesson 116 がひらいた！ | 35 |
| ボス | boss-1-120 | 1 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 75%） | 30 問（expression_choose 18・meaning_choose 8・listen_choose 4）・🔓 Lesson 121 がひらいた！ | 38 |
| まとめ | mini-121-125 | 1 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（meaning_choose 3・listen_choose 3・expression_choose 5・tpr_reflex 3・phonics_sound 1）・🔓 Lesson 126 がひらいた！ | 30 |
| まとめ | mini-126-130 | 1 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（meaning_choose 5・tpr_reflex 1・phonics_sound 2・expression_choose 6・listen_choose 1）・🔓 Lesson 131 がひらいた！ | 30 |
| まとめ | mini-131-135 | 1 | **FAIL** |  | ❗とちゅうで 止まった: locator.waitFor: Timeout 45000ms exceeded. / [2m  - waiting for getByRole('heading', { name: /ごうかく！／おしい！/ }) to be visible[22m 📷 .tmp/qa-play/QA-loop12-retry/fail-mini-131-135-22-27-12.png（📝 .tmp/qa-play/QA-loop12-retry/fail-mini-131-135-22-27-12.txt） | 67 |
| まとめ | mini-136-140 | 1 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（listen_choose 5・expression_choose 5・phonics_sound 3・tpr_reflex 1・meaning_choose 1）・🔓 Lesson 141 がひらいた！ | 32 |
| まとめ | mini-141-145 | 1 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（expression_choose 5・tpr_reflex 2・meaning_choose 3・listen_choose 3・phonics_sound 2）・🔓 Lesson 146 がひらいた！ | 31 |
| ボス | boss-1-150 | 1 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 75%） | 30 問（listen_choose 5・meaning_choose 8・expression_choose 17）・🔓 Lesson 151 がひらいた！ | 27 |
| まとめ | mini-151-155 | 1 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（meaning_choose 4・expression_choose 5・tpr_reflex 2・phonics_sound 2・listen_choose 2）・🔓 Lesson 156 がひらいた！ | 20 |
| まとめ | mini-156-160 | 1 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（tpr_reflex 3・meaning_choose 5・phonics_sound 1・expression_choose 5・listen_choose 1）・🔓 Lesson 161 がひらいた！ | 20 |
| まとめ | mini-161-165 | 1 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（phonics_sound 4・meaning_choose 5・expression_choose 5・listen_choose 1）・🔓 Lesson 166 がひらいた！ | 19 |
| まとめ | mini-166-170 | 1 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（listen_choose 1・meaning_choose 5・expression_choose 5・phonics_sound 2・tpr_reflex 2）・🔓 Lesson 171 がひらいた！ | 16 |
| まとめ | mini-171-175 | 1 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（tpr_reflex 4・listen_choose 3・expression_choose 5・phonics_sound 1・meaning_choose 2）・🔓 Lesson 176 がひらいた！ | 15 |
| ボス | boss-1-180 | 1 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 75%） | 30 問（expression_choose 15・meaning_choose 9・listen_choose 6）・🔓 Lesson 181 がひらいた！ | 30 |
| まとめ | mini-181-185 | 1 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（meaning_choose 6・expression_choose 8・listen_choose 1）・🔓 Lesson 186 がひらいた！ | 18 |
| まとめ | mini-186-190 | 1 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（expression_choose 6・meaning_choose 5・listen_choose 3・tpr_reflex 1）・🔓 Lesson 191 がひらいた！ | 23 |
| まとめ | mini-191-195 | 1 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（tpr_reflex 3・expression_choose 6・meaning_choose 6）・🔓 Lesson 196 がひらいた！ | 28 |
| まとめ | mini-196-200 | 1 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（tpr_reflex 1・listen_choose 3・meaning_choose 4・expression_choose 5・phonics_sound 2）・🔓 Lesson 201 がひらいた！ | 29 |
| まとめ | mini-201-205 | 2 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（meaning_choose 5・tpr_reflex 1・phonics_sound 3・expression_choose 5・listen_choose 1）・🔓 Lesson 206 がひらいた！ | 27 |
| ボス | boss-1-210 | 2 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 75%） | 30 問（listen_choose 3・meaning_choose 10・expression_choose 17）・🔓 Lesson 211 がひらいた！ | 31 |
| まとめ | mini-211-215 | 2 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（expression_choose 5・meaning_choose 2・listen_choose 3・phonics_sound 4・tpr_reflex 1）・🔓 Lesson 216 がひらいた！ | 22 |
| まとめ | mini-216-220 | 2 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（expression_choose 5・phonics_sound 3・listen_choose 3・meaning_choose 3・tpr_reflex 1）・🔓 Lesson 221 がひらいた！ | 22 |
| まとめ | mini-221-225 | 2 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（phonics_sound 1・expression_choose 6・meaning_choose 2・listen_choose 4・tpr_reflex 2）・🔓 Lesson 226 がひらいた！ | 30 |
| まとめ | mini-226-230 | 2 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（expression_choose 5・tpr_reflex 3・listen_choose 1・meaning_choose 6）・🔓 Lesson 231 がひらいた！ | 28 |
| まとめ | mini-231-235 | 2 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（meaning_choose 4・phonics_sound 1・expression_choose 6・listen_choose 4）・🔓 Lesson 236 がひらいた！ | 30 |
| ボス | boss-1-240 | 2 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 75%） | 30 問（listen_choose 5・expression_choose 18・meaning_choose 7）・🔓 Lesson 241 がひらいた！ | 49 |
| まとめ | mini-241-245 | 2 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（meaning_choose 4・phonics_sound 3・expression_choose 5・listen_choose 3）・🔓 Lesson 246 がひらいた！ | 45 |
| まとめ | mini-246-250 | 2 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（expression_choose 5・listen_choose 1・meaning_choose 7・phonics_sound 1・tpr_reflex 1）・🔓 Lesson 251 がひらいた！ | 39 |
