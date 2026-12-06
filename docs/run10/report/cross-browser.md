# ちがう ブラウザでの 確認（FINAL 2）

- 日時: chromium 2026-12-05T15:38:33.820Z・webkit 2026-12-06T16:42:29.603Z・firefox 2026-12-06T16:45:54.729Z・サーバー: http://localhost:3700・`npx tsx scripts/cross-browser-check.ts --engines <chromium,webkit,firefox>`
- けっか: 21 場面・✅ 20・❌ 1
- WebKit は iPhone 13 の エミュレーション（iOS Safari と おなじ エンジン）、Firefox・chromium は 390x844。
- robot ＝ にせものの 声・マイク（FAKE_MEDIA）、native ＝ その ブラウザの ほんものの 声・マイク（ヘッドレスなので 音は 出ない・マイクは きこえない）。

## ブラウザに ある もの

| エンジン | speechSynthesis | 声 | SpeechRecognition | AudioContext | mp3 | 画面 |
|---|---|---|---|---|---|---|
| chromium | あり | 4 | あり | あり | probably | 390x844@2 |
| webkit | なし | 0 | なし | なし | probably | 390x664@3 |
| firefox | あり | 6 | なし | あり | maybe | 390x844@2 |

- Windows の Playwright WebKit には speechSynthesis・AudioContext・マイクが ない（ほんものの iPhone の Safari には speechSynthesis と webkitSpeechRecognition が ある）。
  なので WebKit の native は「声も マイクも ない 端末」の 確認に なる（エマ先生の 声は mp3 の <audio>）。
- とちゅうで おちて たてなおした ブラウザ: なし
- WebKit が ページを うつる ときに 出す「… due to access control checks.」（とちゅうで やめた 読みこみ）は エラーに かぞえない: 16 回

## けっか

