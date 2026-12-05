# FINAL 3 内容レビュー: ワールド10（レッスン 271〜300・小2）

- 日付: 2026-12-06
- やりかた: ワールド1〜9 と おなじ（3人 × 前半・後半）。
- 指摘 160（欄 120・2人 いじょう 31・客観 50）→ レビューの なおし **33**＋eco bag の 一括なおし（47 か所）＋漢字の 一括なおし。指摘の ぜんぶは `findings-10.md`。

## おもな なおし
- **eco bag**（和製英語。A・客観＋B）: ことば「eco bag」→ **reusable bag**、「We can use eco bags.」→ **We can use our own bags.**（L293 で ならった 文）、「I have an eco bag.」→ I have a reusable bag.（L274・L293・L296・L299・L300。台本 `scripts/roleplay/world-10.ts` も）。
  「エコバッグを つかえる（ます）」→「じぶんの ふくろを つかえる（ます）」。「I have a reusable bag. ＝ エコバッグを もってる」は そのまま。
  ※ ことばの 英語を かえると 項目の id が かわる（まえの きろくは `getItem` で みつからず、つかう 所は ぜんぶ ない ものとして とばす。L293 まで すすんだ 本番の 子は まだ いない）。
- **L300 の「Grade 6 mid-year show」「6ねんせいちゅうばん」「小6中盤」**（3人・客観）→ our big show／おおきな はっぴょうかい／ワールド10 はっぴょうかい。
- **L282**: リリーは エマせんせいの めいっこ なのに ロールプレイで「ともだちの リリー」（A+B・客観）→ エマせんせいの めいっこの リリー。
- **L278・L280 の よむ かだい**（2〜3人）: 「I can read it.／Great reading!」→ It's on the menu.／Great job! You found it!、「Read it!」→ Let's look!
- L275「あしが 8ほん」→ 8ぽん（3人）、L279「わの ように」→ くさりの ように（たべものの つながりは わでは ない）、L297「ブー！」（はずれの おと）→ ピコーン！、L273「That's pandas.」→ Pandas eat bamboo.、L296「スピーチを ぜんぶ」（こたえは 2ステップ）→ スピーチを いって みて。
- 漢字: いのちの海・1日 → かな。

## なおさなかった おもな もの
- C の 声の 1人だけの 指摘（c・g・y・le の 1文字や「ul」、Itadakimasu の ローマ字）→ 声を つくる まえに コードで まとめて（BACKLOG）。
- L274 seg9 の cent（B。phonics.words に あるが 声で いって いない）と C の「s」の よみ（2人 だが べつべつの 指摘）→ BACKLOG。
- 1人だけの 好み（ずかん／えほん、すなはま、ためしてみて、ひろばが ひろい など）。

## なおした 欄（レビュー 33）

