# ちがう ブラウザでの 確認（FINAL 2）

- 日時: webkit 2026-12-21T09:42:17.299Z・firefox 2026-12-21T09:46:13.555Z・サーバー: http://localhost:3700・`npx tsx scripts/cross-browser-check.ts --engines <chromium,webkit,firefox>`
- けっか: 14 場面・✅ 12・❌ 2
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
- WebKit が ページを うつる ときに 出す「… due to access control checks.」（とちゅうで やめた 読みこみ）は エラーに かぞえない: 12 回

## けっか

| エンジン | 場面 | けっか | 秒 | くわしく | 問題 |
|---|---|---|---|---|---|
| webkit | lesson1-robot | ✅ | 276 | ⭕20 / teacher_video:パート 30/30 / flashcards:カード 8 / tpr:めいれい 8 / phonics:ことば 4 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:3 ターン [📷](../../../.tmp/check-all/cross-browser/webkit-lesson1-robot.png) |  |
| webkit | lesson1-native | ✅ | 218 | ⭕20 / flashcards:カード 8 / tpr:めいれい 8 / phonics:ことば 4 / school_expressions:書きとり 0 / pronunciation:ことば 4（マイクなし「いえたよ！」/「つぎへ」4） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:3 ターン / 先生の 1 つめの パートが じぶんで おわった（16秒） / 🎤 ボタン なし（マイクが ない ブラウザ）→ タップ [📷](../../../.tmp/check-all/cross-browser/webkit-lesson1-native.png) |  |
| webkit | test-mini-1-5 | ✅ | 31 | ごうかく！ せいかいりつ 100%（ごうかくライン 80%）・phonics_sound 1・listen_choose 2・meaning_choose 4・expression_choose 6・tpr_reflex 2・🔓 Lesson 6 がひらいた！ [📷](../../../.tmp/check-all/cross-browser/webkit-test-mini-1-5.png) |  |
| webkit | recap-1 | ✅ | 24 | さいせい 1% → 12 秒で 10% [📷](../../../.tmp/check-all/cross-browser/webkit-recap-1.png) |  |
| webkit | map | ✅ | 22 | ステージ 132・クリアずみ レッスン 12・レッスン13 AVAILABLE → タップで /lesson/13 [📷](../../../.tmp/check-all/cross-browser/webkit-map.png) |  |
| webkit | gacha | ✅ | 14 | コイン 2000 → 1900 [📷](../../../.tmp/check-all/cross-browser/webkit-gacha.png) |  |
| webkit | parent | ❌ | 74 | とうろく API こたえ なし [📷](../../../.tmp/check-all/cross-browser/webkit-parent.png) | とちゅうで 止まった: とうろく → /parent に いかない（メッセージ なし） |
| firefox | lesson1-robot | ✅ | 70 | ⭕20 / teacher_video:パート 30/30 / flashcards:カード 8 / tpr:めいれい 8 / phonics:ことば 4 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:3 ターン [📷](../../../.tmp/check-all/cross-browser/firefox-lesson1-robot.png) |  |
| firefox | lesson1-native | ✅ | 80 | ⭕20 / flashcards:カード 8 / tpr:めいれい 8 / phonics:ことば 4 / school_expressions:書きとり 0 / pronunciation:ことば 4（マイクなし「いえたよ！」/「つぎへ」4） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:3 ターン / 先生の 1 つめの パートが じぶんで おわった（14秒） / 🎤 ボタン なし（マイクが ない ブラウザ）→ タップ [📷](../../../.tmp/check-all/cross-browser/firefox-lesson1-native.png) |  |
| firefox | test-mini-1-5 | ✅ | 19 | ごうかく！ せいかいりつ 100%（ごうかくライン 80%）・expression_choose 5・listen_choose 5・meaning_choose 1・phonics_sound 3・tpr_reflex 1・🔓 Lesson 6 がひらいた！ [📷](../../../.tmp/check-all/cross-browser/firefox-test-mini-1-5.png) |  |
| firefox | recap-1 | ✅ | 21 | さいせい 1% → 12 秒で 10% [📷](../../../.tmp/check-all/cross-browser/firefox-recap-1.png) |  |
| firefox | map | ❌ | 14 | ステージ 132・クリアずみ レッスン 12・レッスン13 AVAILABLE → タップで /lesson/13 [📷](../../../.tmp/check-all/cross-browser/firefox-map.png) | console.error: [JavaScript Error: "downloadable font: download failed (font-family: "M PLUS Rounded 1c" style:normal weight:800 width:100 src index:0): status=2152398850 source: http://localhost:3700/_next/static/me |
| firefox | gacha | ✅ | 12 | コイン 2000 → 1900 [📷](../../../.tmp/check-all/cross-browser/firefox-gacha.png) |  |
| firefox | parent | ✅ | 8 | とうろく → 子ども追加 OK / とうろく API 201（1秒） [📷](../../../.tmp/check-all/cross-browser/firefox-parent.png) |  |
