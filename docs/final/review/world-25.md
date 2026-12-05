# FINAL 3 内容レビュー: ワールド25（レッスン 721〜750・ぜんぶ 小4）

- 日付: 2026-12-06
- やりかた: ワールド1〜24 と おなじ（3人 × 前半・後半）。なおしは `.tmp/review/w25-gen.cjs` で つくり（from/to で 一部 なおし）、`content-review-apply` で あてた。4年生の きまり（1〜3年の 漢字は よい・4年 いじょうの 漢字と 文法の ことば〈複合語・ぼいん・しいん・間接的 など〉は かな／こどもの ことば・文を よむ／かく かだいは きく／いう に）。なおした あと `w21-scan.cjs` で こどもの 欄に 4年 いじょうの 漢字が のこって いない ことを たしかめた（のこりは 親の 画面の `school.testPoints` だけ: L740・L746〜L750 の「複合語」7 欄と L750 testPoints[0]「表現（描写・推量…）」。どれも 2人の 指摘 なし。〇 は ロールプレイの あなうめ）。こどもを 5・6年生／ちゅうがくせいに する ことばは なかった（L750 は「ワールド26、ひびきの げきじょうへ」で おわる）。
- 指摘 266（欄 138・2人 いじょう 73・客観 67）→ なおし **88 欄**（91 なおし。台本 `scripts/roleplay/world-25.ts` も おなじ ように）。指摘の ぜんぶは `findings-25.md`。

## おもな なおし
- **4年 いじょうの 漢字・文法の ことば（2〜3人・客観）**: L726 tipJa「英語」→ えいご。L731〜L735 testPoints「複合語」→ 2つの ことばが くっついた ことば（tipJa と おなじ）。L734 school.topic「間接的な しつもんの 入門」→「〜か しってる？」の ききかたの はじめ。L736・L738 seg9 ja「ぼいんを きいて」→ ことばの なかの おとを きいて。L741・L749・L750 の「洞くつ」→ どうくつ、L749・L750「ひびきの劇場」→ ひびきの げきじょう。scan の のこり: L749 titleJa「なぞときの洞くつ ふりかえり」→ なぞときの どうくつ ふりかえり（curriculum-index も つくりなおした）、L749 school.topic（洞・表現・劇）・L750 school.topic（洞）。L724 tipJa「しいん ＋ y」→ y の まえが a・i・u・e・o で ない（ワールド22 と おなじ）。
- **文を よむ／かく かだい → きく／いう（3人・4年生の きまり）**: L736 seg0「Let's read it together」→ find out、ロールプレイ「Can you read them?」→ There's a riddle on it. Do you remember it?（starterEn も）、「You read the riddle」→ You tell me a riddle、「Let's write them down!」→ Let's tell them to everyone!。L737「You read the riddle to me」→ You tell me the riddle。L739 seg0「riddle writers… write… Pencils ready?」→ riddle makers… make… Ready?。L740 tpr[1]「Stand up and read your riddle.」→ say your riddle（ならう ことば・スライド・seg11・seg13 も そろえた）。L746 seg0・seg1「Read/read it」→ listen、seg19「Super reading!」→ Super listening!。L748 closing「We wrote」→ We made。L733 goalJa「ノートに まとめよう」→ きいて みよう。
- **なりたたない・あわない（客観）**: L740 goalJa「ビリモが Areの やくを するよ」（こわれた ぶん・3人）→ けして「ビリモの Are you ～? に」。L742 goalJa どろぼうを みたのは リコ では なく ベラ（リコが えんじる）。L743 goalJa「ネコが ケーキを たべた」→ ピップの やくで「ハルが おうかんを とった」（ロールプレイと あわない・3人）。L732 lines[0]・seg6 ja「たからばこ」→ ガラスの はこ（en と あわない・3人）。L733 ロールプレイ「three o'clock today」→ yesterday（3じ まえだと こたえられない・A+B）。L722「Ask me about it!」→ Let's find out!（きいて と いって「わからない」・B＋A）。L744 コーラの「Here's the crown.」→ I'll take it to Luma now.（ルーマに かえして に あわない・B。台本では 2つの reply が おなじ 文 なので 2つとも）。L736・L750 ピアノの なぞなぞ「かぎが ある」→ かぎ（キー）が ある（lines[5] と おなじ・B）。L723 tipJa「loud（おおきい おと）」→ おとが おおきい（B）。
- **なまえ・やくを そろえる（2〜3人）**: L731 seg0 ja「なぞなぞの どうくつ」→ なぞときの どうくつ。L749 ロールプレイ「こだまの げきじょう」→ ひびきの げきじょう。L727 ロールプレイ「うえが まるくて… ギザギザ」→ あたまが まるくて… ぎざぎざ（expressions と おなじ）。L740 tipJa「footstep（あしおと）」→ あしあと・あしおと（L737 の こたえは あしあと）。L729 topic・testPoints「いいわける」→ つかいわける。L749 seg8「Sure it's not!」→ You're sure it's not!（A+C）。L748 seg17 ja の みほん「ぼくの くつした」→ くつした（A+B）。

