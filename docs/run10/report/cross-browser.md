# ちがう ブラウザでの 確認（FINAL 2）

- 日時: webkit 2026-12-31T13:43:43.788Z・firefox 2026-12-31T13:47:18.907Z・サーバー: http://localhost:3700・`npx tsx scripts/cross-browser-check.ts --engines <chromium,webkit,firefox>`
- けっか: 14 場面・✅ 14・❌ 0
- WebKit は iPhone 13 の エミュレーション（iOS Safari と おなじ エンジン）、Firefox・chromium は 390x844。
- robot ＝ にせものの 声・マイク（FAKE_MEDIA）、native ＝ その ブラウザの ほんものの 声・マイク（ヘッドレスなので 音は 出ない・マイクは きこえない）。

## ブラウザに ある もの

| エンジン | speechSynthesis | 声 | SpeechRecognition | AudioContext | mp3 | 画面 |
|---|---|---|---|---|---|---|
| webkit | なし | 0 | なし | なし | probably | 390x664@3 |
| firefox | あり | 6 | なし | あり | maybe | 390x844@2 |

- Windows の Playwright WebKit には speechSynthesis・AudioContext・マイクが ない（ほんものの iPhone の Safari には speechSynthesis と webkitSpeechRecognition が ある）。
  なので WebKit の native は「声も マイクも ない 端末」の 確認に なる（エマ先生の 声は mp3 の <audio>）。
- とちゅうで おちて たてなおした ブラウザ: なし
- WebKit が ページを うつる ときに 出す「… due to access control checks.」（とちゅうで やめた 読みこみ）は エラーに かぞえない: 0 回

## けっか

| エンジン | 場面 | けっか | 秒 | くわしく | 問題 |
|---|---|---|---|---|---|
| webkit | lesson1-robot | ✅ | 266 | ⭕20 / teacher_video:パート 30/30 / flashcards:カード 8 / tpr:めいれい 8 / phonics:ことば 4 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:3 ターン / 先生 5: とばすを もういちど おした [📷](../../../.tmp/check-all/cross-browser/webkit-lesson1-robot.png) |  |
| webkit | lesson1-native | ✅ | 252 | ⭕20 / flashcards:カード 8 / tpr:めいれい 8 / phonics:ことば 4 / school_expressions:書きとり 0 / pronunciation:ことば 4（マイクなし「いえたよ！」/「つぎへ」4） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:3 ターン / 先生の 1 つめの パートが じぶんで おわった（16秒） / 🎤 ボタン なし（マイクが ない ブラウザ）→ タップ [📷](../../../.tmp/check-all/cross-browser/webkit-lesson1-native.png) |  |
| webkit | test-mini-1-5 | ✅ | 54 | ごうかく！ せいかいりつ 100%（ごうかくライン 80%）・phonics_sound 3・meaning_choose 5・expression_choose 5・tpr_reflex 1・listen_choose 1・🔓 Lesson 6 がひらいた！ [📷](../../../.tmp/check-all/cross-browser/webkit-test-mini-1-5.png) |  |
| webkit | recap-1 | ✅ | 30 | さいせい 1% → 12 秒で 10% / じどうで はじまらず ▶ を おした [📷](../../../.tmp/check-all/cross-browser/webkit-recap-1.png) |  |
| webkit | map | ✅ | 25 | ステージ 132・クリアずみ レッスン 12・レッスン13 AVAILABLE → タップで /lesson/13 [📷](../../../.tmp/check-all/cross-browser/webkit-map.png) |  |
| webkit | gacha | ✅ | 24 | コイン 2000 → 1900 [📷](../../../.tmp/check-all/cross-browser/webkit-gacha.png) |  |
| webkit | parent | ✅ | 15 | とうろく → 子ども追加 OK / とうろく API 201（1秒） [📷](../../../.tmp/check-all/cross-browser/webkit-parent.png) |  |
| firefox | lesson1-robot | ✅ | 73 | ⭕20 / teacher_video:パート 30/30 / flashcards:カード 8 / tpr:めいれい 8 / phonics:ことば 4 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:3 ターン [📷](../../../.tmp/check-all/cross-browser/firefox-lesson1-robot.png) |  |
| firefox | lesson1-native | ✅ | 81 | ⭕20 / flashcards:カード 8 / tpr:めいれい 8 / phonics:ことば 4 / school_expressions:書きとり 0 / pronunciation:ことば 4（マイクなし「いえたよ！」/「つぎへ」4） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:3 ターン / 先生の 1 つめの パートが じぶんで おわった（14秒） / 🎤 ボタン なし（マイクが ない ブラウザ）→ タップ [📷](../../../.tmp/check-all/cross-browser/firefox-lesson1-native.png) |  |
| firefox | test-mini-1-5 | ✅ | 15 | ごうかく！ せいかいりつ 100%（ごうかくライン 80%）・expression_choose 6・phonics_sound 2・listen_choose 3・tpr_reflex 1・meaning_choose 3・🔓 Lesson 6 がひらいた！ [📷](../../../.tmp/check-all/cross-browser/firefox-test-mini-1-5.png) |  |
| firefox | recap-1 | ✅ | 18 | さいせい 1% → 12 秒で 10% [📷](../../../.tmp/check-all/cross-browser/firefox-recap-1.png) |  |
| firefox | map | ✅ | 7 | ステージ 132・クリアずみ レッスン 12・レッスン13 AVAILABLE → タップで /lesson/13 [📷](../../../.tmp/check-all/cross-browser/firefox-map.png) |  |
| firefox | gacha | ✅ | 10 | コイン 2000 → 1900 [📷](../../../.tmp/check-all/cross-browser/firefox-gacha.png) |  |
| firefox | parent | ✅ | 5 | とうろく → 子ども追加 OK / とうろく API 201（0秒） [📷](../../../.tmp/check-all/cross-browser/firefox-parent.png) |  |
