# world 38: 指摘 298（欄 147・2人 いじょう 83・objective 73）

## L1111 conversation.lines[0].ja  votes=2 OBJ
before: 見て！ みどりの 丘、石の かべ、それに 羊が いっぱい！
- B* [objective] → 見て！ みどりの おか、石の かべ、それに 羊が いっぱい！
    丘 is not an elementary-school kanji (junior high); use kana as segments already do (おか)
- C* [objective] → 見て！ みどりの おか、石の かべ、それに 羊が いっぱい！
    丘 is not an elementary-school kanji; segments already write おか

## L1112 conversation.lines[6].ja  votes=2 OBJ
before: もう わくわくが とまらない！ ハートの丘に のぼって、にじを ちかくで 見たいんだ。
- B* [objective] → もう わくわくが とまらない！ ハートの おかに のぼって、にじを ちかくで 見たいんだ。
    丘 is not an elementary kanji; segments[7] already writes ハートの おか
- C* [objective] → もう わくわくが とまらない！ ハートの おかに のぼって、にじを ちかくで 見たいんだ。
    丘 is not an elementary kanji; segments[7].subtitleJa already uses ハートの おか

## L1113 tpr[2].action  votes=3 OBJ
before: ゆっくり 深呼吸 する
- A* [objective] → ゆっくり しんこきゅう する
    grade-6 kanji (呼・吸) in child-facing Japanese; use kana
- B* [objective] → ゆっくり しんこきゅう する
    呼・吸 are grade-6 kanji; the rest of the lesson writes しんこきゅう
- C* [objective] → ゆっくり しんこきゅう する
    呼・吸 are grade-6 kanji; rest of the lesson writes しんこきゅう

## L1114 conversation.rolePlay.turns[1].answers[1].en  votes=2 OBJ
before: At first I felt shy, but a boy helped me up.
- A* [objective] → At first I felt shy, but a girl helped me up.
    In the story a girl helps Riko up; the boy is the one who says the puddle catches everybody
- B* [objective] → At first I felt shy, but a girl helped me up.
    In the story a girl helped Riko up and lent her a towel; the boy only called out that the puddle catches everybody

## L1114 conversation.rolePlay.turns[1].answers[1].ja  votes=2 OBJ
before: さいしょは はずかしかったけど、おとこのこが おこして くれたの。
- A* [objective] → さいしょは はずかしかったけど、おんなのこが おこして くれたの。
    Match the story and the fixed English: a girl helped her up
- B* [objective] → さいしょは はずかしかったけど、おんなのこが おこして くれたの。
    Matches the story: a girl helped Riko up (pair with the en fix)

## L1114 conversation.rolePlay.turns[1].answers[1].reply.en  votes=2 OBJ
before: How nice! He said that puddle catches everybody.
- A* [objective] → How nice! And a boy said that puddle catches everybody.
    'He' now has no referent once the helper is the girl; the boy said the puddle line
- B* [objective] → How nice! And a boy said that puddle catches everybody.
    After the answer is fixed to 'a girl', 'He' has no referent; the boy is a different child

## L1114 conversation.rolePlay.turns[1].answers[1].reply.ja  votes=2 OBJ
before: やさしいね！ あの みずたまりでは だれでも すべるって いってたよ。
- A* [objective] → やさしいね！ おとこのこも、あの みずたまりでは だれでも すべるって いってたよ。
    Match fixed English (a boy said the puddle line)
- B* [objective] → やさしいね！ それに おとこのこが、あの みずたまりでは だれでも すべるって いってたよ。
    Keeps the reply consistent with the girl/boy fix and makes clear who said it

## L1116 phonics.tipJa  votes=3 OBJ
before: 句動詞は 2つの ことばで 1つの いみ。cheer up（げんきを だす。cheer‿up は「チアラップ」と つなげる）、calm down（おちつく）、make up（なかなおり する）。うしろの 小さな ことば（UP・DOWN）を つよく いおう。
- A* [objective] → 2つの ことばで 1つの いみに なる ことばだよ。cheer up（げんきを だす。cheer‿up は「チアラップ」と つなげる）、calm down（おちつく）、make up（なかなおり する）。うしろの 小さな ことば（UP・DOWN）を つよく いおう。
    句動詞 is grammar jargon with grade-6 kanji 詞 in a child-facing tip
- B* [objective] → 2つの ことばで 1つの いみに なる ことばだよ。cheer up（げんきを だす。cheer‿up は「チアラップ」と つなげる）、calm down（おちつく）、make up（なかなおり する）。うしろの 小さな ことば（UP・DOWN）を つよく いおう。
    句動詞 is grammar jargon and 詞 is a grade-6 kanji; segments[9] already explains it in child words
- C* [objective] → 2つの ことばで 1つの いみに なる ことばが あるよ。cheer up（げんきを だす。cheer‿up は「チアラップ」と つなげる）、calm down（おちつく）、make up（なかなおり する）。うしろの 小さな ことば（UP・DOWN）を つよく いおう。
    句動詞 is grammar jargon and 詞 is a grade-6 kanji; this tip is child-facing. Use the same child words as segments[9].subtitleJa

## L1116 teacher.segments[5].subtitleJa  votes=3 OBJ
before: rain cloud。雨を ふらせる くらい 雲。ここでは かなしい こころの しるし だよ。雨雲！
- A* [ja] → rain cloud。雨を ふらせる、くらい 色の 雲。ここでは かなしい こころの しるし だよ。雨雲！
    '雨を ふらせる くらい 雲' reads as 'a cloud about enough to make rain' (くらい = degree), not 'dark cloud'
- B* [ja] → rain cloud。雨を ふらせる、くろっぽい 雲。ここでは かなしい こころの しるし だよ。雨雲！
    くらい 雲 reads as '~enough to make rain' (degree くらい), not 'dark cloud'; ambiguous for a child
- C [ja] → rain cloud。雨を ふらせる 暗い 雲。ここでは かなしい こころの しるし だよ。雨雲！
    In kana, くらい reads as 'enough to (make rain)', not 'dark'; 暗 is grade 3 so it is allowed (or use くろい)

## L1116 quiz-template  votes=3 OBJ
before: 気持ちの 句動詞。＿＿ に 入る ことばは どれ？ ／ 解説: …おわりの 子音と つぎの 母音が つながって、小さな ことばを つよく いうのが 句動詞の リズムだよ
- A* [quiz] → 2つで 1つの いみに なる ことば。＿＿ に 入る ことばは どれ？ ／ 解説: …ことばを つなげて いうと しぜんに きこえるよ（つよく いう ところは ことばに よって ちがうよ）
    Template uses jargon (句動詞・子音・母音) with grade-6 kanji 詞, and its rule 'say the small word strongly' contradicts count on / turn to (COUNT, TURN strong) and 'consonant+vowel linking' does not apply to calm down / turn to (L1116-1120, L1125)
- B* [quiz] → 気持ちを あらわす 2つの ことばの セット。＿＿ に 入る ことばは どれ？ … 解説: make up（なかなおり する）。いうときは make‿up（メイカップ。up を つよく）。まえの ことばの おわりの 音と つぎの ことばが つながって、小さな ことばを つよく いうのが リズムだよ（out・off では いみが ちがう）。
    Template uses jargon 句動詞・子音・母音 (詞 grade-6 kanji) in every phrasal-verb quiz L1116-1120, L1125; also the linking sentence is wrong for calm down / let down / turn to, which do not link
- C* [quiz] → 気持ちの 2つの ことばで できた ことば。＿＿ に 入る ことばは どれ？ ／ 解説: …（つながる ときだけ）ことばの おわりの おとと、つぎの ことばの はじめの おとが つながるよ。小さな ことばを つよく いうのが この ことばの リズムだよ
    句動詞・子音・母音 are jargon and 詞 is grade-6 kanji in child-facing quiz help. The linking sentence is also wrong for calm down, let down and turn to (no consonant-vowel link), which appear in L1116/L1117/L1119/L1120

## L1117 conversation.rolePlay.turns[1].answers[2].en  votes=3 OBJ
before: At my first 〇〇 game, I was so nervous.
- A* [objective] → At my first soccer game, I was so nervous.
    Placeholder 〇〇 left in a child answer; the child cannot say it and TTS will read it oddly
- B* [objective] → At my first soccer game, I was so nervous.
    Scripted role-play answer contains a placeholder 〇〇 the child cannot say and TTS cannot read; use a concrete word
- C* [tts] → At my first soccer game, I was so nervous.
    The 〇〇 placeholder is in a sentence the child chooses and that may be voiced; TTS will read the symbols or skip them. Use a real word

## L1117 conversation.rolePlay.turns[1].answers[2].ja  votes=3 OBJ
before: はじめての 〇〇 の しあいで、すごく きんちょう したの。
- A* [objective] → はじめての サッカーの しあいで、すごく きんちょう したの。
    Placeholder 〇〇 left in child-facing Japanese; match the fixed English
- B* [objective] → はじめての サッカーの しあいで、すごく きんちょう したの。
    Pair with en fix: remove the 〇〇 placeholder
- C* [tts] → はじめての サッカーの しあいで、すごく きんちょう したの。
    Match the en fix; remove the 〇〇 placeholder

## L1119 tpr[2].action  votes=3 OBJ
before: リズムに のって 手拍子
- A* [objective] → リズムに のって 手を たたく
    拍 is not a grade 1-5 kanji; use kana/simple words
- B* [objective] → リズムに のって 手を たたく
    拍 is not an elementary-school kanji
- C* [objective] → リズムに のって 手びょうし
    拍 is not an elementary-school kanji

## L1120 conversation.lines[5].ja  votes=2 OBJ
before: 絵が どろだらけに なっちゃったの。丘の 上に 足あとが いっぱい！
- B* [objective] → 絵が どろだらけに なっちゃったの。おかの 上に 足あとが いっぱい！
    丘 is not an elementary kanji
- C* [objective] → 絵が どろだらけに なっちゃったの。おかの 上に 足あとが いっぱい！
    丘 is not an elementary-school kanji

## L1120 teacher.segments[7].subtitleJa  votes=2 OBJ
before: 「ビスケットが その 上を はしって いったの！」 キコちゃん「それから どう なったの？」「絵が どろだらけに なっちゃったの。丘の 上に 足あとが いっぱい！」
- B* [objective] → 「ビスケットが その 上を はしって いったの！」 キコちゃん「それから どう なったの？」「絵が どろだらけに なっちゃったの。おかの 上に 足あとが いっぱい！」
    丘 is not an elementary kanji
- C* [objective] → 「ビスケットが その 上を はしって いったの！」 キコちゃん「それから どう なったの？」「絵が どろだらけに なっちゃったの。おかの 上に 足あとが いっぱい！」
    丘 is not an elementary-school kanji

## L1121 conversation.lines[6].ja  votes=3 OBJ
before: パフが 灰色に なっちゃった。ハルと リコは 地図の ことで けんかを したんだ。
- A* [objective] → パフが はいいろに なっちゃった。ハルと リコは 地図の ことで けんかを したんだ。
    灰 is a grade-6 kanji; use kana (as はいいろ elsewhere in this world)
- B* [objective] → パフが はいいろに なっちゃった。ハルと リコは 地図の ことで けんかを したんだ。
    灰 is a grade-6 kanji
- C* [objective] → パフが はいいろに なっちゃった。ハルと リコは 地図の ことで けんかを したんだ。
    灰 is a grade-6 kanji; the rest of the world writes はいいろ

## L1121 conversation.lines[7].ja  votes=3 OBJ
before: だいじょうぶよ、キコ。大きな 気持ちに なる ことも あるわ。みんなで ゆっくり 深呼吸しましょう。
- A* [objective] → だいじょうぶよ、キコ。大きな 気持ちに なる ことも あるわ。みんなで ゆっくり しんこきゅう しましょう。
    grade-6 kanji (呼・吸) in child-facing Japanese; use kana