## なおさなかった おもな もの
- **L739 は「なぞなぞを かく」レッスン そのもの**: ならう 文「First, think of an answer. Then, write three hints.」・tpr「Write your first hint.」・title「Write Your Own Riddle」・会話 などは ならう ことばで、2人の 指摘も seg0 だけ → seg0 だけ なおした（ヒントは みじかい ことば）。かえるなら レッスンごと → リードへ。
- L746 ならう 文「Read the story. Then, guess.」（A 1人。C は「ともだちに いう ことば なので のこす」）→ のこした。school.topic・testPoints の「よんで」も 親の 画面で 1人。
- L733・L742 の tpr「Write a note.」・L731 の「write down every clue」・L733 lines[6]「Write every answer in your notebook」→ メモを かく まね（からだの うごき）・指摘 なし。
- 親の 画面／なかの メモ（B 1人）: L721〜L735 teacherScript の「Let's read …」（かんばん・ノートを よむ）、L731 teacherScript「someone」、L740・L746〜L750 testPoints の 複合語、L750 testPoints[0]。
- L736「A chair? Good answer!」（B）→ いすも「あしが 4本 あって あるけない」ので こたえと して なりたつ。
- L726・L727「might は ひくい」と L728 から「まんなか」（A）→ L726・L727 は must と くらべる だけ（can't は L728 から）なので まちがいと いえない。L749 も「Hand low, it might be」。
- 1人の 指摘（このみ・ゆれ）: L725 みずの たまり（B）、L730 guess の やく（B）、L736・L738 say の「vowels」（B。ja だけ なおした ワールド24 と おなじ）、L738 closing ja（B）、L743「Watch!」（C）、L746 ロールプレイ「It was asleep」（B）、L747 だめ（B）、L737 seg17 の くぎり（C）。
- `check:data` で かわる `docs/run10/report/data.md` は もとに もどした。`exports/teacher/0740`・`tmp-teacher/L731-740.json` に「read your riddle」が のこる（つくりなおしの ファイル・さわって いない）。

## リードの あとの なおし（コード・のこり）
- **L736・L737 の 解説**: にた ことばの れい（I'm scared. ＝ I'm afraid.）と つぎの 文の あいだに スペース（「afraid.おなじ」→「afraid. おなじ」）。
- **クイズの 解説（コード・リード）**: ワールド21〜25 の テンプレートから ぼいん・しいん・英語・接頭辞・以外 を けした（`w21〜w25Phonics.ts`。「y の まえが a・i・u・e・o では ない ときは」「みじかい おとの あとに」「えいご」など）。テスト `tests/final-content-review.test.ts`（L601〜750 × seed 12 で 解説に のこり 0）。

## BACKLOG
- **コードの クイズ（`quiz-template`）**: L726〜L730 解説「英語の ことばは v で おわらないので」→ えいご（英 は 4年・3人・客観）。L722・L748 解説「happy の ように しいん ＋ y で おわる ことばは」→ y の まえが a・i・u・e・o で ない（3人・客観）。L736・L737 解説「I'm afraid.おなじ ことばを…」「end at five.おなじ」→ れいと 文の あいだに スペース（A+B）。
- **ロールプレイの チェック（コード）**: ワールド21・22 の `partner-third-person`・`targetVariants` は まだ。ワールド25 では sim に はじかれた なおしは なかった。
- 声（C だけ）: 大文字の つよさ（L731 seg10 FOOT・SOME、L733 seg10 KEY・MOON、L734 seg10 DOOR・NOTE）、L735 seg9 小文字の「e」「i, v, e」、L747 seg17・L749 seg17「there's a, and」→ 声を つくる まえに まとめて。

## なおした 欄（88 欄・91 なおし）