| エンジン | 場面 | けっか | 秒 | くわしく | 問題 |
|---|---|---|---|---|---|
| chromium | lesson1-robot | ✅ | 37 | ⭕20 / teacher_video:パート 30/30 / flashcards:カード 8 / tpr:めいれい 8 / phonics:ことば 4 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:3 ターン [📷](../../final/cross-browser/chromium-lesson1-robot.png) |  |
| chromium | lesson1-native | ✅ | 72 | ⭕20 / flashcards:カード 8 / tpr:めいれい 8 / phonics:ことば 4 / school_expressions:書きとり 0 / pronunciation:ことば 4（マイクなし「いえたよ！」/「つぎへ」4） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:3 ターン / 先生の 1 つめの パートが じぶんで おわった（14秒） / 🎤 は きこえず → タップ [📷](../../final/cross-browser/chromium-lesson1-native.png) |  |
| chromium | test-mini-1-5 | ✅ | 6 | ごうかく！ せいかいりつ 100%（ごうかくライン 80%）・expression_choose 6・listen_choose 2・phonics_sound 1・meaning_choose 5・tpr_reflex 1・🔓 Lesson 6 がひらいた！ [📷](../../final/cross-browser/chromium-test-mini-1-5.png) |  |
| chromium | recap-1 | ✅ | 18 | さいせい 1% → 12 秒で 10% [📷](../../final/cross-browser/chromium-recap-1.png) |  |
| chromium | map | ✅ | 5 | ステージ 132・クリアずみ レッスン 12・レッスン13 AVAILABLE → タップで /lesson/13 [📷](../../final/cross-browser/chromium-map.png) |  |
| chromium | gacha | ✅ | 10 | コイン 2000 → 1900 [📷](../../final/cross-browser/chromium-gacha.png) |  |
| chromium | parent | ✅ | 5 | とうろく → 子ども追加 OK [📷](../../final/cross-browser/chromium-parent.png) |  |
| webkit | lesson1-robot | ✅ | 220 | ⭕13 ⏱4 / teacher_video:パート 30/30 / flashcards:カード 8 / tpr:めいれい 8 / phonics:ことば 4 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:10 問（3 ラウンド） / conversation:3 ターン / 3.5 秒 いじょう かかって ❌（PC が 重い・ロボットが おそい）1: tpr_reflex=a（7818ms）❌ 「Stop!」は「とまって！」。からだを うごかしながら いうと おぼえやすいよ。 [📷](../../../.tmp/check-all/cross-browser/webkit-lesson1-robot.png) |  |
| webkit | lesson1-native | ✅ | 164 | ⭕20 / flashcards:カード 8 / tpr:めいれい 8 / phonics:ことば 4 / school_expressions:書きとり 0 / pronunciation:ことば 4（マイクなし「いえたよ！」/「つぎへ」4） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:3 ターン / 先生の 1 つめの パートが じぶんで おわった（15秒） / 🎤 ボタン なし（マイクが ない ブラウザ）→ タップ [📷](../../../.tmp/check-all/cross-browser/webkit-lesson1-native.png) |  |
| webkit | test-mini-1-5 | ✅ | 30 | ごうかく！ せいかいりつ 100%（ごうかくライン 80%）・meaning_choose 5・expression_choose 5・listen_choose 4・phonics_sound 1・🔓 Lesson 6 がひらいた！ [📷](../../../.tmp/check-all/cross-browser/webkit-test-mini-1-5.png) |  |
| webkit | recap-1 | ❌ | 37 | さいせい 3% → 12 秒で 3% / じどうで はじまらず ▶ を おした [📷](../../../.tmp/check-all/cross-browser/webkit-recap-1.png) | ▶ で すすまない（3% → 3%） |
| webkit | map | ✅ | 40 | ステージ 132・クリアずみ レッスン 12・レッスン13 AVAILABLE → タップで /lesson/13 [📷](../../../.tmp/check-all/cross-browser/webkit-map.png) |  |
| webkit | gacha | ✅ | 18 | コイン 2000 → 1900 [📷](../../../.tmp/check-all/cross-browser/webkit-gacha.png) |  |
| webkit | parent | ✅ | 54 | とうろく → 子ども追加 OK / とうろく API 201（6秒） [📷](../../../.tmp/check-all/cross-browser/webkit-parent.png) |  |
| firefox | lesson1-robot | ✅ | 76 | ⭕20 / teacher_video:パート 30/30 / flashcards:カード 8 / tpr:めいれい 8 / phonics:ことば 4 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:3 ターン [📷](../../../.tmp/check-all/cross-browser/firefox-lesson1-robot.png) |  |
| firefox | lesson1-native | ✅ | 68 | ⭕20 / flashcards:カード 8 / tpr:めいれい 8 / phonics:ことば 4 / school_expressions:書きとり 0 / pronunciation:ことば 4（マイクなし「いえたよ！」/「つぎへ」4） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:3 ターン / 先生の 1 つめの パートが じぶんで おわった（14秒） / 🎤 ボタン なし（マイクが ない ブラウザ）→ タップ [📷](../../../.tmp/check-all/cross-browser/firefox-lesson1-native.png) |  |
| firefox | test-mini-1-5 | ✅ | 8 | ごうかく！ せいかいりつ 100%（ごうかくライン 80%）・expression_choose 6・listen_choose 4・tpr_reflex 2・meaning_choose 3・🔓 Lesson 6 がひらいた！ [📷](../../../.tmp/check-all/cross-browser/firefox-test-mini-1-5.png) |  |
| firefox | recap-1 | ✅ | 18 | さいせい 1% → 12 秒で 10% [📷](../../../.tmp/check-all/cross-browser/firefox-recap-1.png) |  |
| firefox | map | ✅ | 6 | ステージ 132・クリアずみ レッスン 12・レッスン13 AVAILABLE → タップで /lesson/13 [📷](../../../.tmp/check-all/cross-browser/firefox-map.png) |  |
| firefox | gacha | ✅ | 9 | コイン 2000 → 1900 [📷](../../../.tmp/check-all/cross-browser/firefox-gacha.png) |  |
| firefox | parent | ✅ | 4 | とうろく → 子ども追加 OK / とうろく API 201（0秒） [📷](../../../.tmp/check-all/cross-browser/firefox-parent.png) |  |
