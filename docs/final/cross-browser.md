# ちがう ブラウザでの 確認（FINAL 2）

- 日時: firefox 2026-12-05T15:14:01.459Z・サーバー: http://localhost:3640・`npx tsx scripts/cross-browser-check.ts --engines <chromium,webkit,firefox>`
- けっか: 7 場面・✅ 6・❌ 1
- WebKit は iPhone 13 の エミュレーション（iOS Safari と おなじ エンジン）、Firefox・chromium は 390x844。
- robot ＝ にせものの 声・マイク（FAKE_MEDIA）、native ＝ その ブラウザの ほんものの 声・マイク（ヘッドレスなので 音は 出ない・マイクは きこえない）。

## ブラウザに ある もの

| エンジン | speechSynthesis | 声 | SpeechRecognition | AudioContext | mp3 | 画面 |
|---|---|---|---|---|---|---|
| firefox | あり | 6 | なし | あり | maybe | 390x844@2 |

- Windows の Playwright WebKit には speechSynthesis・AudioContext・マイクが ない（ほんものの iPhone の Safari には speechSynthesis と webkitSpeechRecognition が ある）。
  なので WebKit の native は「声も マイクも ない 端末」の 確認に なる（エマ先生の 声は mp3 の <audio>）。
- とちゅうで おちて たてなおした ブラウザ: なし
- WebKit が ページを うつる ときに 出す「… due to access control checks.」（とちゅうで やめた 読みこみ）は エラーに かぞえない: 0 回

## けっか

| エンジン | 場面 | けっか | 秒 | くわしく | 問題 |
|---|---|---|---|---|---|
| firefox | lesson1-robot | ✅ | 65 | ⭕20 / teacher_video:パート 30/30 / flashcards:カード 8 / tpr:めいれい 8 / phonics:ことば 4 / school_expressions:書きとり 0 / pronunciation:ことば 4（⭐⭐⭐） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:3 ターン [📷](cross-browser/firefox-lesson1-robot.png) |  |
| firefox | lesson1-native | ✅ | 63 | ⭕20 / flashcards:カード 8 / tpr:めいれい 8 / phonics:ことば 4 / school_expressions:書きとり 0 / pronunciation:ことば 4（マイクなし「いえたよ！」/「つぎへ」4） / quiz:8 問 / speed_listening:12 問（3 ラウンド） / conversation:3 ターン / 先生の 1 つめの パートが じぶんで おわった（14秒） / 🎤 ボタン なし（マイクが ない ブラウザ）→ タップ [📷](cross-browser/firefox-lesson1-native.png) |  |
| firefox | test-mini-1-5 | ✅ | 15 | ごうかく！ せいかいりつ 100%（ごうかくライン 80%）・meaning_choose 4・expression_choose 6・tpr_reflex 1・listen_choose 2・phonics_sound 2・🔓 Lesson 6 がひらいた！ [📷](cross-browser/firefox-test-mini-1-5.png) |  |
| firefox | recap-1 | ✅ | 18 | さいせい 1% → 12 秒で 10% [📷](cross-browser/firefox-recap-1.png) |  |
| firefox | map | ✅ | 6 | ステージ 132・クリアずみ レッスン 12・レッスン13 AVAILABLE → タップで /lesson/13 [📷](cross-browser/firefox-map.png) |  |
| firefox | gacha | ✅ | 10 | コイン 2000 → 1900 [📷](cross-browser/firefox-gacha.png) |  |
| firefox | parent | ❌ | 5 | とうろく → 子ども追加 OK [📷](cross-browser/firefox-parent.png) | 文字が 16px より 小さい 入力欄（iPhone で ズームする）: /parent limit-cmxajz3yn002ptkd45hxmssil（14px） |
