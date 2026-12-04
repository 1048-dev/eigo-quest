# Run 20 progress

## 2026-12-04 B（ロールプレイ台本の 形・エンジン・シミュレーション）＋ A の お手本（ワールド1 L1〜30）

### やった こと
- **データの 形**（`src/lib/domain/types.ts`）: `conversation.rolePlay = { partner, turns[], closing }`。
  1ターン = 相手の セリフ（en/ja）＋ 子どもの こたえ 2〜3こ（en/ja ＋ その こたえへの 相手の 反応 reply）＋ 任意の `other`（候補と ちがう ことを いった ときの ひとこと）。
  `〇〇` は 子どもが じぶんの ことば（なまえ・すきな もの）を 入れる ところ（I'm 〇〇. / I like 〇〇.）。
- **エンジン**（`roleplay.ts` の `rolePlayFromData`、`engine.ts` の `scriptedRolePlayReply`・`matchedOptionIndex`・`conversationMaxTurns`）:
  - `rolePlay` が あれば それを つかい、なければ run19 の くみたて（`buildRolePlay`）に もどる（フォールバックは そのまま）。
  - 候補に あたった → その 候補の reply ＋ つぎの セリフ。ちがう ことを いった → `other`（なければ「Oh, I see!」）＋ つぎの セリフ（ほめない）。だまった → 1かい だけ お手本。
  - 候補の えらびかた: ほかの 候補に ない ことば（red / blue）が あう ものを えらぶ。「I like green.」は「I like white balloons.」に せず〇〇 の 候補へ。「I'm Ken.」は「Hello! I'm 〇〇.」にも あう。同じ わりあいなら あった ことばが おおい ほう（"How are you, Riko?"）。
  - 相手（`pickConversationPartner`）は 台本の partner。さいだい ターンは 台本の ターン数 ＋ 2（6〜8）。API の 履歴は 12 → 20 まで のこす（さいだい 8 ターンでも 状態が きえない）。
  - 返事に `suggestionsJa`（候補の 日本語）を たした。かいわ 画面は 最初の ひとことの 日本語と 候補の 日本語を 出す。〇〇 が なまえ いがいの ときは「〇〇 には きみの こたえを いれてね」。きこえない ときの お手本の 読みあげで 〇〇 を 読まない。
- **シミュレーション**（`simulate.ts` の `rolePlayDataIssues`・`implausibleAnswer`・`simulateScripted`。check:data の conversation と vitest で うごく。**新しい きまりは rolePlay の ある レッスン だけ**、ほかは run19 の チェックの まま）:
  - 子どもの 候補が すぐ まえの 相手の セリフへの こたえに なって いるか（しつもんの 形 → こたえの 形: What color → いろ、How many → かず、Do you → Yes/No/I…、A or B → どちらか、Here you are → Thank、I'm sorry → That's OK、「I like Fridays. Your turn!」→「I like ～」 など）。しつもんでも よびかけでも ない セリフの あとの 候補も だめ。
  - ターン数（L1〜200 は 3〜4、それより あとは 4〜6）・候補 2〜3・日本語が ある・L1〜400 は 漢字なし。
  - なまえ: 相手が ほかの なまえを 名のらない・子どもを キャラの なまえで よばない（「Great job, Haru!」）・子どもが 相手 いがいの キャラに よびかけない・相手が じぶんを 3人称で いわない。「World 6」「Lesson 900」など ワールドの 話は どこにも 入れない。
  - 目標の 表現が ぜんぶ どこかの 候補に 出る・半分 いじょうの ターンに 目標の 候補が ある。
  - 子ども 6とおり（いつも 1・2・3 ばんめ／タップで〇〇の まま／だまる／ちがう こと）で すすめ、えらんだ 候補への 反応が かえる・台本の ターン数で おわる・候補を いえば その 候補だと わかる ことを しらべる。
  - QA の 例（L900 の「Congratulations on 900 lessons!」、L150 の「It's ten o'clock…」、「Great job, Haru!」、「Let's go to World 6!」）を みつける ことを テストで たしかめた（`tests/run20-roleplay.test.ts`）。
- **ワールド1（L1〜30）の 台本**（お手本）: `scripts/roleplay/world-01.ts` に 書き、`npm run roleplay:merge -- 1` で world-01.json に 入れた（aiTask.starterEn も 台本の さいしょの セリフに そろえる）。
  小1 なので 3〜4 ターン（3ターン 27・4ターン 3）。相手は いままでの 相手（goalJa の なまえ）と おなじ。日本語は ひらがな・カタカナ だけ。
  JSON と 元の ファイルが ずれて いないかは テストで しらべる。
- **3人レビュー**（run9 の 方法・A 先生／B ESL 専門家／C 声優 を べつべつに）: 2人 いじょうの 指摘 と 客観的な まちがい だけ なおした（38 か所）。きろくは `docs/run20/changes/world-01.md`。

### きめた こと
- 候補と ちがう ことを いった ときは「お手本を もう いちど」では なく、BRIEF の とおり やさしい ひとことで つぎへ すすむ（だまった ときだけ お手本）。ほめことばは つかわない。
- L2（さよならの レッスン）では とちゅうでも Goodbye! を いうので、とちゅうの さよならの チェックは「See you next time」だけに した。
- 〇〇 の 候補が 1ターンに 2つ あっても よい（Hello! I'm 〇〇. / Hi! I'm 〇〇.）。どちらに あたるかは 〇〇 の まえの ことばで きめる。
- L9 の 1〜10 を かぞえる 候補（10語）は lint の 文の 長さ warn が 出るが、かぞえる ことが この レッスンの 目標なので のこした。
- 新しい セリフの 音声は ブラウザの TTS（ElevenLabs は 来月 `npm run tts:generate` で ない ものだけ 作る）。

### たしかめた こと
- tsc: エラー 0。next build: 成功。check:data: 問題の ある データ 0（レッスン 1,200・問題 442,953）。english:lint: error 0（新しい セリフの warn は L3 の かたい 表現を なおし、L9 の かぞえる 候補 1つ だけ のこる）。
- vitest: 1かいめの ぜんぶ 実行で 3031/3032 成功（のこり 1つは 1,200 レッスンの かいわ テストが 重い PC で 30 秒を こえた → その テストだけ 120 秒に した）。
  2かいめの ぜんぶ 実行（next build と ならべて）では 重い テスト 4つ（絵を えらぶ 問題・選択肢・check:emoji・パスワード再設定）が 120 秒 などで 時間切れ。
  4つとも ひとつずつ 実行すると 成功（1かいめの ぜんぶ 実行でも 成功して いた）ので、PC の 重さに よる 時間切れで、今回の 変更の せいでは ない。
- check:all の e2e・a11y・links・render（本物の DB・ブラウザ）は 今回 うごかして いない。

### つぎ
- A: ワールド2 から 1 ワールドずつ `scripts/roleplay/world-NN.ts` を 書いて 3人レビュー → merge（小2 L201〜 は 4〜6 ターン）。
- C（選択肢の 意味の かさなり）・D（小1〜2 の 画面の 漢字）は まだ。
