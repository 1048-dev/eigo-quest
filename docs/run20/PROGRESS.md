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

## 2026-12-04 A（ワールド2〜4・L31〜120 の ロールプレイ台本）

### やった こと
- `scripts/roleplay/world-02.ts`・`world-03.ts`・`world-04.ts` に 台本を 書き、`npm run roleplay:merge -- 2 / 3 / 4` で world-02〜04.json に 入れた（aiTask.starterEn も 台本の さいしょの セリフに）。
  - 小1 なので 3〜4 ターン。QA で「かいわが みじかい」と いわれたので、ワールド1 より 4ターンを ふやした（ワールド2: 3ターン 10・4ターン 20／ワールド3: 13・17／ワールド4: 7・23）。
  - 1ターン 2〜3 の こたえ、こたえ ごとに 相手の 反応。相手は いままでの 相手（goalJa の なまえ）と おなじ。日本語は ひらがな・カタカナ だけ。
  - しつもんの 目標（What do you like? / What's your name? / What letter is this? / Who are you? など）は「Now you ask me!」の ターンで 子どもが きく。
- **3人レビュー**（run9 の 方法・A 先生／B ESL 専門家／C 声優 を べつべつに）: 2人 いじょうの 指摘 と 客観的な まちがい だけ なおした。
  きろくは `docs/run20/changes/world-02.md`（17 か所）・`world-03.md`（14 行・16 か所）・`world-04.md`（12 行）。
  例: L109 みちを しって いる フクロウの「Come with me!」が ぎゃく、TTS が 1もじずつ よむ おそれの ある「Grr!」→「Roar!」、L67・69・70 の「Here's … Here you are.」の くりかえし など。
- english:lint の phrasebook error 9（ステージ1 では「Here you go」で なく「Here you are」）を なおした（L37・L60・L92・L95・L98。子どもの 候補は「Sure! Here's M.」「OK! Here's T.」「OK! Here are the scissors.」に して ほかの 候補と かさならないように）。
  L84 の 反応「Wow, nice!」→「Oh, nice!」（L6 の「Wow. Nice」との 書きかたの ゆれ warn）。
- `tests/run20-roleplay.test.ts`: JSON と 台本ファイルが おなじかを ワールド1〜4（120 レッスン）で しらべ、L1〜120 が ぜんぶ 台本つき・3〜4 ターンで ある ことを たしかめる ように した。
- `docs/phrasebook.md` を `npm run phrasebook:doc` で 作りなおした（新しい セリフが ふえたため）。

### きめた こと
- 3つの ワールドを 1つずつ べつの 作業で 同時に 書き、それぞれ チェックが 0 に なるまで なおしてから レビューした（ワールドごとに 書いて レビューする やりかたは BRIEF の まま）。
- チェックの きまりに あわせた 書きかた:
  - 「Where…?」の あとに「Let's go to the ～.」だけの こたえは おかない（to が ばしょの ことばに 入って いない）。
  - 「This is my friend, Riko.」は 子どもへの よびかけと みなされるので つかわない。
  - 「Do you…?」で はじまる セリフの あとは Yes/No で はじまる こたえに する。L80 の「Do you want a star or a heart?」は「A star or a heart?」に した。
  - 「What's this?」の あとでは「I don't know.」「Hint, please.」が こたえと みなされないので、L101・102・105 は セリフの さいごに「Guess!」を つけた。
  - 同じ ターンの 候補が「too」「so」の ような みじかい ことばしか ちがわないと、いっても その 候補に ならない（L34・67・79・113）ので、ことばを かえた。
- チェックの きまり（`simulate.ts`）は 今回 かえて いない。

### たしかめた こと
- ワールド2・3・4 の シミュレーション（rolePlayDataIssues ＋ simulateScripted）: どれも 問題 0。`roleplay:merge -- N --check` も 一致。
- check:data: 問題の ある データ 0（レッスン 1,200・問題 442,953）。english:lint: error 0／warn 458（前回と おなじ。新しい セリフの warn は L9 の かぞえる 候補 だけ）。
- tsc: エラー 0。next build: 成功。
- vitest: ぜんぶ 実行で 3031/3032 成功。のこりの 1つ（check:emoji の テスト）は 重い PC での 時間切れ（前回と おなじ）で、ひとつだけ 実行すると 成功した（6/6）。
  1かいめの ぜんぶ 実行では phrasebook.md が ふるい ことも 見つかったので、作りなおして 成功（28/28）。
- check:all の e2e・a11y・links・render（本物の DB・ブラウザ）は 今回も うごかして いない。

### つぎ
- A: ワールド5（L121〜150）から。小2 の L201〜 は 4〜6 ターン。
- C（選択肢の 意味の かさなり）・D（小1〜2 の 画面の 漢字）は まだ。