- B* [objective] → だいじょうぶよ、キコ。大きな 気持ちに なる ことも あるわ。みんなで ゆっくり しんこきゅう しましょう。
    呼・吸 are grade-6 kanji
- C* [objective] → だいじょうぶよ、キコ。大きな 気持ちに なる ことも あるわ。みんなで ゆっくり しんこきゅう しましょう。
    呼・吸 are grade-6 kanji

## L1121 teacher.segments[4].subtitleJa  votes=3 OBJ
before: thick fog。じめんの うえの 大きな 灰色の 雲。じぶんの 手も 見えない！ こい きり。
- A* [objective] → thick fog。じめんの うえの 大きな はいいろの 雲。じぶんの 手も 見えない！ こい きり。
    灰 is a grade-6 kanji; use kana
- B* [objective] → thick fog。じめんの うえの 大きな はいいろの 雲。じぶんの 手も 見えない！ こい きり。
    灰 is a grade-6 kanji
- C* [objective] → thick fog。じめんの うえの 大きな はいいろの 雲。じぶんの 手も 見えない！ こい きり。
    灰 is a grade-6 kanji

## L1121 teacher.segments[0].subtitleJa  votes=2 OBJ
before: みんな、こんにちは！ まえの かいは「なにが あったか おしえて」と いったね。きょうは ローワンおばあさんの 地図を もって、ハートの丘の いずみへ あるくよ。でも あれれ。
- B* [objective] → みんな、こんにちは！ まえの かいは「なにが あったか 話して」と いったね。きょうは ローワンおばあさんの 地図を もって、ハートの おかの いずみへ あるくよ。でも あれれ。
    丘 is not an elementary kanji; also L1120 taught Tell me what happened as なにが あったか 話して
- C* [objective] → みんな、こんにちは！ まえの かいは「なにが あったか 話して」と いったね。きょうは ローワンおばあさんの 地図を もって、ハートの おかの いずみへ あるくよ。でも あれれ。
    丘 is not an elementary kanji; also the recalled phrase should match L1120's translation 'なにが あったか 話して'

## L1123 teacher.segments[16].subtitleJa  votes=3 OBJ
before: あなたの ばん！ かっと なった ときを 思いだして。「～すれば よかった」と、もっと いい やりかたを ひとつ いおう。たとえば「深呼吸 すれば よかった」。
- A* [objective] → あなたの ばん！ かっと なった ときを 思いだして。「～すれば よかった」と、もっと いい やりかたを ひとつ いおう。たとえば「しんこきゅう すれば よかった」。
    grade-6 kanji (呼・吸) in child-facing Japanese; use kana
- B* [objective] → あなたの ばん！ かっと なった ときを 思いだして。「～すれば よかった」と、もっと いい やりかたを ひとつ いおう。たとえば「しんこきゅう すれば よかった」。
    呼・吸 are grade-6 kanji
- C* [objective] → あなたの ばん！ かっと なった ときを 思いだして。「～すれば よかった」と、もっと いい やりかたを ひとつ いおう。たとえば「しんこきゅう すれば よかった」。
    呼・吸 are grade-6 kanji

## L1124 conversation.lines[4].ja  votes=2 OBJ
before: 見て！ きりが はれて いく！ ハートの丘が また 見える。
- B* [objective] → 見て！ きりが はれて いく！ ハートの おかが また 見える。
    丘 is not an elementary kanji
- C* [objective] → 見て！ きりが はれて いく！ ハートの おかが また 見える。
    丘 is not an elementary-school kanji

## L1125 school.expressions[1].ja  votes=3 OBJ
before: さいしょに なにを したら いい？ ― 3かい 深呼吸して おちつこう。
- A* [objective] → さいしょに なにを したら いい？ ― 3かい しんこきゅう して おちつこう。
    grade-6 kanji (呼・吸) in child-facing Japanese; use kana (rolePlay in this lesson already uses しんこきゅう)
- B* [objective] → さいしょに なにを したら いい？ ― 3かい しんこきゅう して おちつこう。
    呼・吸 are grade-6 kanji (also shown in the quiz)
- C* [objective] → さいしょに なにを したら いい？ ― 3かい しんこきゅう して おちつこう。
    呼・吸 are grade-6 kanji (child-facing and shown in the quiz)

## L1125 tpr[0].ja  votes=3 OBJ
before: 3かい 深呼吸して おちついて！
- A* [objective] → 3かい しんこきゅう して おちついて！
    grade-6 kanji (呼・吸) in child-facing Japanese; use kana (rolePlay in this lesson already uses しんこきゅう)
- B* [objective] → 3かい しんこきゅう して おちついて！
    呼・吸 are grade-6 kanji (also shown in the quiz)
- C* [objective] → 3かい しんこきゅう して おちついて！
    呼・吸 are grade-6 kanji (also shown in the quiz)

## L1125 conversation.lines[5].ja  votes=3 OBJ
before: あはは、ちがうよ ビリモ！ 3かい 深呼吸して おちつこう。
- A* [objective] → あはは、ちがうよ ビリモ！ 3かい しんこきゅう して おちつこう。
    grade-6 kanji (呼・吸) in child-facing Japanese; use kana (rolePlay in this lesson already uses しんこきゅう)
- B* [objective] → あはは、ちがうよ ビリモ！ 3かい しんこきゅう して おちつこう。
    呼・吸 are grade-6 kanji
- C* [objective] → あはは、ちがうよ ビリモ！ 3かい しんこきゅう して おちつこう。
    呼・吸 are grade-6 kanji

## L1125 teacher.segments[7].subtitleJa  votes=3 OBJ
before: キコちゃん「さいしょに なにを したら いい？」 ビリモ「パンケーキを たべる！」 リコちゃんが わらう。「ちがうよ、ビリモ！ 3かい 深呼吸して おちつこう。」
- A* [objective] → キコちゃん「さいしょに なにを したら いい？」 ビリモ「パンケーキを たべる！」 リコちゃんが わらう。「ちがうよ、ビリモ！ 3かい しんこきゅう して おちつこう。」
    grade-6 kanji (呼・吸) in child-facing Japanese; use kana (rolePlay in this lesson already uses しんこきゅう)
- B* [objective] → キコちゃん「さいしょに なにを したら いい？」 ビリモ「パンケーキを たべる！」 リコちゃんが わらう。「ちがうよ、ビリモ！ 3かい しんこきゅう して おちつこう。」
    呼・吸 are grade-6 kanji
- C* [objective] → キコちゃん「さいしょに なにを したら いい？」 ビリモ「パンケーキを たべる！」 リコちゃんが わらう。「ちがうよ、ビリモ！ 3かい しんこきゅう して おちつこう。」
    呼・吸 are grade-6 kanji

## L1125 teacher.segments[11].subtitleJa  votes=3 OBJ
before: からだを うごかそう！ 3かい 深呼吸して おちついて。すって、はいて。ゆっくりね。
- A* [objective] → からだを うごかそう！ 3かい しんこきゅう して おちついて。すって、はいて。ゆっくりね。
    grade-6 kanji (呼・吸) in child-facing Japanese; use kana (rolePlay in this lesson already uses しんこきゅう)
- B* [objective] → からだを うごかそう！ 3かい しんこきゅう して おちついて。すって、はいて。ゆっくりね。
    呼・吸 are grade-6 kanji
- C* [objective] → からだを うごかそう！ 3かい しんこきゅう して おちついて。すって、はいて。ゆっくりね。
    呼・吸 are grade-6 kanji

## L1125 teacher.segments[13].subtitleJa  votes=3 OBJ
before: さいごの パズルの ピースを はめて。カチッ！ こんどは 4 つ ぜんぶ、はやく！ 深呼吸！ きいて！ むね！ パズル！
- A* [objective] → さいごの パズルの ピースを はめて。カチッ！ こんどは 4 つ ぜんぶ、はやく！ しんこきゅう！ きいて！ むね！ パズル！
    grade-6 kanji (呼・吸) in child-facing Japanese; use kana (rolePlay in this lesson already uses しんこきゅう)
- B* [objective] → さいごの パズルの ピースを はめて。カチッ！ こんどは 4 つ ぜんぶ、はやく！ しんこきゅう！ きいて！ むね！ パズル！
    呼・吸 are grade-6 kanji
- C* [objective] → さいごの パズルの ピースを はめて。カチッ！ こんどは 4 つ ぜんぶ、はやく！ しんこきゅう！ きいて！ むね！ パズル！
    呼・吸 are grade-6 kanji

## L1125 teacher.segments[15].subtitleJa  votes=3 OBJ
before: 「さいしょに なにを したら いい？ 3かい 深呼吸して おちつこう。」
- A* [objective] → 「さいしょに なにを したら いい？ 3かい しんこきゅう して おちつこう。」
    grade-6 kanji (呼・吸) in child-facing Japanese; use kana (rolePlay in this lesson already uses しんこきゅう)
- B* [objective] → 「さいしょに なにを したら いい？ 3かい しんこきゅう して おちつこう。」
    呼・吸 are grade-6 kanji
- C* [objective] → 「さいしょに なにを したら いい？ 3かい しんこきゅう して おちつこう。」
    呼・吸 are grade-6 kanji

## L1125 teacher.segments[18].subtitleJa  votes=3 OBJ
before: こたえは B！ まず おちつこう。大きな 気持ちは あって いい。でも 話す まえに 深呼吸。すばらしい！
- A* [objective] → こたえは B！ まず おちつこう。大きな 気持ちは あって いい。でも 話す まえに しんこきゅう。すばらしい！
    grade-6 kanji (呼・吸) in child-facing Japanese; use kana (rolePlay in this lesson already uses しんこきゅう)
- B* [objective] → こたえは B！ まず おちつこう。大きな 気持ちは あって いい。でも 話す まえに しんこきゅう。すばらしい！
    呼・吸 are grade-6 kanji
- C* [objective] → こたえは B！ まず おちつこう。大きな 気持ちは あって いい。でも 話す まえに しんこきゅう。すばらしい！
    呼・吸 are grade-6 kanji

## L1125 teacher.segments[0].subtitleJa  votes=3 OBJ
before: みんな、こんにちは！ まえの かいは ハルくんと リコちゃんが「なかなおり しよう。友だち？」と いったね。きょうは ヒーザーブルックに もどったよ。ローワンおばあさんが 村の 学校の ために ポスターを つくって ほしいって。
- A* [consistency] → みんな、こんにちは！ まえの かいは ハルくんと リコちゃんが「なかなおり しよう。友だち？」と いったね。きょうは ヘザーブルックに もどったよ。ローワンおばあさんが 村の 学校の ために ポスターを つくって ほしいって。
    Village name is ヘザーブルック in L1114; keep the same katakana
- B* [consistency] → みんな、こんにちは！ まえの かいは ハルくんと リコちゃんが「なかなおり しよう。友だち？」と いったね。きょうは ヘザーブルックに もどったよ。ローワンおばあさんが 村の 学校の ために ポスターを つくって ほしいって。
    Village name was written ヘザーブルック in L1114; ヒーザーブルック is inconsistent (and heather is pronounced ヘザー)
- C* [consistency] → みんな、こんにちは！ まえの かいは ハルくんと リコちゃんが「なかなおり しよう。友だち？」と いったね。きょうは ヘザーブルックに もどったよ。ローワンおばあさんが 村の 学校の ために ポスターを つくって ほしいって。
    The village is ヘザーブルック in L1114; same name, same katakana

## L1126 school.expressions[1].ja  votes=3 OBJ
before: どうして そう 思うの？ ― ハートの丘から 日の出が 見られるから。
- A* [objective] → どうして そう 思うの？ ― ハートの おかから 日の出が 見られるから。
    丘 is not an elementary-school kanji; kana (the role-plays already write おか)