| L | 欄 | before | after | 理由 |
|---:|---|---|---|---|
| 273 | `conversation.rolePlay.turns[3].answers[1].reply.en` | Good try! That's pandas. Koalas eat leaves! | Good try! Pandas eat bamboo. Koalas eat leaves! | objective(A): That's pandas は ふしぜんな 英語 |
| 273 | `conversation.rolePlay.turns[3].answers[1].reply.ja` | おしい！ それは パンダ。コアラは はっぱを たべるよ！ | おしい！ パンダは ささを たべるよ。コアラは はっぱを たべるよ！ | objective(A): おなじ |
| 275 | `conversation.rolePlay.turns[1].partner.ja` | つぎ！ あしが 8ほん。うみに すんでいるよ。あててね！ | つぎ！ あしが 8ぽん。うみに すんでいるよ。あててね！ | objective(A)+B+C: 8本 は はっぽん（おなじ レッスンは 8ぽん） |
| 278 | `conversation.rolePlay.turns[1].answers[1].en` | It's from Niigata! I can read it. | It's from Niigata! It's on the menu. | A+B: 2年生が かんじの こんだてを よむ ことに しない |
| 278 | `conversation.rolePlay.turns[1].answers[1].ja` | にいがたから だよ！ よめるよ。 | にいがたから だよ！ こんだてひょうに かいてあるよ。 | A+B: おなじ |
| 278 | `conversation.rolePlay.turns[1].answers[1].reply.en` | Great reading! | Great job! You found it! | A+B: おなじ |
| 278 | `conversation.rolePlay.turns[1].answers[1].reply.ja` | じょうずに よめたね！ | よく みつけたね！ | A+B: おなじ |
| 279 | `teacher.segments[2].subtitleJa` | food chain。だれが なにを たべるか、わの ように つながって いるよ。くさりみたいに てを つないで！ food chain は「たべものの つながり」。food chain！ | food chain。だれが なにを たべるか、くさりの ように つながって いるよ。くさりみたいに てを つないで！ food chain は「たべものの つながり」。food chain！ | objective(B)+A: たべものの つながりは わ（まる）では ない |
| 280 | `teacher.segments[5].say` | Menu. The list of today's food. Read it! menu は こんだて。Menu! | Menu. The list of today's food. Let's look! menu は こんだて。Menu! | A+B+C: 2年生に よむ ことを もとめない |
| 280 | `teacher.segments[5].subtitleEn` | Menu. The list of today's food. Read it! Menu! | Menu. The list of today's food. Let's look! Menu! | A+B: おなじ |
| 280 | `teacher.segments[5].subtitleJa` | menu。きょうの たべものの リスト。よんでみて！ menu は「こんだて」。menu！ | menu。きょうの たべものの リスト。みてみよう！ menu は「こんだて」。menu！ | A+B: おなじ |
| 282 | `conversation.rolePlay.turns[1].partner.en` | My friend Lily lives in Australia. She goes to the beach at Christmas! What do you do at Christmas? | Ms. Emma's niece Lily lives in Australia. She goes to the beach at Christmas! What do you do at Christmas? | objective(A+B): リリーは エマせんせいの めいっこ（あいての ともだち では ない） |
| 282 | `conversation.rolePlay.turns[1].partner.ja` | ともだちの リリーは オーストラリアに すんでいるよ。クリスマスには うみに いくんだって！ きみは クリスマスに なにを する？ | エマせんせいの めいっこの リリーは オーストラリアに すんでいるよ。クリスマスには うみに いくんだって！ きみは クリスマスに なにを する？ | objective(A+B): おなじ |
| 296 | `school.expressions[2].ja` | エコバッグを つかえます。 | じぶんの ふくろを つかえます。 | objective(A)+B: eco bag は 和製英語 → We can use our own bags.（L293 で ならった）に あわせる |
| 296 | `teacher.segments[15].subtitleJa` | 「エコバッグを つかえます。」 | 「じぶんの ふくろを つかえます。」 | objective(A)+B: おなじ |
| 296 | `conversation.rolePlay.turns[4].partner.en` | Now say the whole speech! Ready? | Now say your speech! Ready? | objective(B): こたえは 3つの ステップの うち 2つ だけ（ぜんぶ では ない） |
| 296 | `conversation.rolePlay.turns[4].partner.ja` | こんどは スピーチを ぜんぶ いって！ いい？ | こんどは スピーチを いって みて！ いい？ | objective(B): おなじ |
| 297 | `teacher.segments[6].subtitleJa` | ビリモ「ちきゅう クイズショーへ ようこそ！ だい1もん。ウミガメは どこに すんでいる？」 ブー！ ハルくんが ボタンを おす。「ウミガメは あたたかい うみに すんでいる！」 せいかい！ | ビリモ「ちきゅう クイズショーへ ようこそ！ だい1もん。ウミガメは どこに すんでいる？」 ピコーン！ ハルくんが ボタンを おす。「ウミガメは あたたかい うみに すんでいる！」 せいかい！ | A+B: ブー は「はずれ」の おと（ボタンを おす おとは ピコーン） |
| 297 | `teacher.segments[11].subtitleJa` | クイズの うごき！ よく かんがえて。うーん… つぎは ボタンを おして。ブー！ はやく おして！ | クイズの うごき！ よく かんがえて。うーん… つぎは ボタンを おして。ピコーン！ はやく おして！ | A+B: おなじ |
| 299 | `conversation.lines[2].ja` | みずを たいせつに できるね。エコバッグも つかえる。 | みずを たいせつに できるね。じぶんの ふくろも つかえる。 | objective(A): eco bag → our own bags に あわせる |
| 299 | `teacher.segments[7].subtitleJa` | リコちゃん「みずを たいせつに できるね。エコバッグも つかえる。」 そして ビリモが くるくる まわる。「この しまは ぼくの おきにいりの ばしょ！」 ビリモ、うれしそう！ | リコちゃん「みずを たいせつに できるね。じぶんの ふくろも つかえる。」 そして ビリモが くるくる まわる。「この しまは ぼくの おきにいりの ばしょ！」 ビリモ、うれしそう！ | objective(A): おなじ |
| 300 | `teacherScript` | Congratulations! ワールド10 さいごの レッスン！まずは スピード TPR。そのあと 小6中盤 はっぴょうかい。いきもの・たべもの・せかい・おすすめ・できる こと、ぜんぶ つかおう！つぎは ボスせんだよ。 | Congratulations! ワールド10 さいごの レッスン！まずは スピード TPR。そのあと ワールド10 はっぴょうかい。いきもの・たべもの・せかい・おすすめ・できる こと、ぜんぶ つかおう！つぎは ボスせんだよ。 | objective(A+B+C): 2年生の 子に「小6」・漢字 |
| 300 | `school.topic` | まとめ：6ねんせいちゅうばん はっぴょうかい（ワールド10 ぜんぶ） | まとめ：はっぴょうかい（ワールド10 ぜんぶ） | objective(B): おなじ |
| 300 | `conversation.scene` | The Grade 6 mid-year show on the Ocean of Life stage | The World 10 show on the Ocean of Life stage | objective(A+B): おなじ |
| 300 | `conversation.sceneJa` | いのちのうみの ステージで 6ねんせいちゅうばん はっぴょうかい | いのちのうみの ステージで ワールド10 はっぴょうかい | objective(A+B): おなじ |
| 300 | `conversation.lines[0].en` | Welcome to the Grade 6 mid-year show! | Welcome to our big show! | objective(A+B+C): おなじ |
| 300 | `conversation.lines[0].ja` | 6ねんせいちゅうばん はっぴょうかいへ ようこそ！ | おおきな はっぴょうかいへ ようこそ！ | objective(A+B+C): おなじ |
| 300 | `teacher.segments[0].say` | Welcome, everyone, to the Grade 6 mid-year show! It's the very last lesson of World 10! ワールド10 さいごの はっぴょうかい！ | Welcome, everyone, to our big show! It's the very last lesson of World 10! ワールド10 さいごの はっぴょうかい！ | objective(A+B+C): おなじ |
| 300 | `teacher.segments[0].subtitleEn` | Welcome, everyone, to the Grade 6 mid-year show! It's the very last lesson of World 10! | Welcome, everyone, to our big show! It's the very last lesson of World 10! | objective(A+B): おなじ |
| 300 | `teacher.segments[0].subtitleJa` | みなさん、6ねんせいちゅうばん はっぴょうかいへ ようこそ！ ワールド10の ほんとうに さいごの レッスン！ ワールド10 さいごの はっぴょうかい！ | みなさん、おおきな はっぴょうかいへ ようこそ！ ワールド10の ほんとうに さいごの レッスン！ ワールド10 さいごの はっぴょうかい！ | objective(A+B): おなじ |
| 300 | `teacher.segments[6].say` | I say, Welcome to the Grade 6 mid-year show! Kiko is first. Sea turtles live in the sea. They are in danger. But we can help! だいじょうぶ。 | I say, Welcome to our big show! Kiko is first. Sea turtles live in the sea. They are in danger. But we can help! だいじょうぶ。 | objective(A+B+C): おなじ |
| 300 | `teacher.segments[6].subtitleEn` | I say, Welcome to the Grade 6 mid-year show! Kiko is first. Sea turtles live in the sea. They are in danger. But we can help! | I say, Welcome to our big show! Kiko is first. Sea turtles live in the sea. They are in danger. But we can help! | objective(A+B): おなじ |
| 300 | `teacher.segments[6].subtitleJa` | わたし「6ねんせいちゅうばん はっぴょうかいへ ようこそ！」 トップバッターは キコちゃん。「ウミガメは うみに すんでいます。あぶない めに あっています。」 でも わたしたちに できる ことが ある！ だいじょうぶ。 | わたし「おおきな はっぴょうかいへ ようこそ！」 トップバッターは キコちゃん。「ウミガメは うみに すんでいます。あぶない めに あっています。」 でも わたしたちに できる ことが ある！ だいじょうぶ。 | objective(A+B): おなじ |