| L | 欄 | before | after | 理由 |
|---:|---|---|---|---|
| 726 | `phonics.tipJa` | ive を つけると「〜する せいしつの」の ことば。act → active、create → creative（e を とって ive）、detect → detective（たんてい）、invent → inventive。英語の ことばは v で おわらないので、さいごの e を わすれずに。 | ive を つけると「〜する せいしつの」の ことば。act → active、create → creative（e を とって ive）、detect → detective（たんてい）、invent → inventive。えいごの ことばは v で おわらないので、さいごの e を わすれずに。 | objective(A+B+C): 英 は 4年の 漢字 |
| 724 | `phonics.tipJa` | fair（こうへいな）→ fairness、clever（かしこい）→ cleverness。lazy・tidy の ように しいん ＋ y で おわる ことばは y を i に かえて laziness・tidiness。 | fair（こうへいな）→ fairness、clever（かしこい）→ cleverness。lazy・tidy の ように y の まえが a・i・u・e・o で ない ことばは y を i に かえて laziness・tidiness。 | objective(B): しいん（子音）は こどもの ことばに（ワールド22 L647 と おなじ） |
| 731 | `school.testPoints[1]` | 複合語（foot ＋ print・flash ＋ light・some ＋ body・finger ＋ print） | 2つの ことばが くっついた ことば（foot ＋ print・flash ＋ light・some ＋ body・finger ＋ print） | objective(A+C)+B: 複合語 は 文法の ことば（複 は 5年）・tipJa と おなじ いいかた |
| 732 | `school.testPoints[1]` | 複合語（no ＋ body・some ＋ where・every ＋ where・some ＋ thing） | 2つの ことばが くっついた ことば（no ＋ body・some ＋ where・every ＋ where・some ＋ thing） | objective(A+C)+B: 複合語 は 文法の ことば（複 は 5年）・tipJa と おなじ いいかた |
| 733 | `school.testPoints[1]` | 複合語（key ＋ hole・foot ＋ step・moon ＋ light・water ＋ fall） | 2つの ことばが くっついた ことば（key ＋ hole・foot ＋ step・moon ＋ light・water ＋ fall） | objective(A+C)+B: 複合語 は 文法の ことば（複 は 5年）・tipJa と おなじ いいかた |
| 734 | `school.testPoints[1]` | 複合語（door ＋ way・stair ＋ case・book ＋ shelf・note ＋ book） | 2つの ことばが くっついた ことば（door ＋ way・stair ＋ case・book ＋ shelf・note ＋ book） | objective(A+C)+B: 複合語 は 文法の ことば（複 は 5年）・tipJa と おなじ いいかた |
| 735 | `school.testPoints[1]` | ふりかえり（複合語・-ness・-ive） | ふりかえり（2つの ことばが くっついた ことば・-ness・-ive） | objective(A+C)+B: おなじ |
| 734 | `school.topic` | Do you know who took it?：もくげきしゃに、だれが とったか・どこに いるか を ていねいに きく（間接的な しつもんの 入門） | Do you know who took it?：もくげきしゃに、だれが とったか・どこに いるか を ていねいに きく（「〜か しってる？」の ききかたの はじめ） | objective(A+B+C): 間接的・入門 は 文法の ことば（接 5年・的 4年） |
| 729 | `school.topic` | It's probably a bear's footprint.：あしあとを しらべて、どの くらい たしかかを いいわける（maybe / probably / definitely） | It's probably a bear's footprint.：あしあとを しらべて、どの くらい たしかかを つかいわけて いう（maybe / probably / definitely） | A+B: いいわける は「いいわけ」に よめる（goalJa は つかいわける） |
| 729 | `school.testPoints[0]` | maybe・probably・definitely で どの くらい たしかかを いいわけられる | maybe・probably・definitely で どの くらい たしかかを つかいわけられる | objective(A)+B: おなじ |
| 736 | `teacher.segments[9].subtitleJa` | おとの じかん！ ぼいんを きいて。silent は eye の「アイ」。strange は day の「エイ」。scared は hair と おなじ おと。clever は egg の「エ」。 | おとの じかん！ ことばの なかの おとを きいて。silent は eye の「アイ」。strange は day の「エイ」。scared は hair と おなじ おと。clever は egg の「エ」。 | A+B+C: ぼいん（母音）は こどもの ことばに |
| 738 | `teacher.segments[9].subtitleJa` | おとの じかん！ ぼいんを きいて。huge は you と おなじ「ユー」。tiny は「アイ」。giant も「アイ」。enormous は まんなかが つよい。e-nor-mous！ | おとの じかん！ ことばの なかの おとを きいて。huge は you と おなじ「ユー」。tiny は「アイ」。giant も「アイ」。enormous は まんなかが つよい。e-nor-mous！ | A+B+C: おなじ |
| 741 | `conversation.sceneJa` | 洞くつで 20 の しつもん ゲーム | どうくつで 20 の しつもん ゲーム | objective(A+B+C): 洞 は 4年 いじょうの 漢字 |
| 741 | `conversation.lines[5].ja` | ひるま この 洞くつで ねむる？ コウモリ？ | ひるま この どうくつで ねむる？ コウモリ？ | objective(A+B+C): おなじ |
| 749 | `conversation.sceneJa` | 洞くつの さよなら たんけんで、ルーマから しょうたいじょうを もらう | どうくつの さよなら たんけんで、ルーマから しょうたいじょうを もらう | objective(A+B+C): おなじ |
| 749 | `conversation.aiTask.goalJa` | ハルと 洞くつを さいごに たんけんしよう。There's ～. で みえる ものを せつめいし、ハルの ふしぎな おとに It might be ～. / It must be ～. / It can't be ～. で こたえよう | ハルと どうくつを さいごに たんけんしよう。There's ～. で みえる ものを せつめいし、ハルの ふしぎな おとに It might be ～. / It must be ～. / It can't be ～. で こたえよう | objective(A+B+C): おなじ |
| 749 | `conversation.lines[3].ja` | ルーマが しょうたいじょうを くれたよ。「こだまを たどって、ひびきの劇場へ」だって。 | ルーマが しょうたいじょうを くれたよ。「こだまを たどって、ひびきの げきじょうへ」だって。 | objective(A+B+C): 劇 は 6年の 漢字（L750 seg20 は ひびきの げきじょう） |
| 750 | `conversation.sceneJa` | 洞くつの 大広間で なぞときショー | どうくつの 大広間で なぞときショー | objective(A+B+C): 洞 は 4年 いじょうの 漢字 |
| 750 | `conversation.lines[4].ja` | きいて！ こだまが よんでる。ハロー、ハロー、ハロー。ひびきの劇場へ いこう！ | きいて！ こだまが よんでる。ハロー、ハロー、ハロー。ひびきの げきじょうへ いこう！ | objective(A+B+C): 劇 は 6年の 漢字 |
| 749 | `titleJa` | なぞときの洞くつ ふりかえり | なぞときの どうくつ ふりかえり | objective(scan): 洞 は 4年 いじょうの 漢字（ほかの 欄と おなじ どうくつ） |
| 749 | `school.topic` | There's ～. / It might be ～. / It must be ～.：洞くつの さよなら たんけんで、ワールド25 の 表現を つかう。ルーマから ひびきの劇場への しょうたいじょう | There's ～. / It might be ～. / It must be ～.：どうくつの さよなら たんけんで、ワールド25 の いいかたを つかう。ルーマから ひびきの げきじょうへの しょうたいじょう | objective(scan): 洞・現・劇 は 4年 いじょうの 漢字 |
| 750 | `school.topic` | The case is closed! Great detective work!：洞くつの 大広間で、ワールド25 なぞときショー（なぞなぞ・20 の しつもん・すいりの はっぴょう） | The case is closed! Great detective work!：どうくつの 大広間で、ワールド25 なぞときショー（なぞなぞ・20 の しつもん・すいりの はっぴょう） | objective(scan): 洞 は 4年 いじょうの 漢字 |
| 731 | `teacher.segments[0].subtitleJa` | こんにちは、たんていさん！ カチッ！ かいちゅうでんとうが ついたよ。いま なぞなぞの どうくつの おくに いるの。しーっ。ゆかを みて。あれは なに？ | こんにちは、たんていさん！ カチッ！ かいちゅうでんとうが ついたよ。いま なぞときの どうくつの おくに いるの。しーっ。ゆかを みて。あれは なに？ | A+B+C: ほかの ところは ぜんぶ なぞときの どうくつ |
| 749 | `conversation.rolePlay.turns[4].answers[0].ja` | こだまを たどって、こだまの げきじょうへ。 | こだまを たどって、ひびきの げきじょうへ。 | A+B+C: lines[3]・L750 は ひびきの げきじょう（ワールド26 の なまえ） |
| 749 | `conversation.rolePlay.turns[4].answers[0].reply.ja` | こだまの げきじょう！ たのしそう！ | ひびきの げきじょう！ たのしそう！ | A+B+C: おなじ |
| 727 | `conversation.rolePlay.turns[2].answers[0].ja` | うえが まるくて、ちいさな ギザギザが あるから。 | あたまが まるくて、ちいさな ぎざぎざが あるから。 | A+B: expressions・seg と おなじ やく |
| 727 | `conversation.rolePlay.turns[2].answers[0].reply.ja` | うん、その ちいさな ギザギザ！ かぎには そういう ギザギザが あるよね。 | うん、その ちいさな ぎざぎざ！ かぎには そういう ぎざぎざが あるよね。 | A+B: おなじ（ひょうきを そろえる） |
| 740 | `phonics.tipJa` | まとめ: huge ≒ big（とても おおきい）、tiny ≒ small（とても ちいさい）、foot ＋ step → footstep（あしおと）、kind ＋ ness → kindness（やさしさ）。ともだちの なぞなぞには kindness で はくしゅ！ | まとめ: huge ≒ big（とても おおきい）、tiny ≒ small（とても ちいさい）、foot ＋ step → footstep（あしあと・あしおと）、kind ＋ ness → kindness（やさしさ）。ともだちの なぞなぞには kindness で はくしゅ！ | A+B+C: L737 の なぞなぞの こたえ Footsteps は あしあと |
| 732 | `conversation.lines[0].ja` | みて！たからばこが からっぽ！ | みて！ガラスの はこが からっぽ！ | objective(A+B)+C: en は The glass box（ロールプレイも ガラスの はこ） |
| 732 | `teacher.segments[6].subtitleJa` | みて みよう。リコちゃん「みて！ たからばこが からっぽ！」 ハルくん「おうかんは きのう ここに あったのに。いまは ない。」 | みて みよう。リコちゃん「みて！ ガラスの はこが からっぽ！」 ハルくん「おうかんは きのう ここに あったのに。いまは ない。」 | objective(A+B)+C: say と あわない |
| 740 | `conversation.aiTask.goalJa` | ビリモが Areの やくを するよ。ビリモと なぞなぞ たいかいを しよう。I'm ～. I have ～, but no ～. で なぞなぞを だして、Are you ～? に Yes, I am. / No, I'm not. で こたえよう | ビリモと なぞなぞ たいかいを しよう。I'm ～. I have ～, but no ～. で なぞなぞを だして、ビリモの Are you ～? に Yes, I am. / No, I'm not. で こたえよう | objective(A+B+C):「Areの やく」は こわれた ぶん |
| 742 | `conversation.aiTask.goalJa` | リコが みた どろぼうを Was the thief tall? / Did it have wings? など はい・いいえの しつもんで しぼりこもう。さいごに どんな どろぼうか まとめて いおう | リコが えんじる コウモリの ベラが みた どろぼうを Was the thief tall? / Did it have wings? など はい・いいえの しつもんで しぼりこもう。さいごに どんな どろぼうか まとめて いおう | objective(A+B): どろぼうを みたのは ベラ（リコは ベラの やく） |
| 743 | `conversation.aiTask.goalJa` | キコが「ネコが ケーキを たべた」と すいりするよ。It can't be the cat. ＋ りゆう で はんろんしよう。Why do you think so? / Are you sure? も つかおう | キコが ピップの やくで「ハルが おうかんを とった」と いうよ。It can't be Haru. ＋ りゆう で はんろんしよう。Why do you think so? / Are you sure? も つかおう | objective(A+B+C): ロールプレイは ピップが ハルを うたがう 場面（ネコと ケーキ では ない） |
| 733 | `conversation.rolePlay.turns[4].partner.en` | Now be yourself! What were you doing at three o'clock today? | Now be yourself! What were you doing at three o'clock yesterday? | objective(A+B): 3じ まえに うけると こたえられない（seg17 は Yesterday） |
| 733 | `conversation.rolePlay.turns[4].partner.ja` | こんどは きみ じしんの ことを おしえて！ きょうの 3じ、なにを してた？ | こんどは きみ じしんの ことを おしえて！ きのうの 3じ、なにを してた？ | objective(A+B): おなじ |
| 722 | `conversation.rolePlay.turns[1].partner.en` | I can't see the middle of the hall from here. Ask me about it! | I can't see the middle of the hall from here. Let's find out! | objective(B)+A: きいてと いって「わからない」と こたえる（なりたたない） |
| 722 | `conversation.rolePlay.turns[1].partner.ja` | ここからだと ひろまの まんなかが みえないの。きいて みて！ | ここからだと ひろまの まんなかが みえないの。しらべて みよう！ | objective(B)+A: おなじ |
| 744 | `conversation.rolePlay.turns[4].answers[0].reply.en` | I will! Here's the crown. | I will! I'll take it to Luma now. | objective(B):「ルーマに かえして」に「はい、おうかん」（こどもに わたす）は あわない |
| 744 | `conversation.rolePlay.turns[4].answers[0].reply.ja` | そうする！ はい、おうかん。 | そうする！ いまから ルーマに かえして くるね。 | objective(B): おなじ |
| 744 | `conversation.rolePlay.turns[4].answers[1].reply.en` | I will! Here's the crown. | I will! I'll take it to Luma now. | objective(B):「ルーマに かえして」に「はい、おうかん」（こどもに わたす）は あわない |
| 744 | `conversation.rolePlay.turns[4].answers[1].reply.ja` | そうする！ はい、おうかん。 | そうする！ いまから ルーマに かえして くるね。 | objective(B): おなじ |
| 736 | `conversation.rolePlay.turns[2].answers[0].ja` | もう 1つ なぞなぞ だよ。かぎが あるけど、ドアは あけられない。なーんだ？ | もう 1つ なぞなぞ だよ。かぎ（キー）が あるけど、ドアは あけられない。なーんだ？ | objective(B): ピアノは「キー」。かぎ だけ では なぞなぞが なりたたない（lines[5] と おなじ） |
| 736 | `conversation.rolePlay.turns[2].answers[0].reply.ja` | かぎが あるのに ドアが あけられない？ ピアノ？ | キーが あるのに ドアが あけられない？ ピアノ？ | objective(B): おなじ |
| 750 | `conversation.rolePlay.turns[1].partner.ja` | わたしの なぞなぞ だよ。かぎが あるけど、ドアは あけられない。しつもんして！ | わたしの なぞなぞ だよ。かぎ（キー）が あるけど、ドアは あけられない。しつもんして！ | objective(B): おなじ（L736 と そろえる） |
| 723 | `phonics.tipJa` | loud（おおきい おと）→ loudness（おとの おおきさ）、sweet → sweetness（あまさ）、fresh → freshness（しんせんさ）、thick → thickness（ぶあつさ）。もとの ことばは そのまま、おわりに ness。 | loud（おとが おおきい）→ loudness（おとの おおきさ）、sweet → sweetness（あまさ）、fresh → freshness（しんせんさ）、thick → thickness（ぶあつさ）。もとの ことばは そのまま、おわりに ness。 | objective(B): loud は「おおきい おと」（もの）では なく ようすの ことば |
| 749 | `teacher.segments[8].say` | Here's the point. Use your sure-o-meter! Hand low, it might be. Not so sure. Hand high, it must be. Almost sure. Shake your head, it can't be. Sure it's not! | Here's the point. Use your sure-o-meter! Hand low, it might be. Not so sure. Hand high, it must be. Almost sure. Shake your head, it can't be. You're sure it's not! | A+C: Sure it's not! は ふしぜん（ひにくにも きこえる） |
| 749 | `teacher.segments[8].subtitleEn` | Here's the point. Use your sure-o-meter! Hand low, it might be. Not so sure. Hand high, it must be. Almost sure. Shake your head, it can't be. Sure it's not! | Here's the point. Use your sure-o-meter! Hand low, it might be. Not so sure. Hand high, it must be. Almost sure. Shake your head, it can't be. You're sure it's not! | A+C: Sure it's not! は ふしぜん（ひにくにも きこえる） |
| 736 | `teacher.segments[0].say` | Hello, riddle fans! The footprints stop at a big stone door. There are words on it. Is it a riddle? Let's read it together! | Hello, riddle fans! The footprints stop at a big stone door. There are words on it. Is it a riddle? Let's find out together! | A+B+C: 4年生に 文を よむ かだいは しない |
| 736 | `teacher.segments[0].subtitleEn` | Hello, riddle fans! The footprints stop at a big stone door. There are words on it. Is it a riddle? Let's read it together! | Hello, riddle fans! The footprints stop at a big stone door. There are words on it. Is it a riddle? Let's find out together! | A+B+C: 4年生に 文を よむ かだいは しない |
| 736 | `teacher.segments[0].subtitleJa` | こんにちは、なぞなぞ ファンの みんな！ あしあとは おおきな いしの とびらで とまって いるよ。ことばが かいて ある。なぞなぞ かな？ いっしょに よもう！ | こんにちは、なぞなぞ ファンの みんな！ あしあとは おおきな いしの とびらで とまって いるよ。ことばが かいて ある。なぞなぞ かな？ いっしょに たしかめよう！ | A+B+C: おなじ |
| 736 | `conversation.rolePlay.turns[0].partner.en` | Look at the stone door! There are words on it. Can you read them? | Look at the stone door! There's a riddle on it. Do you remember it? | A+B: 文を よむ かだい → キコが いった なぞなぞを おぼえてる？ |
| 736 | `conversation.aiTask.starterEn` | Look at the stone door! There are words on it. Can you read them? | Look at the stone door! There's a riddle on it. Do you remember it? | A+B: 文を よむ かだい → キコが いった なぞなぞを おぼえてる？ |
| 736 | `conversation.rolePlay.turns[0].partner.ja` | いしの とびらを みて！ ことばが かいて あるよ。よめる？ | いしの とびらを みて！ なぞなぞが かいて あるよ。おぼえてる？ | A+B: おなじ |
| 736 | `conversation.rolePlay.turns[2].partner.en` | There's one more door. You read the riddle, and I'll guess! | There's one more door. You tell me a riddle, and I'll guess! | A+B+C: よむ → いう |
| 736 | `conversation.rolePlay.turns[2].partner.ja` | もう 1つ とびらが あるよ。きみが なぞなぞを よんで、ぼくが あてるね！ | もう 1つ とびらが あるよ。きみが なぞなぞを だして、ぼくが あてるね！ | A+B+C: おなじ |
| 736 | `conversation.rolePlay.turns[4].answers[0].reply.en` | Hooray! Let's write them down! | Hooray! Let's tell them to everyone! | A+B+C: かく かだい → みんなに だす（A・C） |
| 736 | `conversation.rolePlay.turns[4].answers[0].reply.ja` | やったー！ かいて おこう！ | やったー！ みんなに だそう！ | A+B+C: おなじ |
| 736 | `conversation.rolePlay.turns[4].answers[1].reply.en` | Hooray! Let's write them down! | Hooray! Let's tell them to everyone! | A+B+C: かく かだい → みんなに だす（A・C） |
| 736 | `conversation.rolePlay.turns[4].answers[1].reply.ja` | やったー！ かいて おこう！ | やったー！ みんなに だそう！ | A+B+C: おなじ |
| 737 | `conversation.rolePlay.turns[2].partner.en` | Now let's switch! You read the riddle to me. Go! | Now let's switch! You tell me the riddle. Go! | A+B+C: よむ → いう |
| 737 | `conversation.rolePlay.turns[2].partner.ja` | こんどは こうたい！ きみが ぼくに なぞなぞを よんで。どうぞ！ | こんどは こうたい！ きみが ぼくに なぞなぞを だして。どうぞ！ | A+B+C: おなじ |
| 739 | `teacher.segments[0].say` | Hi, riddle writers! Big news! The cave is having a riddle contest. So today, we write our very own riddles. Pencils ready? | Hi, riddle makers! Big news! The cave is having a riddle contest. So today, we write our very own riddles. Pencils ready? | A+B+C: かく かだい → つくる |
| 739 | `teacher.segments[0].subtitleEn` | Hi, riddle writers! Big news! The cave is having a riddle contest. So today, we write our very own riddles. Pencils ready? | Hi, riddle makers! Big news! The cave is having a riddle contest. So today, we write our very own riddles. Pencils ready? | A+B+C: かく かだい → つくる |
| 739 | `teacher.segments[0].say` | Hi, riddle makers! Big news! The cave is having a riddle contest. So today, we write our very own riddles. Pencils ready? | Hi, riddle makers! Big news! The cave is having a riddle contest. So today, we make our very own riddles. Ready? | A+B+C: おなじ |
| 739 | `teacher.segments[0].subtitleEn` | Hi, riddle makers! Big news! The cave is having a riddle contest. So today, we write our very own riddles. Pencils ready? | Hi, riddle makers! Big news! The cave is having a riddle contest. So today, we make our very own riddles. Ready? | A+B+C: おなじ |
| 739 | `teacher.segments[0].subtitleJa` | やあ、なぞなぞ さっかの みんな！ ビッグ ニュース！ どうくつで なぞなぞ たいかいが あるよ。だから きょうは じぶんだけの なぞなぞを かくの。えんぴつ じゅんび できた？ | やあ、なぞなぞ づくりの みんな！ ビッグ ニュース！ どうくつで なぞなぞ たいかいが あるよ。だから きょうは じぶんだけの なぞなぞを かくの。えんぴつ じゅんび できた？ | A+B+C: おなじ |
| 739 | `teacher.segments[0].subtitleJa` | やあ、なぞなぞ づくりの みんな！ ビッグ ニュース！ どうくつで なぞなぞ たいかいが あるよ。だから きょうは じぶんだけの なぞなぞを かくの。えんぴつ じゅんび できた？ | やあ、なぞなぞ づくりの みんな！ ビッグ ニュース！ どうくつで なぞなぞ たいかいが あるよ。だから きょうは じぶんだけの なぞなぞを つくるの。じゅんび できた？ | A+B+C: おなじ |
| 740 | `tpr[1].en` | Stand up and read your riddle. | Stand up and say your riddle. | A+B+C: 文を よむ かだい → いう（スライドも） |
| 740 | `tpr[1].ja` | たって なぞなぞを よんで。 | たって なぞなぞを いって。 | A+B+C: おなじ |
| 740 | `tpr[1].action` | たちあがって かみを よむ まね | たちあがって なぞなぞを いう まね | A+B+C: おなじ |
| 740 | `teacher.segments[11].slide.items[1]` | Stand up and read your riddle. | Stand up and say your riddle. | A+B+C: tpr と おなじ |
| 740 | `teacher.segments[13].slide.items[3]` | Stand up and read your riddle. | Stand up and say your riddle. | A+B+C: tpr と おなじ |
| 740 | `teacher.segments[11].say` | Let's move! Ring the bell. Ding! Now stand up and read your riddle. Loud and clear! | Let's move! Ring the bell. Ding! Now stand up and say your riddle. Loud and clear! | A+B+C: tpr と おなじ |
| 740 | `teacher.segments[11].subtitleEn` | Let's move! Ring the bell. Ding! Now stand up and read your riddle. Loud and clear! | Let's move! Ring the bell. Ding! Now stand up and say your riddle. Loud and clear! | A+B+C: tpr と おなじ |
| 740 | `teacher.segments[11].subtitleJa` | からだを うごかそう！ ベルを ならして。チーン！ こんどは たって なぞなぞを よんで。おおきく はっきり！ | からだを うごかそう！ ベルを ならして。チーン！ こんどは たって なぞなぞを いって。おおきく はっきり！ | A+B+C: おなじ |
| 740 | `teacher.segments[13].say` | Speed challenge! Bow! Ring the bell! Cheer for your friends! Stand up and read! | Speed challenge! Bow! Ring the bell! Cheer for your friends! Stand up and say it! | A+B+C: おなじ |
| 740 | `teacher.segments[13].subtitleEn` | Speed challenge! Bow! Ring the bell! Cheer for your friends! Stand up and read! | Speed challenge! Bow! Ring the bell! Cheer for your friends! Stand up and say it! | A+B+C: おなじ |
| 740 | `teacher.segments[13].subtitleJa` | スピード チャレンジ！ おじぎ！ ベルを ならして！ ともだちを おうえん！ たって よんで！ | スピード チャレンジ！ おじぎ！ ベルを ならして！ ともだちを おうえん！ たって いって！ | A+B+C: おなじ |
| 733 | `conversation.aiTask.goalJa` | ハルに Where were you at ～? と きこう。ハルの こたえを きいたら、もう 1つ What were you doing then? と きいて ノートに まとめよう | ハルに Where were you at ～? と きこう。ハルの こたえを きいたら、もう 1つ What were you doing then? と きいて みよう | A+B: ノートに まとめる（かく かだい）→ きく だけ |
| 746 | `teacher.segments[0].say` | Hi there, detectives! Luma has a storybook for us. It's a mini mystery, with cookies! Yum. Let's read it and find out what happened. | Hi there, detectives! Luma has a storybook for us. It's a mini mystery, with cookies! Yum. Let's listen and find out what happened. | A+B+C: おはなしを よむ かだい → きく（seg6 で エマ先生が はなす） |
| 746 | `teacher.segments[0].subtitleEn` | Hi there, detectives! Luma has a storybook for us. It's a mini mystery, with cookies! Yum. Let's read it and find out what happened. | Hi there, detectives! Luma has a storybook for us. It's a mini mystery, with cookies! Yum. Let's listen and find out what happened. | A+B+C: おはなしを よむ かだい → きく（seg6 で エマ先生が はなす） |
| 746 | `teacher.segments[0].subtitleJa` | やあ、たんていの みんな！ ルーマが えほんを もって きて くれたよ。クッキーが でて くる、みじかい ミステリー！ おいしそう。よんで、なにが あったか しらべよう。 | やあ、たんていの みんな！ ルーマが えほんを もって きて くれたよ。クッキーが でて くる、みじかい ミステリー！ おいしそう。きいて、なにが あったか しらべよう。 | A+B+C: おなじ |
| 746 | `teacher.segments[1].say` | Today's goal. Read a story, then guess with a reason. Who ate the cookies? It must be the dog. There are crumbs on its nose. | Today's goal. Listen to a story, then guess with a reason. Who ate the cookies? It must be the dog. There are crumbs on its nose. | A+B+C: おなじ（ならう 文 Read the story. Then, guess. は ともだちに いう ことば なので のこす） |
| 746 | `teacher.segments[1].subtitleEn` | Today's goal. Read a story, then guess with a reason. Who ate the cookies? It must be the dog. There are crumbs on its nose. | Today's goal. Listen to a story, then guess with a reason. Who ate the cookies? It must be the dog. There are crumbs on its nose. | A+B+C: おなじ（ならう 文 Read the story. Then, guess. は ともだちに いう ことば なので のこす） |
| 746 | `teacher.segments[1].subtitleJa` | きょうの ゴール。おはなしを よんで、りゆうを つけて あてよう。「だれが クッキーを たべたの？」「イヌに ちがいない。はなに くずが ついて いるもの。」 | きょうの ゴール。おはなしを きいて、りゆうを つけて あてよう。「だれが クッキーを たべたの？」「イヌに ちがいない。はなに くずが ついて いるもの。」 | A+B+C: おなじ |
| 746 | `teacher.segments[19].say` | It's B! The cat was asleep, so it can't be the cat. Super reading! | It's B! The cat was asleep, so it can't be the cat. Super listening! | A+B+C: きいた ことを ほめる |
| 746 | `teacher.segments[19].subtitleEn` | It's B! The cat was asleep, so it can't be the cat. Super reading! | It's B! The cat was asleep, so it can't be the cat. Super listening! | A+B+C: きいた ことを ほめる |
| 746 | `teacher.segments[19].subtitleJa` | こたえは B！ ネコは ねむって いたから、ネコの はずが ないね。よく よめたね！ | こたえは B！ ネコは ねむって いたから、ネコの はずが ないね。よく きけたね！ | A+B+C: おなじ |
| 748 | `conversation.rolePlay.closing.en` | A beginning, a clue and an ending. We wrote a great mystery! | A beginning, a clue and an ending. We made a great mystery! | A+B+C: はなして つくった（かいて いない） |
| 748 | `conversation.rolePlay.closing.ja` | はじまり、てがかり、そして おわり。すてきな ミステリーが かけたね！ | はじまり、てがかり、そして おわり。すてきな ミステリーが できたね！ | A+B+C: おなじ |
| 748 | `teacher.segments[17].subtitleJa` | あなたの ばん！ あなたの おはなしでは なにが きえる？ ケーキ？ くつした？「ある よる、ぼくの くつしたが きえました！」の ように いってね。 | あなたの ばん！ あなたの おはなしでは なにが きえる？ ケーキ？ くつした？「ある よる、くつしたが きえました！」の ように いってね。 | A+B: こどもの セリフの みほんに ぼく（おとこのこ）を つけない |