- B* [objective] → どうして そう 思うの？ ― ハートの おかから 日の出が 見られるから。
    丘 is not an elementary-school kanji (the role-play already writes おか)
- C* [objective] → どうして そう 思うの？ ― ハートの おかから 日の出が 見られるから。
    丘 is not an elementary-school kanji (junior high); kana as in the role-play (おか)

## L1126 vocab[3].ja  votes=3 OBJ
before: 丘の てっぺん
- A* [objective] → おかの てっぺん
    丘 is not an elementary-school kanji; kana (the role-plays already write おか)
- B* [objective] → おかの てっぺん
    丘 is not an elementary-school kanji (the role-play already writes おか)
- C* [objective] → おかの てっぺん
    丘 is not an elementary-school kanji (junior high); kana as in the role-play (おか)

## L1126 conversation.lines[0].ja  votes=3 OBJ
before: ローワンおばあさんが、ハートの丘から 見る 日の出は すごいって。早く 出た ほうが よくない？
- A* [objective] → ローワンおばあさんが、ハートの おかから 見る 日の出は すごいって。早く 出た ほうが よくない？
    丘 is not an elementary-school kanji; kana (the role-plays already write おか)
- B* [objective] → ローワンおばあさんが、ハートの おかから 見る 日の出は すごいって。早く 出た ほうが よくない？
    丘 is not an elementary-school kanji (the role-play already writes おか)
- C* [objective] → ローワンおばあさんが、ハートの おかから 見る 日の出は すごいって。早く 出た ほうが よくない？
    丘 is not an elementary-school kanji (junior high); kana as in the role-play (おか)

## L1126 conversation.lines[4].ja  votes=3 OBJ
before: ハートの丘から 日の出が 見られるし、ごごは あつく なるから。
- A* [objective] → ハートの おかから 日の出が 見られるし、ごごは あつく なるから。
    丘 is not an elementary-school kanji; kana (the role-plays already write おか)
- B* [objective] → ハートの おかから 日の出が 見られるし、ごごは あつく なるから。
    丘 is not an elementary-school kanji (the role-play already writes おか)
- C* [objective] → ハートの おかから 日の出が 見られるし、ごごは あつく なるから。
    丘 is not an elementary-school kanji (junior high); kana as in the role-play (おか)

## L1126 conversation.lines[5].ja  votes=3 OBJ
before: でも パンケーキは？ パンケーキ なしで 丘なんて のぼれないよ！
- A* [objective] → でも パンケーキは？ パンケーキ なしで おかなんて のぼれないよ！
    丘 is not an elementary-school kanji; kana (the role-plays already write おか)
- B* [objective] → でも パンケーキは？ パンケーキ なしで おかなんて のぼれないよ！
    丘 is not an elementary-school kanji (the role-play already writes おか)
- C* [objective] → でも パンケーキは？ パンケーキ なしで おかなんて のぼれないよ！
    丘 is not an elementary-school kanji (junior high); kana as in the role-play (おか)

## L1126 conversation.lines[6].ja  votes=3 OBJ
before: もって いって、丘の てっぺんで ピクニック しよう！
- A* [objective] → もって いって、おかの てっぺんで ピクニック しよう！
    丘 is not an elementary-school kanji; kana (the role-plays already write おか)
- B* [objective] → もって いって、おかの てっぺんで ピクニック しよう！
    丘 is not an elementary-school kanji (the role-play already writes おか)
- C* [objective] → もって いって、おかの てっぺんで ピクニック しよう！
    丘 is not an elementary-school kanji (junior high); kana as in the role-play (おか)

## L1126 teacher.segments[5].subtitleJa  votes=3 OBJ
before: hilltop。丘の いちばん うえ。とおくまで 見えるよ。丘の てっぺん。
- A* [objective] → hilltop。おかの いちばん うえ。とおくまで 見えるよ。おかの てっぺん。
    丘 is not an elementary-school kanji; kana (the role-plays already write おか)
- B* [objective] → hilltop。おかの いちばん うえ。とおくまで 見えるよ。おかの てっぺん。
    丘 is not an elementary-school kanji (the role-play already writes おか)
- C* [objective] → hilltop。おかの いちばん うえ。とおくまで 見えるよ。おかの てっぺん。
    丘 is not an elementary-school kanji (junior high); kana as in the role-play (おか)

## L1126 teacher.segments[6].subtitleJa  votes=3 OBJ
before: ばんごはんの とき、リコちゃん「ハートの丘から 見る 日の出は すごいんだって。早く 出た ほうが よくない？」 ハルくんは あくび。「早くって？ ねぼう する つもり だったのに！」
- A* [objective] → ばんごはんの とき、リコちゃん「ハートの おかから 見る 日の出は すごいんだって。早く 出た ほうが よくない？」 ハルくんは あくび。「早くって？ ねぼう する つもり だったのに！」
    丘 is not an elementary-school kanji; kana (the role-plays already write おか)
- B* [objective] → ばんごはんの とき、リコちゃん「ハートの おかから 見る 日の出は すごいんだって。早く 出た ほうが よくない？」 ハルくんは あくび。「早くって？ ねぼう する つもり だったのに！」
    丘 is not an elementary-school kanji (the role-play already writes おか)
- C* [objective] → ばんごはんの とき、リコちゃん「ハートの おかから 見る 日の出は すごいんだって。早く 出た ほうが よくない？」 ハルくんは あくび。「早くって？ ねぼう する つもり だったのに！」
    丘 is not an elementary-school kanji (junior high); kana as in the role-play (おか)

## L1126 teacher.segments[7].subtitleJa  votes=3 OBJ
before: キコちゃん「どうして そう 思うの？」 リコちゃん「ハートの丘から 日の出が 見られるから。それに パンケーキを もって いって ピクニック できるよ！」 ビリモは さいこうに うれしい。ハルくんも にっこり。「わかった、きみの いう とおりに するよ！」
- A* [objective] → キコちゃん「どうして そう 思うの？」 リコちゃん「ハートの おかから 日の出が 見られるから。それに パンケーキを もって いって ピクニック できるよ！」 ビリモは さいこうに うれしい。ハルくんも にっこり。「わかった、きみの いう とおりに するよ！」
    丘 is not an elementary-school kanji; kana (the role-plays already write おか)
- B* [objective] → キコちゃん「どうして そう 思うの？」 リコちゃん「ハートの おかから 日の出が 見られるから。それに パンケーキを もって いって ピクニック できるよ！」 ビリモは さいこうに うれしい。ハルくんも にっこり。「わかった、きみの いう とおりに するよ！」
    丘 is not an elementary-school kanji (the role-play already writes おか)
- C* [objective] → キコちゃん「どうして そう 思うの？」 リコちゃん「ハートの おかから 日の出が 見られるから。それに パンケーキを もって いって ピクニック できるよ！」 ビリモは さいこうに うれしい。ハルくんも にっこり。「わかった、きみの いう とおりに するよ！」
    丘 is not an elementary-school kanji (junior high); kana as in the role-play (おか)

## L1126 teacher.segments[15].subtitleJa  votes=3 OBJ
before: 「どうして そう 思うの？ ハートの丘から 日の出が 見られるから。」
- A* [objective] → 「どうして そう 思うの？ ハートの おかから 日の出が 見られるから。」
    丘 is not an elementary-school kanji; kana (the role-plays already write おか)
- B* [objective] → 「どうして そう 思うの？ ハートの おかから 日の出が 見られるから。」
    丘 is not an elementary-school kanji (the role-play already writes おか)
- C* [objective] → 「どうして そう 思うの？ ハートの おかから 日の出が 見られるから。」
    丘 is not an elementary-school kanji (junior high); kana as in the role-play (おか)

## L1126 quiz-template  votes=2 OBJ
before: 慣用句は ことばを 1つずつ 訳しても いみが わからない、まとまりの いいかた。
- A* [quiz] → 慣用句は ことばを 1つずつ 日本語に しても いみが わからない、まとまりの いいかた。
    訳 is a grade-6 kanji (idiom 解説 template, shown in every lesson L1126-1140)
- C* [quiz] → 慣用句は ことばを 1つずつ やくしても いみが わからない、まとまりの いいかた。
    訳 is a grade-6 kanji; kana (idiom 解説 template, shown in L1126-1140)

## L1127 teacher.segments[6].subtitleJa  votes=3 OBJ
before: ハートの丘の ふもとで ビリモ「おねの ながい みちに しようよ！ しんじて。それだけの ことは あるよ。」 ハルくん「ほんとうに？ 日の出を 見のがしたく ないよ。」
- A* [objective] → ハートの おかの ふもとで ビリモ「おねの ながい みちに しようよ！ しんじて。それだけの ことは あるよ。」 ハルくん「ほんとうに？ 日の出を 見のがしたく ないよ。」
    丘 is not an elementary-school kanji; kana (the role-plays already write おか)
- B* [objective] → ハートの おかの ふもとで ビリモ「おねの ながい みちに しようよ！ しんじて。それだけの ことは あるよ。」 ハルくん「ほんとうに？ 日の出を 見のがしたく ないよ。」
    丘 is not an elementary-school kanji (the role-play already writes おか)
- C* [objective] → ハートの おかの ふもとで ビリモ「おねの ながい みちに しようよ！ しんじて。それだけの ことは あるよ。」 ハルくん「ほんとうに？ 日の出を 見のがしたく ないよ。」
    丘 is not an elementary-school kanji (junior high); kana as in the role-play (おか)

## L1128 tpr[1].ja  votes=3 OBJ
before: 大きな 灰色の ひげを なでて！
- A* [objective] → 大きな はいいろの ひげを なでて！
    灰 is a grade-6 kanji; kana
- B* [objective] → 大きな はいいろの ひげを なでて！
    灰 is a grade-6 kanji
- C* [objective] → 大きな はいいろの ひげを なでて！
    灰 is a grade-6 kanji; kana for 6th graders

## L1128 teacher.segments[10].subtitleJa  votes=3 OBJ
before: からだを うごかそう！ ベンチに すわって 友だちに 手を ふって！ やあ！ こんどは 大きな 灰色の ひげを なでて。ふむ。
- A* [objective] → からだを うごかそう！ ベンチに すわって 友だちに 手を ふって！ やあ！ こんどは 大きな はいいろの ひげを なでて。ふむ。
    灰 is a grade-6 kanji; kana
- B* [objective] → からだを うごかそう！ ベンチに すわって 友だちに 手を ふって！ やあ！ こんどは 大きな はいいろの ひげを なでて。ふむ。
    灰 is a grade-6 kanji
- C* [objective] → からだを うごかそう！ ベンチに すわって 友だちに 手を ふって！ やあ！ こんどは 大きな はいいろの ひげを なでて。ふむ。
    灰 is a grade-6 kanji; kana for 6th graders

## L1131 teacher.segments[0].subtitleJa  votes=3 OBJ
before: やあ、みんな！ まえの かいは ブラムさんが なかよし ベンチに オーケーして くれたね！ きょうは ローワンおばあさんの あたたかい 台所。あたたかい ミルクと ビスケットも いっしょだよ。
- A [ja] → やあ、みんな！ まえの かいは ブラムさんが なかよし ベンチに オーケーして くれたね！ きょうは ローワンおばあさんの あたたかい 台所。あたたかい ミルクと、いぬの ビスケットも いっしょだよ。
    「ミルクと ビスケット」 reads as a snack; Biscuit is the sheepdog
- B [ja] → やあ、みんな！ まえの かいは ブラムさんが なかよし ベンチに オーケーして くれたね！ きょうは ローワンおばあさんの あたたかい 台所。あたたかい ミルクと、いぬの ビスケットも いっしょだよ。
    next to warm milk, ビスケット reads as a cookie; Biscuit is the dog
