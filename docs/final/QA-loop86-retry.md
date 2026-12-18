# run19 QA: スマホで さいごまで あそぶ（scripts/qa-play.ts）

- 日時: 2026-12-18T11:33:36.684Z（20 分・ブラウザ 3 つ）
- ビルド: ふつうの next build（E2E なし・正解の しかけ なし）／ next start ／ 確認用 DB（5544）／ ANTHROPIC_API_KEY なし（かいわは 台本の エンジン）
- 画面: 390×844（スマホ・タッチ）／ おためしモード（レッスン・テスト ごとに あたらしい おためし学習者。それまでの きろくは DB に 入れる）
- ロボット: scripts/lib/e2eRobot.ts の playLesson ＋ scripts/lib/prodRobot.ts の lessonOracle / playTestProd。下の メニューは ロボットの ときだけ pointer-events: none
- テストの 子: 1・2年は 書けない（スペルは まちがえる・1・2年の ゲートに スペルが あれば 失敗）／ 3・4年も スペルは まちがえる（ゲートを スペルで きめない）／ 5・6年は ぜんぶ できる
- けっか: **ぜんぶ PASS**（レッスン 4/4・テスト 181/181）

| しゅるい | もの | 学年 | けっか | 画面の けっか | くわしく | 秒 |
|---|---|---|---|---|---|---|
| レッスン | L4 | 1 | PASS | Lesson 4 クリア！ | ⭕20 / teacher_video:パート 34/34 / flashcards:カード 8 / tpr:エマせんせいが いったら 4 / phonics:ことば 4 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:3 ターン | 101 |
| レッスン | L70 | 1 | PASS | Lesson 70 クリア！ | ⭕20 / teacher_video:パート 35/35 / flashcards:なぞの カード 8 / tpr:エマせんせいが いったら 5 / phonics:ことば 5 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:4 ターン | 106 |
| レッスン | L102 | 1 | PASS | Lesson 102 クリア！ | ⭕20 / teacher_video:パート 36/36 / flashcards:なぞの カード 8 / tpr:エマせんせいが いったら 5 / phonics:ことば 4 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:3 ターン | 106 |
| レッスン | L138 | 1 | PASS | Lesson 138 クリア！ | ⭕20 / teacher_video:パート 31/31 / flashcards:えさがし 5 ＋ カード 3 / tpr:エマせんせいが いったら 5 / phonics:ことば 4 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:4 ターン | 81 |
| まとめ | mini-1-5 | 1 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（listen_choose 5・expression_choose 5・tpr_reflex 2・meaning_choose 1・phonics_sound 2）・🔓 Lesson 6 がひらいた！ | 28 |
| まとめ | mini-6-10 | 1 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（listen_choose 5・phonics_sound 2・expression_choose 4・meaning_choose 4）・🔓 Lesson 11 がひらいた！ | 28 |
| まとめ | mini-11-15 | 1 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（meaning_choose 6・listen_choose 3・expression_choose 5・tpr_reflex 1）・🔓 Lesson 16 がひらいた！ | 14 |
| まとめ | mini-16-20 | 1 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（listen_choose 4・expression_choose 6・phonics_sound 2・meaning_choose 3）・🔓 Lesson 21 がひらいた！ | 13 |
| まとめ | mini-21-25 | 1 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（listen_choose 5・expression_choose 6・meaning_choose 3・tpr_reflex 1）・🔓 Lesson 26 がひらいた！ | 12 |
| ボス | boss-1-30 | 1 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 75%） | 30 問（listen_choose 6・meaning_choose 14・expression_choose 10）・🔓 Lesson 31 がひらいた！ | 20 |
| まとめ | mini-31-35 | 1 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（tpr_reflex 1・expression_choose 7・meaning_choose 6・phonics_sound 1）・🔓 Lesson 36 がひらいた！ | 11 |
| まとめ | mini-36-40 | 1 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（expression_choose 7・listen_choose 4・meaning_choose 3・phonics_sound 1）・🔓 Lesson 41 がひらいた！ | 11 |
| まとめ | mini-41-45 | 1 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（expression_choose 6・listen_choose 4・meaning_choose 2・tpr_reflex 2・phonics_sound 1）・🔓 Lesson 46 がひらいた！ | 11 |
| まとめ | mini-46-50 | 1 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（expression_choose 6・tpr_reflex 2・meaning_choose 5・phonics_sound 1・listen_choose 1）・🔓 Lesson 51 がひらいた！ | 12 |
| まとめ | mini-51-55 | 1 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（listen_choose 2・expression_choose 6・meaning_choose 4・tpr_reflex 1・phonics_sound 2）・🔓 Lesson 56 がひらいた！ | 13 |
| ボス | boss-1-60 | 1 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 75%） | 30 問（meaning_choose 9・expression_choose 15・listen_choose 6）・🔓 Lesson 61 がひらいた！ | 22 |
| まとめ | mini-61-65 | 1 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（tpr_reflex 4・expression_choose 5・meaning_choose 3・phonics_sound 1・listen_choose 2）・🔓 Lesson 66 がひらいた！ | 11 |
| まとめ | mini-66-70 | 1 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（listen_choose 3・expression_choose 5・meaning_choose 4・phonics_sound 2・tpr_reflex 1）・🔓 Lesson 71 がひらいた！ | 13 |
| まとめ | mini-71-75 | 1 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（expression_choose 7・listen_choose 3・phonics_sound 1・meaning_choose 2・tpr_reflex 2）・🔓 Lesson 76 がひらいた！ | 12 |
| まとめ | mini-76-80 | 1 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（expression_choose 5・listen_choose 4・meaning_choose 3・phonics_sound 2・tpr_reflex 1）・🔓 Lesson 81 がひらいた！ | 12 |
| まとめ | mini-81-85 | 1 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（tpr_reflex 2・phonics_sound 2・expression_choose 7・meaning_choose 3・listen_choose 1）・🔓 Lesson 86 がひらいた！ | 12 |
| ボス | boss-1-90 | 1 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 75%） | 30 問（expression_choose 14・meaning_choose 12・listen_choose 4）・🔓 Lesson 91 がひらいた！ | 20 |
| まとめ | mini-91-95 | 1 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（expression_choose 5・meaning_choose 5・phonics_sound 2・tpr_reflex 2・listen_choose 1）・🔓 Lesson 96 がひらいた！ | 13 |
| まとめ | mini-96-100 | 1 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（expression_choose 6・listen_choose 2・meaning_choose 4・tpr_reflex 2・phonics_sound 1）・🔓 Lesson 101 がひらいた！ | 14 |
| まとめ | mini-101-105 | 1 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（meaning_choose 5・expression_choose 5・phonics_sound 2・listen_choose 2・tpr_reflex 1）・🔓 Lesson 106 がひらいた！ | 12 |
| まとめ | mini-106-110 | 1 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（expression_choose 5・listen_choose 2・meaning_choose 5・tpr_reflex 1・phonics_sound 2）・🔓 Lesson 111 がひらいた！ | 11 |
| まとめ | mini-111-115 | 1 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（meaning_choose 6・expression_choose 5・tpr_reflex 3・phonics_sound 1）・🔓 Lesson 116 がひらいた！ | 13 |
| ボス | boss-1-120 | 1 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 75%） | 30 問（meaning_choose 10・expression_choose 19・listen_choose 1）・🔓 Lesson 121 がひらいた！ | 20 |
| まとめ | mini-121-125 | 1 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（meaning_choose 6・phonics_sound 2・expression_choose 5・tpr_reflex 2）・🔓 Lesson 126 がひらいた！ | 12 |
| まとめ | mini-126-130 | 1 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（listen_choose 2・expression_choose 5・meaning_choose 5・phonics_sound 3）・🔓 Lesson 131 がひらいた！ | 12 |
| まとめ | mini-131-135 | 1 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（meaning_choose 6・phonics_sound 2・listen_choose 1・expression_choose 6）・🔓 Lesson 136 がひらいた！ | 14 |
| まとめ | mini-136-140 | 1 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（meaning_choose 5・listen_choose 3・expression_choose 6・phonics_sound 1）・🔓 Lesson 141 がひらいた！ | 13 |
| まとめ | mini-141-145 | 1 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（meaning_choose 3・tpr_reflex 2・listen_choose 4・expression_choose 6）・🔓 Lesson 146 がひらいた！ | 14 |
| ボス | boss-1-150 | 1 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 75%） | 30 問（expression_choose 19・meaning_choose 9・listen_choose 2）・🔓 Lesson 151 がひらいた！ | 20 |
| まとめ | mini-151-155 | 1 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（expression_choose 6・meaning_choose 3・tpr_reflex 2・phonics_sound 1・listen_choose 3）・🔓 Lesson 156 がひらいた！ | 13 |
| まとめ | mini-156-160 | 1 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（expression_choose 5・listen_choose 5・tpr_reflex 1・meaning_choose 3・phonics_sound 1）・🔓 Lesson 161 がひらいた！ | 13 |
| まとめ | mini-161-165 | 1 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（listen_choose 2・expression_choose 6・phonics_sound 1・tpr_reflex 2・meaning_choose 4）・🔓 Lesson 166 がひらいた！ | 13 |
| まとめ | mini-166-170 | 1 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（expression_choose 6・meaning_choose 6・listen_choose 2・tpr_reflex 1）・🔓 Lesson 171 がひらいた！ | 12 |
| まとめ | mini-171-175 | 1 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（expression_choose 6・meaning_choose 5・listen_choose 3・tpr_reflex 1）・🔓 Lesson 176 がひらいた！ | 13 |
| ボス | boss-1-180 | 1 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 75%） | 30 問（listen_choose 4・expression_choose 16・meaning_choose 10）・🔓 Lesson 181 がひらいた！ | 20 |
| まとめ | mini-181-185 | 1 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（meaning_choose 6・expression_choose 6・tpr_reflex 1・phonics_sound 2）・🔓 Lesson 186 がひらいた！ | 13 |
| まとめ | mini-186-190 | 1 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（expression_choose 6・meaning_choose 5・phonics_sound 2・listen_choose 2）・🔓 Lesson 191 がひらいた！ | 12 |
| まとめ | mini-191-195 | 1 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（expression_choose 5・phonics_sound 3・meaning_choose 6・tpr_reflex 1）・🔓 Lesson 196 がひらいた！ | 11 |
| まとめ | mini-196-200 | 1 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（expression_choose 5・meaning_choose 4・phonics_sound 1・listen_choose 4・tpr_reflex 1）・🔓 Lesson 201 がひらいた！ | 12 |
| まとめ | mini-201-205 | 2 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（tpr_reflex 1・expression_choose 5・meaning_choose 6・listen_choose 2・phonics_sound 1）・🔓 Lesson 206 がひらいた！ | 12 |
| ボス | boss-1-210 | 2 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 75%） | 30 問（meaning_choose 9・expression_choose 18・listen_choose 3）・🔓 Lesson 211 がひらいた！ | 21 |
| まとめ | mini-211-215 | 2 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（expression_choose 6・meaning_choose 4・listen_choose 2・phonics_sound 3）・🔓 Lesson 216 がひらいた！ | 13 |
| まとめ | mini-216-220 | 2 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（expression_choose 6・tpr_reflex 1・meaning_choose 5・listen_choose 1・phonics_sound 2）・🔓 Lesson 221 がひらいた！ | 13 |
| まとめ | mini-221-225 | 2 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（expression_choose 6・meaning_choose 4・phonics_sound 2・listen_choose 2・tpr_reflex 1）・🔓 Lesson 226 がひらいた！ | 16 |
| まとめ | mini-226-230 | 2 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（meaning_choose 5・expression_choose 6・phonics_sound 2・listen_choose 2）・🔓 Lesson 231 がひらいた！ | 14 |
| まとめ | mini-231-235 | 2 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（expression_choose 6・tpr_reflex 1・meaning_choose 4・listen_choose 2・phonics_sound 2）・🔓 Lesson 236 がひらいた！ | 15 |
| ボス | boss-1-240 | 2 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 75%） | 30 問（expression_choose 14・meaning_choose 10・listen_choose 6）・🔓 Lesson 241 がひらいた！ | 21 |
| まとめ | mini-241-245 | 2 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（expression_choose 6・tpr_reflex 3・listen_choose 2・meaning_choose 4）・🔓 Lesson 246 がひらいた！ | 13 |
| まとめ | mini-246-250 | 2 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（expression_choose 6・tpr_reflex 2・meaning_choose 4・phonics_sound 2・listen_choose 1）・🔓 Lesson 251 がひらいた！ | 13 |
| まとめ | mini-251-255 | 2 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（meaning_choose 5・expression_choose 6・tpr_reflex 2・phonics_sound 2）・🔓 Lesson 256 がひらいた！ | 12 |
| まとめ | mini-256-260 | 2 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（meaning_choose 7・expression_choose 6・tpr_reflex 1・phonics_sound 1）・🔓 Lesson 261 がひらいた！ | 12 |
| まとめ | mini-261-265 | 2 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（meaning_choose 7・expression_choose 5・tpr_reflex 2・listen_choose 1）・🔓 Lesson 266 がひらいた！ | 12 |
| ボス | boss-1-270 | 2 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 75%） | 30 問（listen_choose 5・meaning_choose 12・expression_choose 13）・🔓 Lesson 271 がひらいた！ | 19 |
| まとめ | mini-271-275 | 2 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（expression_choose 6・listen_choose 3・meaning_choose 3・tpr_reflex 2・phonics_sound 1）・🔓 Lesson 276 がひらいた！ | 12 |
| まとめ | mini-276-280 | 2 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（listen_choose 5・tpr_reflex 1・expression_choose 6・phonics_sound 2・meaning_choose 1）・🔓 Lesson 281 がひらいた！ | 12 |
| まとめ | mini-281-285 | 2 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（meaning_choose 5・expression_choose 5・tpr_reflex 2・phonics_sound 3）・🔓 Lesson 286 がひらいた！ | 12 |
| まとめ | mini-286-290 | 2 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（tpr_reflex 3・expression_choose 6・listen_choose 3・meaning_choose 2・phonics_sound 1）・🔓 Lesson 291 がひらいた！ | 13 |
| まとめ | mini-291-295 | 2 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（expression_choose 6・meaning_choose 4・tpr_reflex 2・listen_choose 2・phonics_sound 1）・🔓 Lesson 296 がひらいた！ | 13 |
| ボス | boss-1-300 | 2 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 75%） | 30 問（expression_choose 15・meaning_choose 10・listen_choose 5）・🔓 Lesson 301 がひらいた！ | 20 |
| まとめ | mini-301-305 | 2 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（expression_choose 6・meaning_choose 4・tpr_reflex 3・phonics_sound 1・listen_choose 1）・🔓 Lesson 306 がひらいた！ | 12 |
| まとめ | mini-306-310 | 2 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（meaning_choose 6・listen_choose 2・expression_choose 5・tpr_reflex 2）・🔓 Lesson 311 がひらいた！ | 12 |
| まとめ | mini-311-315 | 2 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（expression_choose 5・tpr_reflex 3・listen_choose 1・meaning_choose 4・phonics_sound 2）・🔓 Lesson 316 がひらいた！ | 13 |
| まとめ | mini-316-320 | 2 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（meaning_choose 7・tpr_reflex 2・expression_choose 5・listen_choose 1）・🔓 Lesson 321 がひらいた！ | 14 |
| まとめ | mini-321-325 | 2 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（expression_choose 5・listen_choose 3・phonics_sound 3・meaning_choose 3・tpr_reflex 1）・🔓 Lesson 326 がひらいた！ | 15 |
| ボス | boss-1-330 | 2 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 75%） | 30 問（expression_choose 17・listen_choose 5・meaning_choose 8）・🔓 Lesson 331 がひらいた！ | 22 |
| まとめ | mini-331-335 | 2 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（expression_choose 5・tpr_reflex 3・listen_choose 3・meaning_choose 4）・🔓 Lesson 336 がひらいた！ | 13 |
| まとめ | mini-336-340 | 2 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（listen_choose 3・tpr_reflex 3・meaning_choose 3・expression_choose 5・phonics_sound 1）・🔓 Lesson 341 がひらいた！ | 12 |
| まとめ | mini-341-345 | 2 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（phonics_sound 1・tpr_reflex 2・expression_choose 5・meaning_choose 4・listen_choose 3）・🔓 Lesson 346 がひらいた！ | 13 |
| まとめ | mini-346-350 | 2 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（meaning_choose 5・expression_choose 5・tpr_reflex 1・phonics_sound 3・listen_choose 1）・🔓 Lesson 351 がひらいた！ | 14 |
| まとめ | mini-351-355 | 2 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（expression_choose 5・listen_choose 2・meaning_choose 5・tpr_reflex 3）・🔓 Lesson 356 がひらいた！ | 12 |
| ボス | boss-1-360 | 2 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 75%） | 30 問（expression_choose 17・listen_choose 5・meaning_choose 8）・🔓 Lesson 361 がひらいた！ | 21 |
| まとめ | mini-361-365 | 2 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（expression_choose 5・listen_choose 3・meaning_choose 4・phonics_sound 2・tpr_reflex 1）・🔓 Lesson 366 がひらいた！ | 13 |
| まとめ | mini-366-370 | 2 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（expression_choose 6・meaning_choose 6・phonics_sound 2・tpr_reflex 1）・🔓 Lesson 371 がひらいた！ | 12 |
| まとめ | mini-371-375 | 2 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（meaning_choose 3・expression_choose 6・tpr_reflex 1・phonics_sound 3・listen_choose 2）・🔓 Lesson 376 がひらいた！ | 12 |
| まとめ | mini-376-380 | 2 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（expression_choose 5・phonics_sound 1・meaning_choose 7・listen_choose 1・tpr_reflex 1）・🔓 Lesson 381 がひらいた！ | 12 |
| まとめ | mini-381-385 | 2 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（expression_choose 5・phonics_sound 2・meaning_choose 4・tpr_reflex 2・listen_choose 2）・🔓 Lesson 386 がひらいた！ | 12 |
| ボス | boss-1-390 | 2 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 75%） | 30 問（meaning_choose 7・expression_choose 20・listen_choose 3）・🔓 Lesson 391 がひらいた！ | 19 |
| まとめ | mini-391-395 | 2 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（expression_choose 7・meaning_choose 3・phonics_sound 2・listen_choose 3）・🔓 Lesson 396 がひらいた！ | 12 |
| まとめ | mini-396-400 | 2 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（tpr_reflex 3・meaning_choose 5・listen_choose 1・expression_choose 5・phonics_sound 1）・🔓 Lesson 401 がひらいた！ | 12 |
| まとめ | mini-401-405 | 3 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（meaning_choose 5・expression_choose 6・phonics_sound 2・tpr_reflex 2）・🔓 Lesson 406 がひらいた！ | 19 |
| まとめ | mini-406-410 | 3 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（expression_choose 5・meaning_choose 7・phonics_sound 2・listen_choose 1）・🔓 Lesson 411 がひらいた！ | 17 |
| まとめ | mini-411-415 | 3 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（meaning_choose 5・phonics_sound 1・tpr_reflex 1・expression_choose 6・listen_choose 2）・🔓 Lesson 416 がひらいた！ | 20 |
| ボス | boss-1-420 | 3 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 75%） | 30 問（expression_choose 19・listen_choose 3・meaning_choose 8）・🔓 Lesson 421 がひらいた！ | 28 |
| まとめ | mini-421-425 | 3 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（expression_choose 5・listen_choose 3・tpr_reflex 2・phonics_sound 3・meaning_choose 2）・🔓 Lesson 426 がひらいた！ | 18 |
| まとめ | mini-426-430 | 3 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（expression_choose 5・phonics_sound 3・listen_choose 2・meaning_choose 4・tpr_reflex 1）・🔓 Lesson 431 がひらいた！ | 18 |
| まとめ | mini-431-435 | 3 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（meaning_choose 4・expression_choose 8・tpr_reflex 1・phonics_sound 1・listen_choose 1）・🔓 Lesson 436 がひらいた！ | 14 |
| まとめ | mini-436-440 | 3 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（meaning_choose 6・expression_choose 5・tpr_reflex 1・phonics_sound 2・listen_choose 1）・🔓 Lesson 441 がひらいた！ | 15 |
| まとめ | mini-441-445 | 3 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（meaning_choose 2・tpr_reflex 2・expression_choose 6・phonics_sound 2・listen_choose 3）・🔓 Lesson 446 がひらいた！ | 13 |
| ボス | boss-1-450 | 3 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 75%） | 30 問（expression_choose 16・listen_choose 7・meaning_choose 7）・🔓 Lesson 451 がひらいた！ | 24 |
| まとめ | mini-451-455 | 3 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（meaning_choose 6・listen_choose 1・expression_choose 5・phonics_sound 2・tpr_reflex 1）・🔓 Lesson 456 がひらいた！ | 16 |
| まとめ | mini-456-460 | 3 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（meaning_choose 6・phonics_sound 2・expression_choose 5・tpr_reflex 1・listen_choose 1）・🔓 Lesson 461 がひらいた！ | 15 |
| まとめ | mini-461-465 | 3 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（expression_choose 5・meaning_choose 3・tpr_reflex 3・listen_choose 2・phonics_sound 2）・🔓 Lesson 466 がひらいた！ | 14 |
| まとめ | mini-466-470 | 3 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（expression_choose 5・meaning_choose 3・listen_choose 4・phonics_sound 1・tpr_reflex 2）・🔓 Lesson 471 がひらいた！ | 13 |
| まとめ | mini-471-475 | 3 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（expression_choose 6・tpr_reflex 3・meaning_choose 6）・🔓 Lesson 476 がひらいた！ | 14 |
| ボス | boss-1-480 | 3 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 75%） | 30 問（listen_choose 7・expression_choose 16・meaning_choose 7）・🔓 Lesson 481 がひらいた！ | 27 |
| まとめ | mini-481-485 | 3 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（phonics_sound 2・expression_choose 5・meaning_choose 7・tpr_reflex 1）・🔓 Lesson 486 がひらいた！ | 19 |
| まとめ | mini-486-490 | 3 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（meaning_choose 4・expression_choose 5・listen_choose 3・tpr_reflex 1・phonics_sound 2）・🔓 Lesson 491 がひらいた！ | 17 |
| まとめ | mini-491-495 | 3 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（tpr_reflex 3・expression_choose 5・phonics_sound 2・meaning_choose 2・listen_choose 3）・🔓 Lesson 496 がひらいた！ | 13 |
| まとめ | mini-496-500 | 3 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（tpr_reflex 3・meaning_choose 5・expression_choose 6・phonics_sound 1）・🔓 Lesson 501 がひらいた！ | 14 |
| まとめ | mini-501-505 | 3 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（expression_choose 6・tpr_reflex 2・meaning_choose 5・listen_choose 1・phonics_sound 1）・🔓 Lesson 506 がひらいた！ | 14 |
| ボス | boss-1-510 | 3 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 75%） | 30 問（expression_choose 19・listen_choose 2・meaning_choose 9）・🔓 Lesson 511 がひらいた！ | 22 |
| まとめ | mini-511-515 | 3 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（listen_choose 2・expression_choose 5・meaning_choose 4・tpr_reflex 3・phonics_sound 1）・🔓 Lesson 516 がひらいた！ | 13 |
| まとめ | mini-516-520 | 3 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（meaning_choose 6・tpr_reflex 2・expression_choose 5・listen_choose 2）・🔓 Lesson 521 がひらいた！ | 13 |
| まとめ | mini-521-525 | 3 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（expression_choose 5・tpr_reflex 3・listen_choose 4・meaning_choose 3）・🔓 Lesson 526 がひらいた！ | 12 |
| まとめ | mini-526-530 | 3 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（phonics_sound 2・meaning_choose 5・expression_choose 5・tpr_reflex 3）・🔓 Lesson 531 がひらいた！ | 13 |
| まとめ | mini-531-535 | 3 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（expression_choose 5・meaning_choose 8・tpr_reflex 2）・🔓 Lesson 536 がひらいた！ | 14 |
| ボス | boss-1-540 | 3 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 75%） | 30 問（meaning_choose 8・expression_choose 18・listen_choose 4）・🔓 Lesson 541 がひらいた！ | 21 |
| まとめ | mini-541-545 | 3 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（expression_choose 6・meaning_choose 4・tpr_reflex 2・listen_choose 2・phonics_sound 1）・🔓 Lesson 546 がひらいた！ | 12 |
| まとめ | mini-546-550 | 3 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（expression_choose 5・meaning_choose 7・listen_choose 2・tpr_reflex 1）・🔓 Lesson 551 がひらいた！ | 13 |
| まとめ | mini-551-555 | 3 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（expression_choose 7・phonics_sound 1・meaning_choose 5・listen_choose 2）・🔓 Lesson 556 がひらいた！ | 13 |
| まとめ | mini-556-560 | 3 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（phonics_sound 2・meaning_choose 7・expression_choose 5・listen_choose 1）・🔓 Lesson 561 がひらいた！ | 13 |
| まとめ | mini-561-565 | 3 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（meaning_choose 6・expression_choose 6・tpr_reflex 2・listen_choose 1）・🔓 Lesson 566 がひらいた！ | 14 |
| ボス | boss-1-570 | 3 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 75%） | 30 問（listen_choose 4・expression_choose 17・meaning_choose 9）・🔓 Lesson 571 がひらいた！ | 23 |
| まとめ | mini-571-575 | 3 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（expression_choose 7・meaning_choose 6・phonics_sound 1・tpr_reflex 1）・🔓 Lesson 576 がひらいた！ | 17 |
| まとめ | mini-576-580 | 3 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（listen_choose 1・meaning_choose 5・expression_choose 7・tpr_reflex 1・phonics_sound 1）・🔓 Lesson 581 がひらいた！ | 17 |
| まとめ | mini-581-585 | 3 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（meaning_choose 2・expression_choose 6・tpr_reflex 3・listen_choose 3・phonics_sound 1）・🔓 Lesson 586 がひらいた！ | 17 |
| まとめ | mini-586-590 | 3 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（expression_choose 6・tpr_reflex 1・meaning_choose 6・phonics_sound 2）・🔓 Lesson 591 がひらいた！ | 17 |
| まとめ | mini-591-595 | 3 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（phonics_sound 3・tpr_reflex 1・expression_choose 5・meaning_choose 5・listen_choose 1）・🔓 Lesson 596 がひらいた！ | 17 |
| ボス | boss-1-600 | 3 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 75%） | 30 問（expression_choose 18・meaning_choose 7・listen_choose 5）・🔓 Lesson 601 がひらいた！ | 22 |
| まとめ | mini-601-605 | 4 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（tpr_reflex 2・expression_choose 6・meaning_choose 4・phonics_sound 2・listen_choose 1）・🔓 Lesson 606 がひらいた！ | 15 |
| まとめ | mini-606-610 | 4 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（expression_choose 5・meaning_choose 5・tpr_reflex 3・phonics_sound 2）・🔓 Lesson 611 がひらいた！ | 14 |
| まとめ | mini-611-615 | 4 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（meaning_choose 6・expression_choose 7・phonics_sound 2）・🔓 Lesson 616 がひらいた！ | 14 |
| まとめ | mini-616-620 | 4 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（expression_choose 6・phonics_sound 2・listen_choose 1・tpr_reflex 1・meaning_choose 5）・🔓 Lesson 621 がひらいた！ | 14 |
| まとめ | mini-621-625 | 4 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（expression_choose 6・meaning_choose 7・listen_choose 1・tpr_reflex 1）・🔓 Lesson 626 がひらいた！ | 15 |
| ボス | boss-1-630 | 4 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 75%） | 30 問（listen_choose 8・expression_choose 17・meaning_choose 5）・🔓 Lesson 631 がひらいた！ | 24 |
| まとめ | mini-631-635 | 4 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（expression_choose 5・meaning_choose 6・tpr_reflex 3・phonics_sound 1）・🔓 Lesson 636 がひらいた！ | 16 |
| まとめ | mini-636-640 | 4 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（expression_choose 6・listen_choose 1・meaning_choose 5・tpr_reflex 2・phonics_sound 1）・🔓 Lesson 641 がひらいた！ | 15 |
| まとめ | mini-641-645 | 4 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（expression_choose 5・phonics_sound 3・meaning_choose 6・listen_choose 1）・🔓 Lesson 646 がひらいた！ | 15 |
| まとめ | mini-646-650 | 4 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（expression_choose 5・meaning_choose 4・tpr_reflex 1・phonics_sound 3・listen_choose 2）・🔓 Lesson 651 がひらいた！ | 15 |
| まとめ | mini-651-655 | 4 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（expression_choose 5・phonics_sound 2・meaning_choose 5・tpr_reflex 2・listen_choose 1）・🔓 Lesson 656 がひらいた！ | 14 |
| ボス | boss-1-660 | 4 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 75%） | 30 問（meaning_choose 10・expression_choose 16・listen_choose 4）・🔓 Lesson 661 がひらいた！ | 22 |
| まとめ | mini-661-665 | 4 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（expression_choose 6・meaning_choose 7・phonics_sound 1・listen_choose 1）・🔓 Lesson 666 がひらいた！ | 15 |
| まとめ | mini-666-670 | 4 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（expression_choose 6・tpr_reflex 2・meaning_choose 7）・🔓 Lesson 671 がひらいた！ | 13 |
| まとめ | mini-671-675 | 4 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（expression_choose 6・meaning_choose 6・listen_choose 1・phonics_sound 1・tpr_reflex 1）・🔓 Lesson 676 がひらいた！ | 15 |
| まとめ | mini-676-680 | 4 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（meaning_choose 5・expression_choose 5・tpr_reflex 2・listen_choose 2・phonics_sound 1）・🔓 Lesson 681 がひらいた！ | 17 |
| まとめ | mini-681-685 | 4 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（expression_choose 5・meaning_choose 4・phonics_sound 2・tpr_reflex 3・listen_choose 1）・🔓 Lesson 686 がひらいた！ | 16 |
| ボス | boss-1-690 | 4 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 75%） | 30 問（expression_choose 16・meaning_choose 11・listen_choose 3）・🔓 Lesson 691 がひらいた！ | 24 |
| まとめ | mini-691-695 | 4 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（listen_choose 3・meaning_choose 3・expression_choose 6・tpr_reflex 2・phonics_sound 1）・🔓 Lesson 696 がひらいた！ | 16 |
| まとめ | mini-696-700 | 4 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（tpr_reflex 3・expression_choose 5・meaning_choose 6・phonics_sound 1）・🔓 Lesson 701 がひらいた！ | 17 |
| まとめ | mini-701-705 | 4 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（expression_choose 5・meaning_choose 7・phonics_sound 3）・🔓 Lesson 706 がひらいた！ | 14 |
| まとめ | mini-706-710 | 4 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（expression_choose 6・tpr_reflex 2・listen_choose 1・meaning_choose 6）・🔓 Lesson 711 がひらいた！ | 14 |
| まとめ | mini-711-715 | 4 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（tpr_reflex 3・meaning_choose 6・listen_choose 1・expression_choose 5）・🔓 Lesson 716 がひらいた！ | 15 |
| ボス | boss-1-720 | 4 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 75%） | 30 問（meaning_choose 6・expression_choose 22・listen_choose 2）・🔓 Lesson 721 がひらいた！ | 24 |
| まとめ | mini-721-725 | 4 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（listen_choose 1・meaning_choose 6・expression_choose 5・tpr_reflex 2・phonics_sound 1）・🔓 Lesson 726 がひらいた！ | 14 |
| まとめ | mini-726-730 | 4 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（expression_choose 6・listen_choose 1・meaning_choose 5・phonics_sound 2・tpr_reflex 1）・🔓 Lesson 731 がひらいた！ | 13 |
| まとめ | mini-731-735 | 4 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（tpr_reflex 4・listen_choose 1・expression_choose 6・meaning_choose 4）・🔓 Lesson 736 がひらいた！ | 14 |
| まとめ | mini-736-740 | 4 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（expression_choose 7・tpr_reflex 2・meaning_choose 6）・🔓 Lesson 741 がひらいた！ | 15 |
| まとめ | mini-741-745 | 4 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（expression_choose 7・meaning_choose 5・tpr_reflex 2・phonics_sound 1）・🔓 Lesson 746 がひらいた！ | 16 |
| ボス | boss-1-750 | 4 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 75%） | 30 問（expression_choose 20・meaning_choose 4・listen_choose 6）・🔓 Lesson 751 がひらいた！ | 26 |
| まとめ | mini-751-755 | 4 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（expression_choose 5・phonics_sound 1・meaning_choose 5・tpr_reflex 3・listen_choose 1）・🔓 Lesson 756 がひらいた！ | 15 |
| まとめ | mini-756-760 | 4 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（expression_choose 5・meaning_choose 5・listen_choose 2・phonics_sound 2・tpr_reflex 1）・🔓 Lesson 761 がひらいた！ | 15 |
| まとめ | mini-761-765 | 4 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（meaning_choose 7・expression_choose 5・phonics_sound 3）・🔓 Lesson 766 がひらいた！ | 13 |
| まとめ | mini-766-770 | 4 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（phonics_sound 2・meaning_choose 6・expression_choose 6・tpr_reflex 1）・🔓 Lesson 771 がひらいた！ | 13 |
| まとめ | mini-771-775 | 4 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（expression_choose 6・meaning_choose 7・phonics_sound 2）・🔓 Lesson 776 がひらいた！ | 14 |
| ボス | boss-1-780 | 4 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 75%） | 30 問（expression_choose 17・meaning_choose 11・listen_choose 2）・🔓 Lesson 781 がひらいた！ | 24 |
| まとめ | mini-781-785 | 4 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（expression_choose 6・phonics_sound 2・listen_choose 3・tpr_reflex 1・meaning_choose 3）・🔓 Lesson 786 がひらいた！ | 13 |
| まとめ | mini-786-790 | 4 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（tpr_reflex 2・expression_choose 6・phonics_sound 2・meaning_choose 5）・🔓 Lesson 791 がひらいた！ | 14 |
| まとめ | mini-791-795 | 4 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（phonics_sound 1・tpr_reflex 3・meaning_choose 5・expression_choose 6）・🔓 Lesson 796 がひらいた！ | 15 |
| まとめ | mini-796-800 | 4 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（tpr_reflex 2・expression_choose 6・listen_choose 1・phonics_sound 2・meaning_choose 4）・🔓 Lesson 801 がひらいた！ | 15 |
| まとめ | mini-801-805 | 5 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（expression_choose 4・spell 3・listen_choose 1・meaning_choose 2・phonics_sound 3・tpr_reflex 2）・🔓 Lesson 806 がひらいた！ | 18 |
| ボス | boss-1-810 | 5 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 75%） | 30 問（listen_choose 2・meaning_choose 5・spell 17・expression_choose 6）・🔓 Lesson 811 がひらいた！ | 21 |
| まとめ | mini-811-815 | 5 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（meaning_choose 2・expression_choose 4・spell 4・phonics_sound 1・tpr_reflex 4）・🔓 Lesson 816 がひらいた！ | 16 |
| まとめ | mini-816-820 | 5 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（spell 4・meaning_choose 1・expression_choose 4・phonics_sound 3・tpr_reflex 1・listen_choose 2）・🔓 Lesson 821 がひらいた！ | 15 |
| まとめ | mini-821-825 | 5 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（spell 7・tpr_reflex 3・listen_choose 2・meaning_choose 1・phonics_sound 1・expression_choose 1）・🔓 Lesson 826 がひらいた！ | 15 |
| まとめ | mini-826-830 | 5 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（tpr_reflex 3・spell 5・expression_choose 3・meaning_choose 3・phonics_sound 1）・🔓 Lesson 831 がひらいた！ | 15 |
| まとめ | mini-831-835 | 5 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（phonics_sound 1・expression_choose 3・tpr_reflex 2・spell 4・meaning_choose 5）・🔓 Lesson 836 がひらいた！ | 15 |
| ボス | boss-1-840 | 5 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 75%） | 30 問（meaning_choose 7・spell 13・expression_choose 9・listen_choose 1）・🔓 Lesson 841 がひらいた！ | 21 |
| まとめ | mini-841-845 | 5 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（meaning_choose 4・phonics_sound 2・spell 5・expression_choose 3・tpr_reflex 1）・🔓 Lesson 846 がひらいた！ | 14 |
| まとめ | mini-846-850 | 5 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（phonics_sound 2・spell 6・meaning_choose 3・expression_choose 1・tpr_reflex 3）・🔓 Lesson 851 がひらいた！ | 14 |
| まとめ | mini-851-855 | 5 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（phonics_sound 1・spell 5・expression_choose 4・tpr_reflex 3・meaning_choose 2）・🔓 Lesson 856 がひらいた！ | 15 |
| まとめ | mini-856-860 | 5 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（phonics_sound 1・spell 5・meaning_choose 4・listen_choose 1・expression_choose 2・tpr_reflex 2）・🔓 Lesson 861 がひらいた！ | 11 |
| まとめ | mini-861-865 | 5 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（expression_choose 3・spell 3・tpr_reflex 2・meaning_choose 6・phonics_sound 1）・🔓 Lesson 866 がひらいた！ | 16 |
| ボス | boss-1-870 | 5 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 75%） | 30 問（listen_choose 5・spell 9・expression_choose 10・meaning_choose 6）・🔓 Lesson 871 がひらいた！ | 22 |
| まとめ | mini-871-875 | 5 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（tpr_reflex 3・expression_choose 4・spell 5・meaning_choose 3）・🔓 Lesson 876 がひらいた！ | 15 |
| まとめ | mini-876-880 | 5 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（tpr_reflex 1・expression_choose 6・spell 5・listen_choose 2・meaning_choose 1）・🔓 Lesson 881 がひらいた！ | 13 |
| まとめ | mini-881-885 | 5 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（meaning_choose 3・spell 6・tpr_reflex 3・expression_choose 2・phonics_sound 1）・🔓 Lesson 886 がひらいた！ | 16 |
| まとめ | mini-886-890 | 5 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（meaning_choose 7・expression_choose 5・tpr_reflex 1・phonics_sound 1・spell 1）・🔓 Lesson 891 がひらいた！ | 21 |
| まとめ | mini-891-895 | 5 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（spell 5・meaning_choose 2・phonics_sound 1・tpr_reflex 2・expression_choose 5）・🔓 Lesson 896 がひらいた！ | 17 |
| ボス | boss-1-900 | 5 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 75%） | 30 問（spell 16・meaning_choose 6・expression_choose 7・listen_choose 1）・🔓 Lesson 901 がひらいた！ | 25 |
| まとめ | mini-901-905 | 5 | PASS | ごうかく！ せいかいりつ 100%（ごうかくライン 80%） | 15 問（expression_choose 3・listen_choose 1・spell 5・phonics_sound 2・tpr_reflex 2・meaning_choose 2）・🔓 Lesson 906 がひらいた！ | 16 |
