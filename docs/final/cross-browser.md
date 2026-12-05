# ちがう ブラウザでの 確認（FINAL 2）

- 日時: 2026-12-05T14:17:21.156Z・サーバー: http://localhost:3640・`npx tsx scripts/cross-browser-check.ts`
- WebKit は iPhone 13 の エミュレーション（iOS Safari と おなじ エンジン）、Firefox・chromium は 390x844。
- robot ＝ にせものの 声・マイク（FAKE_MEDIA）、native ＝ その ブラウザの ほんものの 声・マイク（ヘッドレスなので 音は 出ない・マイクは きこえない）。

## ブラウザに ある もの

| エンジン | speechSynthesis | 声 | SpeechRecognition | AudioContext | mp3 | 画面 |
|---|---|---|---|---|---|---|
| chromium | あり | 4 | あり | あり | probably | 390x844@2 |
| webkit | なし | 0 | なし | なし | probably | 390x664@3 |
| firefox | あり | 6 | なし | あり | maybe | 390x844@2 |

## けっか

| エンジン | 場面 | けっか | 秒 | くわしく | 問題 |
|---|---|---|---|---|---|
| chromium | lesson1-robot | ✅ | 33 | ⭕20 / teacher_video:パート 30/30 / flashcards:カード 8 / tpr:めいれい 8 / phonics:ことば 4 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:3 ターン [📷](cross-browser/chromium-lesson1-robot.png) |  |
| chromium | lesson1-native | ❌ | 58 | 先生の 1 つめの パートが じぶんで おわった（14秒） [📷](cross-browser/chromium-lesson1-native.png) | とちゅうで 止まった: locator.waitFor: Timeout 30000ms exceeded. / [2m  - waiting for getByText('🎤✨').first() to be visible[22m |
| chromium | test-mini-1-5 | ✅ | 7 | ごうかく！ せいかいりつ 100%（ごうかくライン 80%）・expression_choose 5・meaning_choose 3・phonics_sound 3・listen_choose 4・🔓 Lesson 6 がひらいた！ [📷](cross-browser/chromium-test-mini-1-5.png) |  |
| chromium | recap-1 | ✅ | 16 | さいせい 0% → 12 秒で 9% [📷](cross-browser/chromium-recap-1.png) |  |
| chromium | map | ❌ | 4 | レッスンの リンク 0 [📷](cross-browser/chromium-map.png) | マップに レッスンの リンクが ない |
| chromium | gacha | ✅ | 9 | コイン 2000 → 1900 [📷](cross-browser/chromium-gacha.png) |  |
| chromium | parent | ✅ | 3 | とうろく → 子ども追加 OK [📷](cross-browser/chromium-parent.png) |  |
| webkit | lesson1-robot | ❌ | 29 |  [📷](cross-browser/webkit-lesson1-robot.png) | とちゅうで 止まった: page.waitForFunction: Timeout 10000ms exceeded. / pageerror: /localhost:3640/api/auth/me due to access control checks. / pageerror: /localhost:3640/api/map due to access control checks. / pageerror: /localhost:3640/api/treasure-alert due to access control checks. / pageerror: /localhost:3640/api/kana-mode due to access control checks. |
| webkit | lesson1-native | ❌ | 141 | 先生の 1 つめの パートが じぶんで おわった（30秒） [📷](cross-browser/webkit-lesson1-native.png) | とちゅうで 止まった: locator.click: Timeout 30000ms exceeded. / [2m  - waiting for getByTestId('teacher-skip')[22m / [2m    - waiting for element to be visible, enabled and stable[22m / pageerror: /localhost:3640/api/auth/me due to access control checks. / pageerror: /localhost:3640/api/map due to access control checks. / pageerror: /localhost:3640/api/treasure-alert due to access control checks. / pageerror: /localhost:3640/api/kana-mode due to access control checks. |
| webkit | test-mini-1-5 | ❌ | 8 |  [📷](cross-browser/webkit-test-mini-1-5.png) | とちゅうで 止まった: テストが わからない: {"success":false,"ok":false,"error":"まだ ロック されているよ"} |
| webkit | recap-1 | ❌ | 22 | さいせい 0% → 12 秒で 0% [📷](cross-browser/webkit-recap-1.png) | ▶ で すすまない（0% → 0%） |
| webkit | map | ❌ | 48 | レッスンの リンク 1 [📷](cross-browser/webkit-map.png) | pageerror: /localhost:3640/api/auth/me due to access control checks. / pageerror: /localhost:3640/api/map due to access control checks. / pageerror: /localhost:3640/api/treasure-alert due to access control checks. / pageerror: /localhost:3640/api/kana-mode due to access control checks. |
| webkit | gacha | ❌ | 17 | コイン 2000 → 2000 [📷](cross-browser/webkit-gacha.png) | 召喚しても コインが へらない（召喚できて いない） / pageerror: /localhost:3640/api/auth/me due to access control checks. / pageerror: /localhost:3640/api/map due to access control checks. / pageerror: /localhost:3640/api/treasure-alert due to access control checks. / pageerror: /localhost:3640/api/kana-mode due to access control checks. |
| webkit | parent | ❌ | 77 |  [📷](cross-browser/webkit-parent.png) | とちゅうで 止まった: locator.waitFor: Timeout 30000ms exceeded. / [2m  - waiting for getByRole('form', { name: 'お子さまを追加' }).or(getByRole('button', { name: '＋ お子さまを追加' })).first() to be visible[22m |
| firefox | lesson1-robot | ✅ | 54 | ⭕20 / teacher_video:パート 30/30 / flashcards:カード 8 / tpr:めいれい 8 / phonics:ことば 4 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:3 ターン [📷](cross-browser/firefox-lesson1-robot.png) |  |
| firefox | lesson1-native | ✅ | 72 | ⭕20 / flashcards:カード 8 / tpr:めいれい 8 / phonics:ことば 4 / school_expressions:書きとり 0 / pronunciation:ことば 4（マイクなし「いえたよ！」/「つぎへ」4） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:3 ターン / 先生の 1 つめの パートが じぶんで おわった（15秒） / 🎤 ボタン なし（マイクが ない ブラウザ）→ タップ [📷](cross-browser/firefox-lesson1-native.png) |  |
| firefox | test-mini-1-5 | ✅ | 10 | ごうかく！ せいかいりつ 100%（ごうかくライン 80%）・listen_choose 4・expression_choose 6・phonics_sound 1・meaning_choose 4・🔓 Lesson 6 がひらいた！ [📷](cross-browser/firefox-test-mini-1-5.png) |  |
| firefox | recap-1 | ✅ | 16 | さいせい 0% → 12 秒で 9% [📷](cross-browser/firefox-recap-1.png) |  |
| firefox | map | ❌ | 6 | レッスンの リンク 0 [📷](cross-browser/firefox-map.png) | マップに レッスンの リンクが ない |
| firefox | gacha | ✅ | 11 | コイン 2000 → 1900 [📷](cross-browser/firefox-gacha.png) |  |
| firefox | parent | ✅ | 4 | とうろく → 子ども追加 OK [📷](cross-browser/firefox-parent.png) |  |