- C* [objective] → やあ、みんな！ まえの かいは ブラムさんが なかよし ベンチに オーケーして くれたね！ きょうは ローワンおばあさんの あたたかい 台所。あたたかい ミルクと、牧羊犬の ビスケットも いっしょだよ。
    ミルクと ビスケット reads as milk and cookies; Biscuit is the sheepdog

## L1133 school.expressions[2].ja  votes=3 OBJ
before: 学校は どんな ところ でしたか？ ― とおくて、丘を 3 つ こえた ところに あったのよ。
- A* [objective] → 学校は どんな ところ でしたか？ ― とおくて、おかを 3 つ こえた ところに あったのよ。
    丘 is not an elementary-school kanji; kana (the role-plays already write おか)
- B* [objective] → 学校は どんな ところ でしたか？ ― とおくて、おかを 3 つ こえた ところに あったのよ。
    丘 is not an elementary-school kanji (the role-play already writes おか)
- C* [objective] → 学校は どんな ところ でしたか？ ― とおくて、おかを 3 つ こえた ところに あったのよ。
    丘 is not an elementary-school kanji (junior high); kana as in the role-play (おか)

## L1133 tpr[0].ja  votes=3 OBJ
before: 丘を 3 つ こえて あるいて！
- A* [objective] → おかを 3 つ こえて あるいて！
    丘 is not an elementary-school kanji; kana (the role-plays already write おか)
- B* [objective] → おかを 3 つ こえて あるいて！
    丘 is not an elementary-school kanji (the role-play already writes おか)
- C* [objective] → おかを 3 つ こえて あるいて！
    丘 is not an elementary-school kanji (junior high); kana as in the role-play (おか)

## L1133 conversation.lines[3].ja  votes=3 OBJ
before: この あたりの 農場で そだったのよ。ヒツジと 年とった ポニーと いっしょに。まいにち 丘を 3 つ こえて 学校へ あるいたの！
- A* [objective] → この あたりの 農場で そだったのよ。ヒツジと 年とった ポニーと いっしょに。まいにち おかを 3 つ こえて 学校へ あるいたの！
    丘 is not an elementary-school kanji; kana (the role-plays already write おか)
- B* [objective] → この あたりの 農場で そだったのよ。ヒツジと 年とった ポニーと いっしょに。まいにち おかを 3 つ こえて 学校へ あるいたの！
    丘 is not an elementary-school kanji (the role-play already writes おか)
- C* [objective] → この あたりの 農場で そだったのよ。ヒツジと 年とった ポニーと いっしょに。まいにち おかを 3 つ こえて 学校へ あるいたの！
    丘 is not an elementary-school kanji (junior high); kana as in the role-play (おか)

## L1133 conversation.lines[4].ja  votes=3 OBJ
before: 丘 3 つ？ すごい。その ころ、ゆめは ありましたか？
- A* [objective] → おか 3 つ？ すごい。その ころ、ゆめは ありましたか？
    丘 is not an elementary-school kanji; kana (the role-plays already write おか)
- B* [objective] → おか 3 つ？ すごい。その ころ、ゆめは ありましたか？
    丘 is not an elementary-school kanji (the role-play already writes おか)
- C* [objective] → おか 3 つ？ すごい。その ころ、ゆめは ありましたか？
    丘 is not an elementary-school kanji (junior high); kana as in the role-play (おか)

## L1133 teacher.segments[11].subtitleJa  votes=3 OBJ
before: からだを うごかそう！ 丘を 3 つ こえて あるいて！ 丘を のぼって、おりて！
- A* [objective] → からだを うごかそう！ おかを 3 つ こえて あるいて！ おかを のぼって、おりて！
    丘 is not an elementary-school kanji; kana (the role-plays already write おか)
- B* [objective] → からだを うごかそう！ おかを 3 つ こえて あるいて！ おかを のぼって、おりて！
    丘 is not an elementary-school kanji (the role-play already writes おか)
- C* [objective] → からだを うごかそう！ おかを 3 つ こえて あるいて！ おかを のぼって、おりて！
    丘 is not an elementary-school kanji (junior high); kana as in the role-play (おか)

## L1133 teacher.segments[13].subtitleJa  votes=3 OBJ
before: スピード チャレンジ！ 丘！ 犬！ 子ヒツジ！ マイク！ もっと はやく！ 子ヒツジ！ 丘！ 犬！
- A* [objective] → スピード チャレンジ！ おか！ 犬！ 子ヒツジ！ マイク！ もっと はやく！ 子ヒツジ！ おか！ 犬！
    丘 is not an elementary-school kanji; kana (the role-plays already write おか)
- B* [objective] → スピード チャレンジ！ おか！ 犬！ 子ヒツジ！ マイク！ もっと はやく！ 子ヒツジ！ おか！ 犬！
    丘 is not an elementary-school kanji (the role-play already writes おか)
- C* [objective] → スピード チャレンジ！ おか！ 犬！ 子ヒツジ！ マイク！ もっと はやく！ 子ヒツジ！ おか！ 犬！
    丘 is not an elementary-school kanji (junior high); kana as in the role-play (おか)

## L1133 teacher.segments[16].subtitleJa  votes=3 OBJ
before: 「学校は どんな ところ でしたか？」「とおくて、丘を 3 つ こえた ところに あったのよ。」
- A* [objective] → 「学校は どんな ところ でしたか？」「とおくて、おかを 3 つ こえた ところに あったのよ。」
    丘 is not an elementary-school kanji; kana (the role-plays already write おか)
- B* [objective] → 「学校は どんな ところ でしたか？」「とおくて、おかを 3 つ こえた ところに あったのよ。」
    丘 is not an elementary-school kanji (the role-play already writes おか)
- C* [objective] → 「学校は どんな ところ でしたか？」「とおくて、おかを 3 つ こえた ところに あったのよ。」
    丘 is not an elementary-school kanji (junior high); kana as in the role-play (おか)

## L1133 teacher.segments[18].subtitleJa  votes=3 OBJ
before: クイズ！ 小さい ころの ローワンさんは まいにち 学校へ あるいたよ。学校は どこ？ A、農場の すぐ となり。B、とおくて、丘を 3 つ こえた ところ。かんがえて！
- A* [objective] → クイズ！ 小さい ころの ローワンさんは まいにち 学校へ あるいたよ。学校は どこ？ A、農場の すぐ となり。B、とおくて、おかを 3 つ こえた ところ。かんがえて！
    丘 is not an elementary-school kanji; kana (the role-plays already write おか)
- B* [objective] → クイズ！ 小さい ころの ローワンさんは まいにち 学校へ あるいたよ。学校は どこ？ A、農場の すぐ となり。B、とおくて、おかを 3 つ こえた ところ。かんがえて！
    丘 is not an elementary-school kanji (the role-play already writes おか)
- C* [objective] → クイズ！ 小さい ころの ローワンさんは まいにち 学校へ あるいたよ。学校は どこ？ A、農場の すぐ となり。B、とおくて、おかを 3 つ こえた ところ。かんがえて！
    丘 is not an elementary-school kanji (junior high); kana as in the role-play (おか)

## L1133 teacher.segments[19].subtitleJa  votes=3 OBJ
before: こたえは B！ 晴れの 日も 風の 日も 雨の 日も、丘を 3 つ こえて。よく きけたね！
- A* [objective] → こたえは B！ 晴れの 日も 風の 日も 雨の 日も、おかを 3 つ こえて。よく きけたね！
    丘 is not an elementary-school kanji; kana (the role-plays already write おか)
- B* [objective] → こたえは B！ 晴れの 日も 風の 日も 雨の 日も、おかを 3 つ こえて。よく きけたね！
    丘 is not an elementary-school kanji (the role-play already writes おか)
- C* [objective] → こたえは B！ 晴れの 日も 風の 日も 雨の 日も、おかを 3 つ こえて。よく きけたね！
    丘 is not an elementary-school kanji (junior high); kana as in the role-play (おか)

## L1134 vocab[3].ja  votes=3 OBJ
before: 引用符（' ' や「」の しるし）
- A* [objective] → いんようふ（" " や「」の しるし）
    符 is not an elementary kanji (kana); and American English quotation marks are " ", not ' '
- B* [objective] → いんようふ（' ' や「」の しるし）
    符 is not an elementary-school kanji (role-play writes いんようふ)
- C* [objective] → いんようふ（' ' や「」の しるし）
    符 is not an elementary-school kanji; kana (the role-play writes いんようふ)

## L1134 teacher.segments[5].subtitleJa  votes=3 OBJ
before: quotation marks。引用の まわりに つける 小さな しるし。こう やって ゆびを 2 本 まげてね。引用符。
- A* [objective] → quotation marks。引用の まわりに つける 小さな しるし。こう やって ゆびを 2 本 まげてね。いんようふ。
    符 is not an elementary kanji; kana
- B* [objective] → quotation marks。引用の まわりに つける 小さな しるし。こう やって ゆびを 2 本 まげてね。いんようふ。
    符 is not an elementary-school kanji (role-play writes いんようふ)
- C* [objective] → quotation marks。引用の まわりに つける 小さな しるし。こう やって ゆびを 2 本 まげてね。いんようふ。
    符 is not an elementary-school kanji; kana (the role-play writes いんようふ)

## L1134 teacher.segments[8].subtitleJa  votes=3 OBJ
before: ポイント。おばあさんの ことばを そのまま 引用符の 中に 入れる。それから だれが いったか 書く。she told me。
- A* [objective] → ポイント。おばあさんの ことばを そのまま いんようふの 中に 入れる。それから だれが いったか 書く。she told me。
    符 is not an elementary kanji; kana
- B* [objective] → ポイント。おばあさんの ことばを そのまま いんようふの 中に 入れる。それから だれが いったか 書く。she told me。
    符 is not an elementary-school kanji (role-play writes いんようふ)
- C* [objective] → ポイント。おばあさんの ことばを そのまま いんようふの 中に 入れる。それから だれが いったか 書く。she told me。
    符 is not an elementary-school kanji; kana (the role-play writes いんようふ)

## L1135 conversation.lines[6].ja  votes=3 OBJ
before: 天にも のぼる 気持ち だったわ！ 丘を 3 つ こえて、家まで ずっと はしったの。
- A* [objective] → 天にも のぼる 気持ち だったわ！ おかを 3 つ こえて、家まで ずっと はしったの。
    丘 is not an elementary-school kanji; kana (the role-plays already write おか)
- B* [objective] → さいこうに うれしかったわ！ おかを 3 つ こえて、家まで ずっと はしったの。
    丘 is not an elementary kanji; also over the moon is taught as さいこうに うれしい; 天にも のぼる 気持ち is the L1127 translation of on cloud nine (quizzes test them separately)
- C* [objective] → 天にも のぼる 気持ち だったわ！ おかを 3 つ こえて、家まで ずっと はしったの。
    丘 is not an elementary-school kanji (junior high); kana as in the role-play (おか)

## L1137 teacher.segments[7].subtitleJa  votes=3 OBJ
before: キコちゃんは 気持ちを 話した。そして 書いたよ。「あなたが わたしに とって どれだけ だいじか、つたえたかったの。」 灰色の 雲が とけて お日さまに。さいごに「すぐに おへんじ ちょうだいね！」
- A* [objective] → キコちゃんは 気持ちを 話した。そして 書いたよ。「あなたが わたしに とって どれだけ だいじか、つたえたかったの。」 はいいろの 雲が とけて お日さまに。さいごに「すぐに おへんじ ちょうだいね！」
    灰 is a grade-6 kanji; kana