## 漢字・ひづけの 一括なおし（`scripts/content-kana-sweep.ts`・3）

| L | 欄 | before | after | 理由 |
|---:|---|---|---|---|
| 271 | `teacherScript` | ワールド10 いのちの海へ ようこそ！「Where do sea turtles live?」で すんでいる ところを きこう。c は e・i・y の まえで「ス」！ | ワールド10 いのちのうみへ ようこそ！「Where do sea turtles live?」で すんでいる ところを きこう。c は e・i・y の まえで「ス」！ | 漢字（1・2年生は かなだけ）: いのちの海 |
| 285 | `teacherScript` | せかいの こどもの 1日を はっぴょうしよう！「In Finland, children start school at seven.」 おわりの y の「イー」と「アイ」も ふりかえるよ。 | せかいの こどもの 1にちを はっぴょうしよう！「In Finland, children start school at seven.」 おわりの y の「イー」と「アイ」も ふりかえるよ。 | 漢字（1・2年生は かなだけ）: 1日 |
| 299 | `teacherScript` | いのちの海 ふりかえり さんぽ！いきもの・せかいの くらし・おすすめ・できる ことを つなげよう。「In Japan, people eat fish. Let's keep the sea clean.」 | いのちのうみ ふりかえり さんぽ！いきもの・せかいの くらし・おすすめ・できる ことを つなげよう。「In Japan, people eat fish. Let's keep the sea clean.」 | 漢字（1・2年生は かなだけ）: いのちの海 |

## eco bag の 一括なおし（47 か所）

- `We can use eco bags` → `We can use our own bags`（データ 21・台本 5）、`I have an eco bag` → `I have a reusable bag`（5・1）、`Eco bags are great` → `Reusable bags are great`（1・1）、
  ことば `eco bag` → `reusable bag`（ことば・スライド・声・字幕 5）、`エコバッグを つかえる` → `じぶんの ふくろを つかえる`（8・5）。