- B* [objective] → キコちゃんは 気持ちを 話した。そして 書いたよ。「あなたが わたしに とって どれだけ だいじか、つたえたかったの。」 はいいろの 雲が とけて お日さまに。さいごに「すぐに おへんじ ちょうだいね！」
    灰 is a grade-6 kanji
- C* [objective] → キコちゃんは 気持ちを 話した。そして 書いたよ。「あなたが わたしに とって どれだけ だいじか、つたえたかったの。」 はいいろの 雲が とけて お日さまに。さいごに「すぐに おへんじ ちょうだいね！」
    灰 is a grade-6 kanji; kana for 6th graders

## L1138 quiz-template  votes=3 OBJ
before: おわりの 子音と つぎの 母音が つながって、小さな ことばを つよく いうのが 句動詞の リズムだよ
- A* [quiz] → まえの ことばの おわりの おとと、つぎの ことばの はじめの おとが つながって、小さな ことばを つよく いうのが この いいかたの リズムだよ
    子音・母音・句動詞 are grammar jargon that must be child words in quiz help (and 詞 is grade 6); shown for stand up for (L1138) and work out (L1139)
- A* [quiz] → 気持ちを あらわす ことばの くみあわせ。＿＿ に 入る ことばは どれ？
    句動詞 is jargon and 詞 is a grade-6 kanji
- B* [quiz] → 気持ちの ことばの セット。＿＿ に 入る ことばは どれ？ … おわりの おとと つぎの はじまりの おとが つながって、小さな ことばを つよく いうのが この ことばの セットの リズムだよ
    句動詞 contains grade-6 詞 and is jargon; 子音・母音 should be child words in quiz help (brief)
- C* [quiz] → 気持ちの まとまり ことば。＿＿ に 入る ことばは どれ？
    詞 is a grade-6 kanji and 句動詞 is grammar jargon; child words (also L1139)
- C* [quiz] → まえの ことばの おわりの 音と つぎの ことばの はじめの 音が つながって、小さな ことばを つよく いうのが この まとまり ことばの リズムだよ
    子音・母音・句動詞 are jargon (and 詞 is grade 6) in child-facing quiz help; child words (also L1139)

## L1140 tpr[1].ja  votes=3 OBJ
before: 手を つないで 丘を のぼって！
- A* [objective] → 手を つないで おかを のぼって！
    丘 is not an elementary-school kanji; kana (the role-plays already write おか)
- B* [objective] → 手を つないで おかを のぼって！
    丘 is not an elementary-school kanji (the role-play already writes おか)
- C* [objective] → 手を つないで おかを のぼって！
    丘 is not an elementary-school kanji (junior high); kana as in the role-play (おか)

## L1140 vocab[2].ja  votes=3 OBJ
before: まるい テーブル・円卓
- A* [objective] → まるい テーブル・えんたく
    卓 is not an elementary kanji; kana
- B* [objective] → まるい テーブル・えんたく
    卓 is not an elementary-school kanji
- C* [objective] → まるい テーブル・えんたく
    卓 is not an elementary-school kanji; kana

## L1140 teacher.segments[4].subtitleJa  votes=3 OBJ
before: round table。大きな まるい テーブル。みんなで まわりに すわるよ。円卓。
- A* [objective] → round table。大きな まるい テーブル。みんなで まわりに すわるよ。えんたく。
    卓 is not an elementary kanji; kana
- B* [objective] → round table。大きな まるい テーブル。みんなで まわりに すわるよ。えんたく。
    卓 is not an elementary-school kanji
- C* [objective] → round table。大きな まるい テーブル。みんなで まわりに すわるよ。えんたく。
    卓 is not an elementary-school kanji; kana

## L1140 conversation.aiTask.goalJa  votes=3 OBJ
before: ビリモが パフの やくを するよ。パフと ハートの丘の フェスティバルで ワールド38 を ふりかえろう。気持ちの ことば・きく こと・あやまる こと・せっとく・インタビューの なかから、いちばん だいじだと 思う ことを りゆうと いっしょに 話そう。パフが「How are you really feeling?」と きいたら 気持ちを くわしく いおう。パフが「Why?」と きいたら りゆうを いおう。6 かい いじょう やりとり しよう
- A* [objective] → ビリモが パフの やくを するよ。パフと ハートの おかの フェスティバルで ワールド38 を ふりかえろう。気持ちの ことば・きく こと・あやまる こと・せっとく・インタビューの なかから、いちばん だいじだと 思う ことを りゆうと いっしょに 話そう。パフが「How are you really feeling?」と きいたら 気持ちを くわしく いおう。パフが「Why?」と きいたら りゆうを いおう。6 かい いじょう やりとり しよう
    丘 is not an elementary-school kanji; kana (the role-plays already write おか)
- B* [objective] → ビリモが パフの やくを するよ。パフと ハートの おかの フェスティバルで ワールド38 を ふりかえろう。気持ちの ことば・きく こと・あやまる こと・せっとく・インタビューの なかから、いちばん だいじだと 思う ことを りゆうと いっしょに 話そう。パフが「How are you really feeling?」と きいたら 気持ちを くわしく いおう。パフが「Why?」と きいたら りゆうを いおう。6 かい いじょう やりとり しよう
    丘 is not an elementary-school kanji (the role-play already writes おか)
- C* [objective] → ビリモが パフの やくを するよ。パフと ハートの おかの フェスティバルで ワールド38 を ふりかえろう。気持ちの ことば・きく こと・あやまる こと・せっとく・インタビューの なかから、いちばん だいじだと 思う ことを りゆうと いっしょに 話そう。パフが「How are you really feeling?」と きいたら 気持ちを くわしく いおう。パフが「Why?」と きいたら りゆうを いおう。6 かい いじょう やりとり しよう
    丘 is not an elementary-school kanji (junior high); kana as in the role-play (おか)

## L1140 teacher.segments[0].subtitleJa  votes=3 OBJ
before: みんな、こんにちは！ まえの かいは ハルくんが「それは つらいよね」と いったね。きょうは ハートの丘で こころの フェスティバル！ 村の みんなで いっしょに のぼるよ。
- A* [objective] → みんな、こんにちは！ まえの かいは ハルくんが「それは つらいよね」と いったね。きょうは ハートの おかで こころの フェスティバル！ 村の みんなで いっしょに のぼるよ。
    丘 is not an elementary-school kanji; kana (the role-plays already write おか)
- B* [objective] → みんな、こんにちは！ まえの かいは ハルくんが「それは つらいよね」と いったね。きょうは ハートの おかで こころの フェスティバル！ 村の みんなで いっしょに のぼるよ。
    丘 is not an elementary-school kanji (the role-play already writes おか)
- C* [objective] → みんな、こんにちは！ まえの かいは ハルくんが「それは つらいよね」と いったね。きょうは ハートの おかで こころの フェスティバル！ 村の みんなで いっしょに のぼるよ。
    丘 is not an elementary-school kanji (junior high); kana as in the role-play (おか)

## L1140 teacher.segments[12].subtitleJa  votes=3 OBJ
before: 手を つないで 丘を のぼって！ いち、に。こんどは 空中に 大きな にじを かいて！
- A* [objective] → 手を つないで おかを のぼって！ いち、に。こんどは 空中に 大きな にじを かいて！
    丘 is not an elementary-school kanji; kana (the role-plays already write おか)
- B* [objective] → 手を つないで おかを のぼって！ いち、に。こんどは 空中に 大きな にじを かいて！
    丘 is not an elementary-school kanji (the role-play already writes おか)
- C* [objective] → 手を つないで おかを のぼって！ いち、に。こんどは 空中に 大きな にじを かいて！
    丘 is not an elementary-school kanji (junior high); kana as in the role-play (おか)

## L1113 conversation.rolePlay.turns[0].partner.ja  votes=3
before: ぼくは パフって ことに しよう。たいへん！ ひつじいぬの ビスケットが きみの くつしたを もって いっちゃった！ ほんとうは どんな きもち？
- A [consistency] → ぼくは パフって ことに しよう。たいへん！ ぼくようけんの ビスケットが きみの くつしたを もって いっちゃった！ ほんとうは どんな きもち？
    sheepdog is 牧羊犬/ぼくようけん everywhere else; ひつじいぬ is not a natural word
- B [consistency] → ぼくは パフって ことに しよう。たいへん！ ぼくようけんの ビスケットが きみの くつしたを もって いっちゃった！ ほんとうは どんな きもち？
    sheepdog was taught in L1111 as 牧羊犬/ぼくようけん; ひつじいぬ is a different, non-standard word
- C [consistency] → ぼくは パフって ことに しよう。たいへん！ ぼくようけんの ビスケットが きみの くつしたを もって いっちゃった！ ほんとうは どんな きもち？
    sheepdog is 牧羊犬/ぼくようけん everywhere else in this world; ひつじいぬ is not a normal word

## L1116 conversation.lines[7].ja  votes=3
before: キコ、話して くれて ありがとう。その 気持ちは あたりまえよ。わたしたちが そばに いるからね。
- A [ja] → キコ、話して くれて ありがとう。そう 感じるのは とうぜんよ。わたしたちが そばに いるからね。
    'あたりまえ' can sound dismissive here; 'Your feelings make sense' is validation
- B [ja] → キコ、話して くれて ありがとう。その 気持ち、よく わかるわ。わたしたちが そばに いるからね。
    あたりまえ can sound dismissive ('that's obvious'); 'Your feelings make sense' is validating - よく わかる conveys it
- C [ja] → キコ、話して くれて ありがとう。その 気持ち、よく わかるわ。わたしたちが そばに いるからね。
    あたりまえよ can sound dismissive to a child who is upset; 'Your feelings make sense' is better as よく わかるわ

## L1122 teacher.segments[1].say  votes=2
before: Today's goal. Say sorry in a kind way. I'm sorry. I didn't mean to, and then what happened.
- A [en] → Today's goal. Say sorry in a kind way. I'm sorry. I didn't mean to, and then say what you did.
    'and then what happened' is confusing as an instruction; a US teacher would say 'then say what you did' (matches the apology steps)
- C [tts] → Today's goal. Say sorry in a kind way. I'm sorry. I didn't mean to, and then say what you did.
    Read aloud, 'and then what happened' sounds like the question from L1120 rather than an instruction; it is unclear what the child should add

## L1122 teacher.segments[1].subtitleEn  votes=2
before: Today's goal. Say sorry in a kind way. I'm sorry. I didn't mean to, and then what happened.
- A [en] → Today's goal. Say sorry in a kind way. I'm sorry. I didn't mean to, and then say what you did.
    'and then what happened' is confusing as an instruction; a US teacher would say 'then say what you did' (matches the apology steps)
- C [tts] → Today's goal. Say sorry in a kind way. I'm sorry. I didn't mean to, and then say what you did.
    Keep subtitleEn matching the fixed say

## L1130 conversation.rolePlay.turns[5].answers[0].ja  votes=2
before: てんにも のぼる きもち！
- A [consistency] → さいこうに うれしい！
    This lesson translates I'm over the moon! as さいこうに うれしい！ (expressions[2], lines[7]); 天にも のぼる 気持ち is this World's translation of on cloud nine, so the two idioms blur
- B [consistency] → さいこうに うれしい！
    over the moon is taught as さいこうに うれしい; 天にも のぼる 気持ち is the L1127 translation of on cloud nine (quizzes test them separately)

## L1130 conversation.rolePlay.turns[2].answers[0].ja  votes=2
before: これが いい アイデアの りゆうを おはなし します。まず、みんなの ためになります。
- B [ja] → これが すばらしい アイデアだと いう りゆうを おはなし します。まず、みんなの ためになります。
    "これが いい アイデアの りゆう" is ungrammatical and drops "great"; match the expression translation
- C [ja] → これが いい アイデアだと いう りゆうを おはなし します。まず、みんなの ためになります。
    これが いい アイデアの りゆう is ungrammatical; match expressions[0].ja (アイデアだと いう りゆう)

## L1131 teacher.segments[0].say  votes=2
before: Hi, everyone! Last time, Mr. Bram said yes to the buddy bench! Today, we're in Grandma Rowan's warm kitchen, with warm milk and Biscuit.
- A [en] → Hi, everyone! Last time, Mr. Bram said yes to the buddy bench! Today, we're in Grandma Rowan's warm kitchen, with warm milk and Biscuit the dog.
    Right after 'warm milk', 'and Biscuit' sounds like a cookie to a listener; a teacher would say 'Biscuit the dog'
- C [tts] → Hi, everyone! Last time, Mr. Bram said yes to the buddy bench! Today, we're in Grandma Rowan's warm kitchen, with warm milk and Biscuit the sheepdog.
    Heard aloud, "warm milk and Biscuit" sounds like a snack (capital B is invisible in audio); name the dog

## L1131 teacher.segments[0].subtitleEn  votes=2
before: Hi, everyone! Last time, Mr. Bram said yes to the buddy bench! Today, we're in Grandma Rowan's warm kitchen, with warm milk and Biscuit.
- A [en] → Hi, everyone! Last time, Mr. Bram said yes to the buddy bench! Today, we're in Grandma Rowan's warm kitchen, with warm milk and Biscuit the dog.
    Match the say change
- C [tts] → Hi, everyone! Last time, Mr. Bram said yes to the buddy bench! Today, we're in Grandma Rowan's warm kitchen, with warm milk and Biscuit the sheepdog.
    Keep subtitle matching the say fix

## L1134 teacher.segments[1].say  votes=3
before: Today's goal. Write an article with a quote and a headline. I never gave up, she told me.
- A [level] → Today's goal. Plan an article with a quote and a headline. I never gave up, she told me.
    Producing a whole article is a long writing task the app cannot check; the lesson's real tasks are choosing a quote and saying a headline, so make the goal planning
- B [level] → Today's goal. Choose a quote and a headline for an article. I never gave up, she told me.
    Writing a whole article is a long writing task (brief: say/tell for 6th grade); the lesson actually practices choosing a quote and a headline, as in the wrap-up
- C [level] → Today's goal. Plan an article. Choose a quote and a headline. I never gave up, she told me.
    Brief: report-style writing for 6th graders becomes a say/choose task; the child only chooses a quote and says a headline

## L1134 teacher.segments[1].subtitleEn  votes=3
before: Today's goal. Write an article with a quote and a headline. I never gave up, she told me.
- A [level] → Today's goal. Plan an article with a quote and a headline. I never gave up, she told me.
    Match the say change
- B [level] → Today's goal. Choose a quote and a headline for an article. I never gave up, she told me.
    Writing a whole article is a long writing task (brief: say/tell for 6th grade); the lesson actually practices choosing a quote and a headline, as in the wrap-up
- C [level] → Today's goal. Plan an article. Choose a quote and a headline. I never gave up, she told me.
    Keep subtitle matching the say fix

## L1134 teacher.segments[1].subtitleJa  votes=3
before: きょうの ゴール。引用と 見出しの ある 記事を 書こう。「わたしは けっして あきらめなかった」と おばあさんは 話して くれた。
- A [level] → きょうの ゴール。引用と 見出しを えらんで、記事を 考えよう。「わたしは けっして あきらめなかった」と おばあさんは 話して くれた。
    Match the say change (no long writing task)
- B [level] → きょうの ゴール。記事に のせる 引用と 見出しを えらぼう。「わたしは けっして あきらめなかった」と おばあさんは 話して くれた。
    Writing a whole article is a long writing task (brief: say/tell for 6th grade); the lesson actually practices choosing a quote and a headline, as in the wrap-up
- C [level] → きょうの ゴール。記事に のせる 引用と 見出しを えらぼう。「わたしは けっして あきらめなかった」と おばあさんは 話して くれた。
    Match the say fix

## L1137 teacher.segments[1].say  votes=3
before: Today's goal. Write a letter from your heart. I wanted to tell you how much you mean to me.
- A [level] → Today's goal. Say the words for a letter from your heart. I wanted to tell you how much you mean to me.
    'Write a letter' is a long writing task for the child; the brief asks for a say/tell version (the lesson's own Your turn and role-play are already say tasks)
- B [level] → Today's goal. Say what you want to tell someone special in a letter. I wanted to tell you how much you mean to me.
    "Write a letter" is a long writing task the app cannot check (brief: say/tell for 6th grade); the child only says the lines in this lesson
- C [level] → Today's goal. Say words from your heart, like in a letter. I wanted to tell you how much you mean to me.
    Brief: for 6th graders, writing a letter becomes a say/tell task (the app cannot check writing); the child only says the lines

## L1137 teacher.segments[1].subtitleEn  votes=3
before: Today's goal. Write a letter from your heart. I wanted to tell you how much you mean to me.
- A [level] → Today's goal. Say the words for a letter from your heart. I wanted to tell you how much you mean to me.
    Match the say change
- B [level] → Today's goal. Say what you want to tell someone special in a letter. I wanted to tell you how much you mean to me.
    "Write a letter" is a long writing task the app cannot check (brief: say/tell for 6th grade); the child only says the lines in this lesson
- C [level] → Today's goal. Say words from your heart, like in a letter. I wanted to tell you how much you mean to me.
    Keep subtitle matching the say fix

## L1137 teacher.segments[1].subtitleJa  votes=3
before: きょうの ゴール。こころを こめて 手紙を 書こう。「あなたが わたしに とって どれだけ だいじか、つたえたかったの。」
- A [level] → きょうの ゴール。こころを こめた 手紙の ことばを いって みよう。「あなたが わたしに とって どれだけ だいじか、つたえたかったの。」
    Match the say change
- B [level] → きょうの ゴール。だいじな 人に 手紙で つたえたい ことを いって みよう。「あなたが わたしに とって どれだけ だいじか、つたえたかったの。」
    "Write a letter" is a long writing task the app cannot check (brief: say/tell for 6th grade); the child only says the lines in this lesson
- C [level] → きょうの ゴール。手紙に 書くような、こころを こめた ことばを いおう。「あなたが わたしに とって どれだけ だいじか、つたえたかったの。」
    Match the say fix (say/tell instead of writing a letter)

## L1137 teacher.segments[20].say  votes=3
before: Beautiful work! You can write a letter from your heart and tell someone how much they mean to you. Next, go and talk with Haru! See you!
- A [level] → Beautiful work! You can say the words for a letter from your heart and tell someone how much they mean to you. Next, go and talk with Haru! See you!
    The wrap-up praises letter writing, but the child only said the words
- B [level] → Beautiful work! You can share words from your heart and tell someone how much they mean to you. Next, go and talk with Haru! See you!
    "Write a letter" is a long writing task the app cannot check (brief: say/tell for 6th grade); the child only says the lines in this lesson
- C [level] → Beautiful work! You can share words from your heart and tell someone how much they mean to you. Next, go and talk with Haru! See you!
    Same say/tell rule as segment 1

## L1137 teacher.segments[20].subtitleEn  votes=3
before: Beautiful work! You can write a letter from your heart and tell someone how much they mean to you. Next, go and talk with Haru! See you!
- A [level] → Beautiful work! You can say the words for a letter from your heart and tell someone how much they mean to you. Next, go and talk with Haru! See you!
    Match the say change
- B [level] → Beautiful work! You can share words from your heart and tell someone how much they mean to you. Next, go and talk with Haru! See you!
    "Write a letter" is a long writing task the app cannot check (brief: say/tell for 6th grade); the child only says the lines in this lesson
- C [level] → Beautiful work! You can share words from your heart and tell someone how much they mean to you. Next, go and talk with Haru! See you!
    Keep subtitle matching the say fix

## L1137 teacher.segments[20].subtitleJa  votes=3
before: すてきだったよ！ こころを こめた 手紙が 書けて、あいてが どれだけ だいじか つたえられるね。このあと ハルくんと おはなし してね！ バイバイ！
- A [level] → すてきだったよ！ こころを こめた 手紙の ことばが いえて、あいてが どれだけ だいじか つたえられるね。このあと ハルくんと おはなし してね！ バイバイ！
    Match the say change
- B [level] → すてきだったよ！ こころを こめた ことばを いえて、あいてが どれだけ だいじか つたえられるね。このあと ハルくんと おはなし してね！ バイバイ！
    "Write a letter" is a long writing task the app cannot check (brief: say/tell for 6th grade); the child only says the lines in this lesson
- C [level] → すてきだったよ！ こころを こめた ことばで、あいてが どれだけ だいじか つたえられるね。このあと ハルくんと おはなし してね！ バイバイ！
    Match the say fix

## L1114 teacher.segments[14].subtitleJa  votes=1 OBJ
before: はやく やって みよう！ すべって！ 顔を かくして！ ふう！ たすけて！ ふう！
- B* [ja] → はやく やって みよう！ すべって！ 顔を かくして！ ふう！ 手つだって！ ふう！
    'Help!' here is the cue for 'Help a friend stand up' (tpr ja 手つだって); たすけて！ means 'Help me!' - wrong meaning

## L1134 school.expressions[0].en  votes=1 OBJ
before: 'I never gave up,' she told me.
- A* [objective] → "I never gave up," she told me.
    American English puts a direct quote in double quotation marks (single quotes are British style); a US teacher teaching quotation marks would write "I never gave up," she told me. Apply to every copy (targetExpressions, recap, lines[2], rolePlay, quiz)

## L1136 conversation.aiTask.goalJa  votes=1 OBJ
before: ビリモが ローワンおばあさんの 慣用句クイズの やくを するよ。ローワンおばあさんの 慣用句クイズに こたえよう。It means ～. で いみを いおう。おばあさんが「When do you feel that way?」と きいたら、自分の 場面で その 慣用句を つかって みよう。まちがえても「Good try!」で もう いちど ちょうせん。6 かい いじょう やりとり しよう
- A* [ja] → ビリモが ローワンおばあさんの やくを するよ。ローワンおばあさんの 慣用句クイズに こたえよう。It means ～. で いみを いおう。おばあさんが「When do you feel that way?」と きいたら、自分の 場面で その 慣用句を つかって みよう。まちがえても「Good try!」で もう いちど ちょうせん。6 かい いじょう やりとり しよう
    'Birimo plays the role of Grandma Rowan's idiom quiz' is broken Japanese; Birimo plays Grandma Rowan

## L1136 teacher.segments[5].say  votes=1 OBJ
before: Scone. A little round bread. Yum, with jam! Scone.
- C* [en] → Scone. A little round piece of bread. Yum, with jam! Scone.
    "a bread" is ungrammatical (bread is uncountable)

## L1136 teacher.segments[5].subtitleEn  votes=1 OBJ
before: Scone. A little round bread. Yum, with jam! Scone.
- C* [en] → Scone. A little round piece of bread. Yum, with jam! Scone.
    Keep subtitle matching the say fix

## L1140 conversation.lines[7].en  votes=1 OBJ
before: Wait, really? Look up there, above the clouds! What's that huge hall?
- A* [objective] → Wait! Look up there, above the clouds! What's that huge hall?
    'Wait, really?' responds to nothing (Riko just said the rainbow is beautiful); Birimo is pointing out something new

## L1140 conversation.lines[7].ja  votes=1 OBJ
before: え、ほんとに？ あそこ、雲の 上を 見て！ あの 大きな 建物は なに？
- A* [objective] → まって！ あそこ、雲の 上を 見て！ あの 大きな 建物は なに？
    Match the en fix

## L1113 teacher.segments[11].say  votes=1
before: Grateful sounds like great, but it's grate, plus f, u, l. Just one l! Your turn! Jealous. Confused. Grateful.
- C [tts] → Grateful sounds like great, but we spell it g, r, a, t, e, plus f, u, l. Just one l! Your turn! Jealous. Confused. Grateful.
    Aloud, grate and great are the same sound, so the child hears 'sounds like great, but it's great'; spell the letters as the teacherScript does

## L1113 teacher.segments[11].subtitleEn  votes=1
before: Grateful sounds like great, but it's grate, plus f, u, l. Just one l! Your turn! Jealous. Confused. Grateful.
- C [tts] → Grateful sounds like great, but we spell it g, r, a, t, e, plus f, u, l. Just one l! Your turn! Jealous. Confused. Grateful.
    Keep subtitleEn matching the fixed say

## L1115 vocab[1].ja  votes=1
before: よほう
- A [quiz] → よほう（これから どう なるかの よそう）
    In the quiz, 'weather report' shows both 天気予報 and よほう as choices; they look like the same answer to a child

## L1115 teacher.segments[10].say  votes=1
before: Grateful. Grate, plus f, u, l. Not great! Your turn! Embarrassed. Anxious. Grateful.
- C [tts] → Grateful. G, r, a, t, e, plus f, u, l. Not g, r, e, a, t! Your turn! Embarrassed. Anxious. Grateful.
    Spoken, 'Grate, plus f, u, l. Not great!' sounds like 'Great... not great!', which contradicts itself; spelling out the letters makes the point audible

## L1115 teacher.segments[10].subtitleEn  votes=1
before: Grateful. Grate, plus f, u, l. Not great! Your turn! Embarrassed. Anxious. Grateful.
- C [tts] → Grateful. G, r, a, t, e, plus f, u, l. Not g, r, e, a, t! Your turn! Embarrassed. Anxious. Grateful.
    Keep subtitleEn matching the fixed say

## L1116 conversation.rolePlay.turns[1].answers[0].ja  votes=1
before: それは たいへんだね。それを きいて わたしも かなしいよ。
- B [consistency] → それは たいへんだね。つらかったね。
    Target expression is translated それは たいへんだね。つらかったね。 everywhere else; this is stiff translationese of 'sorry to hear that'

## L1116 teacher.segments[9].say  votes=1
before: Sound time! Some verbs have two words, but one meaning. Cheer up. Feel happy again. Link the words. Chee-rup. UP is strong!
- C [tts] → Sound time! Some verbs have two words, but one meaning. Cheer up. Feel happy again. Link the words. Chee-rup. Say up strongly!
    All-caps UP/DOWN/OUT in say can be voiced by TTS as letters (U-P). Use lowercase in say and keep caps only in the subtitle. The same pattern is in L1116-L1120 and L1125 phonics segments, so check them all when re-recording

## L1117 teacher.segments[11].say  votes=1
before: Get over. Feel better after something hard. Link it, ge-dover. Your turn! Look UP to. Let DOWN. Get OVER.
- C [tts] → Get over. Feel better after something hard. Link it, getover. Your turn! Look UP to. Let DOWN. Get OVER.
    TTS may read 'ge-dover' as 'jee Dover'. 'getover' as one word keeps the linking and is read safely (update subtitleEn the same way)

## L1117 teacher.segments[11].subtitleEn  votes=1
before: Get over. Feel better after something hard. Link it, ge-dover. Your turn! Look UP to. Let DOWN. Get OVER.
- C [tts] → Get over. Feel better after something hard. Link it, getover. Your turn! Look UP to. Let DOWN. Get OVER.
    Keep subtitleEn matching the fixed say

## L1118 teacher.segments[9].say  votes=1
before: Sound time! Open up. Start to talk about your feelings. Link it, o-pe-nup. UP is strong. Birimo opened up to Riko.
- C [tts] → Sound time! Open up. Start to talk about your feelings. Link it, oh-puh-nup. UP is strong. Birimo opened up to Riko.
    TTS is likely to read 'pe' as 'pee'; oh-puh-nup gives the intended sound (update subtitleEn the same way)

## L1118 teacher.segments[9].subtitleEn  votes=1
before: Sound time! Open up. Start to talk about your feelings. Link it, o-pe-nup. UP is strong. Birimo opened up to Riko.
- C [tts] → Sound time! Open up. Start to talk about your feelings. Link it, oh-puh-nup. UP is strong. Birimo opened up to Riko.
    Keep subtitleEn matching the fixed say

## L1122 conversation.aiTask.goalJa  votes=1
before: リコが 友だちの やくを するよ。友だちが「サッカーで ぼくに パスして くれなくて さびしかった」と いうよ（ごっこ だよ）。I'm sorry. I didn't mean to ～. で あやまろう。リコが「Why didn't you pass to me?」と きいたら りゆうを いって、つぎは どう するか いっしょに 考えよう。6 かい いじょう やりとり しよう
- B [consistency] → リコが 友だちの やくを するよ。友だちが「サッカーで わたしに パスして くれなくて さびしかった」と いうよ（ごっこ だよ）。I'm sorry. I didn't mean to ～. で あやまろう。リコが「Why didn't you pass to me?」と きいたら りゆうを いって、つぎは どう するか いっしょに 考えよう。6 かい いじょう やりとり しよう
    Riko plays the friend and says わたし in the role-play; ぼく in the instructions mismatches

## L1122 teacher.segments[8].say  votes=1
before: Here's the point. I didn't mean to means, not on purpose. But say sorry first! Then give your friend a little time.
- C [tts] → Here's the point. When you say, I didn't mean to, it means not on purpose. But say sorry first! Then give your friend a little time.
    'I didn't mean to means' is very hard to voice and to follow by ear; framing the quoted phrase gives a clean pause

## L1122 teacher.segments[8].subtitleEn  votes=1
before: Here's the point. I didn't mean to means, not on purpose. But say sorry first! Then give your friend a little time.
- C [tts] → Here's the point. When you say, I didn't mean to, it means not on purpose. But say sorry first! Then give your friend a little time.
    Keep subtitleEn matching the fixed say

## L1123 teacher.segments[9].say  votes=1
before: Voice time! Sad news? Stretch the word so a little, then let your voice fall. I'm so sorry.
- C [tts] → Voice time! Sad news? Stretch out the word, so, a little, then let your voice fall. I'm so sorry.
    Spoken without quotes, 'Stretch the word so a little' sounds like the conjunction 'so'; commas let the voice set off the word

## L1123 teacher.segments[9].subtitleEn  votes=1
before: Voice time! Sad news? Stretch the word so a little, then let your voice fall. I'm so sorry.
- C [tts] → Voice time! Sad news? Stretch out the word, so, a little, then let your voice fall. I'm so sorry.
    Keep subtitleEn matching the fixed say

## L1123 teacher.segments[10].say  votes=1
before: A friend did well? Go up on you, then down. Good for you! Checking on someone? Up at the end. Is everything all right? Your turn! I'm so sorry. Good for you! Is everything all right?
- C [tts] → A friend did well? Go up on the word you, then down. Good for you! Checking on someone? Up at the end. Is everything all right? Your turn! I'm so sorry. Good for you! Is everything all right?
    By ear 'Go up on you' sounds like it is addressed to the child; 'the word you' makes it clear

## L1123 teacher.segments[10].subtitleEn  votes=1
before: A friend did well? Go up on you, then down. Good for you! Checking on someone? Up at the end. Is everything all right? Your turn! I'm so sorry. Good for you! Is everything all right?
- C [tts] → A friend did well? Go up on the word you, then down. Good for you! Checking on someone? Up at the end. Is everything all right? Your turn! I'm so sorry. Good for you! Is everything all right?
    Keep subtitleEn matching the fixed say

## L1124 teacher.segments[8].say  votes=1
before: Here's the point. To make up, say sorry, say what you'll do next time, and then do something together. How about we, is a great start.
- C [tts] → Here's the point. To make up, say sorry, say what you'll do next time, and then do something together. Try starting with, How about we. It's a great start.
    'How about we, is a great start' voices like an unfinished question; splitting it reads naturally

## L1124 teacher.segments[8].subtitleEn  votes=1
before: Here's the point. To make up, say sorry, say what you'll do next time, and then do something together. How about we, is a great start.
- C [tts] → Here's the point. To make up, say sorry, say what you'll do next time, and then do something together. Try starting with, How about we. It's a great start.
    Keep subtitleEn matching the fixed say

## L1124 teacher.segments[10].say  votes=1
before: Good news? Go high on won, then down. How wonderful! Worried? Up at the end. Did it hurt? Your turn! That's too bad. How wonderful! Did it hurt?
- C [tts] → Good news? Go high on the won in wonderful, then down. How wonderful! Worried? Up at the end. Did it hurt? Your turn! That's too bad. How wonderful! Did it hurt?
    Heard aloud, 'Go high on won' sounds like 'on one'; naming the word makes it clear

## L1124 teacher.segments[10].subtitleEn  votes=1
before: Good news? Go high on won, then down. How wonderful! Worried? Up at the end. Did it hurt? Your turn! That's too bad. How wonderful! Did it hurt?
- C [tts] → Good news? Go high on the won in wonderful, then down. How wonderful! Worried? Up at the end. Did it hurt? Your turn! That's too bad. How wonderful! Did it hurt?
    Keep subtitleEn matching the fixed say

## L1125 teacher.segments[3].say  votes=1
before: Poster. A big paper on the wall, with pictures and words. Poster.
- C [en] → Poster. A big sheet of paper on the wall, with pictures and words. Poster.
    'A big paper' is unnatural in US English; 'a big sheet of paper' (update subtitleEn the same way)

## L1125 teacher.segments[3].subtitleEn  votes=1
before: Poster. A big paper on the wall, with pictures and words. Poster.
- C [en] → Poster. A big sheet of paper on the wall, with pictures and words. Poster.
    Keep subtitleEn matching the fixed say

## L1127 conversation.rolePlay.turns[2].partner.ja  votes=1
before: でも ながいし、ひのでを みのがしたく ないの。どうして いく べきなの？
- B [ja] → でも ながいし、ひのでを みのがしたく ないの。どうして ながい みちに するの？
    "いく べきなの" is stiff translationese for "Why should I go?"

## L1129 conversation.rolePlay.turns[3].answers[0].ja  votes=1
before: ううん、いいです。わたしには ちょっと すっぱいの。
- B [ja] → ううん、けっこうです。わたしには ちょっと すっぱいの。
    "いいです" is ambiguous (can mean yes); the lesson teaches No, thank you = けっこうです

## L1129 conversation.rolePlay.turns[5].answers[1].reply.ja  votes=1
before: あはは！ めしあがれ！
- C [ja] → あはは！ どうぞ どうぞ！
    めしあがれ is said by the host serving food; here the guest answers the host who will drink her own juice

## L1131 school.expressions[1].ja  votes=1
before: あなたは だれに あこがれて いる？ ― ぼくは おじいちゃんに あこがれて いるよ。
- A [consistency] → あなたは だれに あこがれて いる？ ― わたしは おじいちゃんに あこがれて いるよ。
    In the lesson it is Kiko (a girl, わたし) who says I look up to my grandpa; her conversation line uses わたしは

## L1131 school.expressions[0].ja  votes=1
before: わたしは おばさんを そんけい してるの。とても がまんづよい から。
- B [consistency] → わたしは おばさんに あこがれて いるの。とても がまんづよい から。
    look up to is あこがれる in the title, expression[1] and role-play; そんけいする is the vocab for admire

## L1131 conversation.lines[1].ja  votes=1
before: わたしは おばさんを そんけい してるの。とても がまんづよい から。
- B [consistency] → わたしは おばさんに あこがれて いるの。とても がまんづよい から。
    look up to is あこがれる in the title, expression[1] and role-play; そんけいする is the vocab for admire

## L1131 teacher.segments[6].subtitleJa  votes=1
before: ローワンおばあさんが「あなたは だれに あこがれて いる？」 リコちゃんは にっこり。「わたしは おばさんを そんけい してるの。とても がまんづよい から。わたしが 自転車で ころんでも、ぜんぜん いらいら しなかったの。」
- B [consistency] → ローワンおばあさんが「あなたは だれに あこがれて いる？」 リコちゃんは にっこり。「わたしは おばさんに あこがれて いるの。とても がまんづよい から。わたしが 自転車で ころんでも、ぜんぜん いらいら しなかったの。」
    look up to is あこがれる in the title, expression[1] and role-play; そんけいする is the vocab for admire

## L1131 teacher.segments[15].subtitleJa  votes=1
before: 「わたしは おばさんを そんけい してるの。とても がまんづよい から。」
- B [consistency] → 「わたしは おばさんに あこがれて いるの。とても がまんづよい から。」
    look up to is あこがれる in the title, expression[1] and role-play; そんけいする is the vocab for admire

## L1131 phonics.tipJa  votes=1
before: -ful は「いっぱいの」（help ＋ ful ＝ helpful やくに 立つ。l は 1つ）、-ive は「～する たちの」（creative くふうする ちからの ある）、-ous は「～を たくさん もった」（generous 気前の いい。おわりは「アス」）。
- B [ja] → -ful は「いっぱいの」（help ＋ ful ＝ helpful やくに 立つ。l は 1つ）、-ive は「～する ちからの ある」（creative くふうする ちからの ある）、-ous は「～を たくさん もった」（generous 気前の いい。おわりは「アス」）。
    "～する たちの" is obscure for a child; segment 10 already says ～する ちからの ある

## L1131 conversation.lines[3].ja  votes=1
before: 自転車の のりかたを おしえて くれたの。わたしは なんども ころんだ けど、ぜんぜん いらいら しなかった。
- C [ja] → 自転車の のりかたを おしえて くれたの。わたしは なんども ころんだ けど、おばさんは ぜんぜん いらいら しなかった。
    Subject switch is unclear: it reads as if わたし never got annoyed; the aunt did not

## L1131 teacher.segments[18].say  votes=1
before: Quiz time! Riko's aunt waits calmly and never gets annoyed. Which word fits her? A, generous. B, patient. Think!
- C [tts] → Quiz time! Riko's aunt waits calmly and never gets annoyed. Which word fits her? Choice A, generous. Choice B, patient. Think!
    A lone "A," before a phrase is read by TTS as the article "uh", so the child does not hear a choice label; "Choice A" (same fix as earlier worlds)

## L1131 teacher.segments[18].subtitleEn  votes=1
before: Quiz time! Riko's aunt waits calmly and never gets annoyed. Which word fits her? A, generous. B, patient. Think!
- C [tts] → Quiz time! Riko's aunt waits calmly and never gets annoyed. Which word fits her? Choice A, generous. Choice B, patient. Think!
    Keep subtitle matching the say fix

## L1132 teacher.segments[18].say  votes=1
before: Quiz time! Which question gives you a story? A, Were you nervous? B, How did you feel at that moment? Think!
- C [tts] → Quiz time! Which question gives you a story? Choice A, Were you nervous? Choice B, How did you feel at that moment? Think!
    A lone "A," before a phrase is read by TTS as the article "uh", so the child does not hear a choice label; "Choice A" (same fix as earlier worlds)

## L1132 teacher.segments[18].subtitleEn  votes=1
before: Quiz time! Which question gives you a story? A, Were you nervous? B, How did you feel at that moment? Think!
- C [tts] → Quiz time! Which question gives you a story? Choice A, Were you nervous? Choice B, How did you feel at that moment? Think!
    Keep subtitle matching the say fix

## L1133 teacher.segments[18].say  votes=1
before: Quiz time! Young Rowan walked to school every day. Where was it? A, right next to the farm. B, far away, over three hills. Think!
- C [tts] → Quiz time! Young Rowan walked to school every day. Where was it? Choice A, right next to the farm. Choice B, far away, over three hills. Think!
    A lone "A," before a phrase is read by TTS as the article "uh", so the child does not hear a choice label; "Choice A" (same fix as earlier worlds)

## L1133 teacher.segments[18].subtitleEn  votes=1
before: Quiz time! Young Rowan walked to school every day. Where was it? A, right next to the farm. B, far away, over three hills. Think!
- C [tts] → Quiz time! Young Rowan walked to school every day. Where was it? Choice A, right next to the farm. Choice B, far away, over three hills. Think!
    Keep subtitle matching the say fix

## L1134 teacher.segments[18].say  votes=1
before: Quiz time! What is a quote? A, the exact words someone said. B, the big title at the top. Think!
- C [tts] → Quiz time! What is a quote? Choice A, the exact words someone said. Choice B, the big title at the top. Think!
    A lone "A," before a phrase is read by TTS as the article "uh", so the child does not hear a choice label; "Choice A" (same fix as earlier worlds)

## L1134 teacher.segments[18].subtitleEn  votes=1
before: Quiz time! What is a quote? A, the exact words someone said. B, the big title at the top. Think!
- C [tts] → Quiz time! What is a quote? Choice A, the exact words someone said. Choice B, the big title at the top. Think!
    Keep subtitle matching the say fix

## L1135 teacher.segments[7].subtitleJa  votes=1
before: ハルくん「雨の 日は どう でしたか？」 おばあさん「びしょぬれ！ ほんとに びしょぬれ！ でも 歌を うたって あるきつづけたの。」 キコちゃんは しけんの ことを きくよ。おばあさん「天にも のぼる 気持ち だったわ！」
- B [consistency] → ハルくん「雨の 日は どう でしたか？」 おばあさん「びしょぬれ！ ほんとに びしょぬれ！ でも 歌を うたって あるきつづけたの。」 キコちゃんは しけんの ことを きくよ。おばあさん「さいこうに うれしかったわ！」
    over the moon is taught as さいこうに うれしい; 天にも のぼる 気持ち is the L1127 translation of on cloud nine (quizzes test them separately)

## L1135 teacher.segments[0].subtitleJa  votes=1
before: やあ、みなさん！ まえの かいは 記事を 書いたね。こんやは インタビュー番組！ 村の ホールは 人で いっぱい。フィンが いちばん まえの れつで 手を ふって いるよ。
- B [consistency] → やあ、みなさん！ まえの かいは 記事を 書いたね。こんやは インタビュー番組！ 村の 集会所は 人で いっぱい。フィンが いちばん まえの れつで 手を ふって いるよ。
    village hall is taught as 村の 集会所 (L1130 vocab)

## L1135 teacher.segments[17].say  votes=1
before: Your turn! You're the host. Introduce a guest, like my coach or my grandpa. Say, Our guest today is.
- C [tts] → Your turn! You're the host. Introduce a guest, like my coach or my grandpa. Say, Our guest today is, and then your guest.
    The line ends on a hanging "is." which TTS reads as a full stop; finish the instruction

## L1135 teacher.segments[17].subtitleEn  votes=1
before: Your turn! You're the host. Introduce a guest, like my coach or my grandpa. Say, Our guest today is.
- C [tts] → Your turn! You're the host. Introduce a guest, like my coach or my grandpa. Say, Our guest today is, and then your guest.
    Keep subtitle matching the say fix

## L1135 teacher.segments[18].say  votes=1
before: Quiz time! Riko stands at the microphone and asks the questions. Is she A, the host, or B, the guest? Think!
- C [tts] → Quiz time! Riko stands at the microphone and asks the questions. Is she choice A, the host, or choice B, the guest? Think!
    A lone "A," before a phrase is read by TTS as the article "uh", so the child does not hear a choice label; "Choice A" (same fix as earlier worlds)

## L1135 teacher.segments[18].subtitleEn  votes=1
before: Quiz time! Riko stands at the microphone and asks the questions. Is she A, the host, or B, the guest? Think!
- C [tts] → Quiz time! Riko stands at the microphone and asks the questions. Is she choice A, the host, or choice B, the guest? Think!
    Keep subtitle matching the say fix

## L1136 conversation.lines[8].ja  votes=1
before: そうだね、でも たのしい。それに 2 点 とれたから、天にも のぼる 気持ち！
- B [consistency] → そうだね、でも たのしい。それに 2 点 とれたから、さいこうに うれしい！
    over the moon is taught as さいこうに うれしい; 天にも のぼる 気持ち is the L1127 translation of on cloud nine (quizzes test them separately)

## L1136 teacher.segments[3].subtitleJa  votes=1
before: quiz bell。チーン！ こたえが わかったら ならしてね。クイズの ベル。
- B [ja] → quiz bell。チリン！ こたえが わかったら ならしてね。クイズの ベル。
    チーン suggests a microwave/altar bell; a quiz bell is チリン (as fixed in world 35); lines[1] uses ピンポン

## L1136 teacher.segments[6].subtitleJa  votes=1
before: こころの かんようく クイズへ ようこそ！「feel blue って どういう いみ？」 キコちゃんが いちばんに ならす。「チーン！ かなしい 気持ちに なる って いみ。」 せいかい！
- B [ja] → こころの かんようく クイズへ ようこそ！「feel blue って どういう いみ？」 キコちゃんが いちばんに ならす。「チリン！ かなしい 気持ちに なる って いみ。」 せいかい！
    チーン suggests a microwave/altar bell; a quiz bell is チリン (as fixed in world 35); lines[1] uses ピンポン

## L1136 teacher.segments[11].subtitleJa  votes=1
before: からだを うごかそう！ クイズの ベルを ならして！ チーン！ こんどは ちょうちょの ように 手を ひらひら！
- B [ja] → からだを うごかそう！ クイズの ベルを ならして！ チリン！ こんどは ちょうちょの ように 手を ひらひら！
    チーン suggests a microwave/altar bell; a quiz bell is チリン (as fixed in world 35); lines[1] uses ピンポン

## L1136 teacher.segments[9].say  votes=1
before: Review time! Jealous. The e and a make a short e. Jealous. Look up to. Link it, and say UP strongly. Look UP to.
- C [tts] → Review time! Jealous. The E and A make a short E sound. Jealous. Look up to. Link it, and say UP strongly. Look UP to.
    Lowercase "a" is read as the article "uh" ("the ee and uh make uh short ee"); letter names in capitals

## L1136 teacher.segments[9].subtitleEn  votes=1
before: Review time! Jealous. The e and a make a short e. Jealous. Look up to. Link it, and say UP strongly. Look UP to.
- C [tts] → Review time! Jealous. The E and A make a short E sound. Jealous. Look up to. Link it, and say UP strongly. Look UP to.
    Keep subtitle matching the say fix

## L1139 conversation.rolePlay.turns[1].answers[1].ja  votes=1
before: いちばん おぼえて いそうな ことは？
- B [ja] → いちばん わすれられない ことは？
    "おぼえて いそうな" is unnatural for "What will you remember most?"

## L1140 conversation.lines[3].ja  votes=1
before: ぼくは パンケーキで 天にも のぼる 気持ちに なれるって まなんだ！ もちろん 友だちでもね。
- B [consistency] → ぼくは パンケーキで さいこうに うれしく なれるって まなんだ！ もちろん 友だちでもね。
    over the moon is taught as さいこうに うれしい; 天にも のぼる 気持ち is the L1127 translation of on cloud nine (quizzes test them separately)

## L1140 conversation.rolePlay.turns[5].answers[1].reply.ja  votes=1
before: てんにも のぼる きもち！ にじが もどったから！
- B [consistency] → さいこうに うれしい！ にじが もどったから！
    over the moon is taught as さいこうに うれしい; 天にも のぼる 気持ち is the L1127 translation of on cloud nine (quizzes test them separately)
