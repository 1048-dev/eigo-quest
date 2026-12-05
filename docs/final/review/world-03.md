# FINAL 3 内容レビュー: ワールド3（レッスン 61〜90・小1）

- 日付: 2026-12-06
- やりかた: ワールド1 と おなじ（`docs/final/review/BRIEF.md`。前半 L61〜75・後半 L76〜90 を A 先生／B ESL 専門家／C 声優 の 3人ずつ、べつべつの エージェント 6人）。
  ワールド1・2 で ぜんたいに なおした こと（CVC・TPR・子どもの こたえの ぼく）は レビュアーに「もう なおして いる」と つたえた。
- きめかた: 2人 いじょうの 指摘 か 客観的な まちがい（わたしが データで たしかめた もの）。1人だけの 好みは なおさない。
- 指摘 115（欄 88）→ なおした 欄 **47**（＋ ほかの ワールドの おなじ なおし 6）。指摘の ぜんぶは `findings-03.md`。

## おもな なおし
- **L61**: teacherScript に 漢字（港・小学3年生）と「ここからは 小学3年生の えいごの テーマ」（1年生の 子に まちがい）→ けした（3人）。
- **L66**: こたえの I'm OK. を クイズの こたえで so-so と せつめい して いた → I'm OK.（3人）。
- **L71・L72**: 「Which one is 12? Eleven or twelve?」は 声で 12 が twelve に なり こたえを いって しまう → 日本語で「じゅうに は どっち？」（C・客観）。
- **人物の むじゅん**: L82 リコ・L85 ハル の すきな たべもの が かいわと ロールプレイで ちがう、L83 たまねぎが きらいな キコが「おいしいよ！」→ そろえた（A・客観）。
- **「あら！」**（A+B）: おとなの 女の人の ことばを ビリモ・キコ・リコ が いって いた → あっ！／そっか！／えっ！（L5・68・83・122・138）。
- **「あしたは ボスせん」**（A）: つぎの 日 とは かぎらない → つぎは（L30・60・90 の teacherScript・L30 の 字幕。L30 の 声は そのまま）。
- L89 はたの かぞえかた（12こ→12まい・3人）、L75「Not bad」→「Great!」（ロールプレイの きまりで Good job! は つかえない）、L77・L84 の No, I don't. の 訳。

## 声に ついて
- L61〜88 は 声 つくりずみ。`say` は 2人 いじょう か 客観的な まちがい の とき だけ かえた（L66・71・72）。L89・90 は まだ 声が ない ので「Speed TPR!」も なおした。
- `say` の 漢字（L88「エマ先生」など）は 画面に 出ない（コンポーネントを しらべた）ので 声を つくりなおさない よう そのまま。teacherScript は かなに。
- 1人だけの 声の 指摘（bow の 発音、nch, nch、「は」の まえの ピリオド、ィエ・ゥワ の 小さい かな、10ぽん の よみ）は BACKLOG。

## なおさなかった おもな もの
- B: L73 の かぞえかたの とび（12 の あとに 14）・L77「Cross your arms.」（学習項目の 英語。うでで バツ は つうじる）・L79「7しょく」。
- A: L84 の「No, I don't.」の しじ（声 つくりずみ・1人）、L90・L83 の「Ha ha!」。
- B: L82 の クイズ（きいて こたえる 形 として なりたつ）。

## なおした 欄（before → after）

| L | 欄 | before | after | 理由 |
|---:|---|---|---|---|
| 5 | `conversation.rolePlay.turns[1].answers[2].reply.ja` | あら！ ジュースを どうぞ！ | あっ！ ジュースを どうぞ！ | A+B（L68 と おなじ）: あら は おとなの 女の人の ことば。ビリモ（ぼく）に あわない |
| 30 | `teacherScript` | Congratulations! ワールド1 さいごの レッスン！まずは スピード チャレンジ。Look! Stop! Come here! Go! どんどん はやく なるよ。さいごは じこしょうかいに ちょうせん！あしたは ボスせんだよ。 | Congratulations! ワールド1 さいごの レッスン！まずは スピード チャレンジ。Look! Stop! Come here! Go! どんどん はやく なるよ。さいごは じこしょうかいに ちょうせん！つぎは ボスせんだよ。 | A（L90 と おなじ）: あした とは かぎらない |
| 30 | `teacher.segments[17].subtitleJa` | ワールド1 おめでとう！ あいさつ・すきな もの・できる ことを えいごで いえるように なったね。26の おとも ぜんぶ ならったよ。このあと ハルくんと じこしょうかいを してね。あしたは ボスせん。せんせいは あなたが ほこらしいよ！ またね！ | ワールド1 おめでとう！ あいさつ・すきな もの・できる ことを えいごで いえるように なったね。26の おとも ぜんぶ ならったよ。このあと ハルくんと じこしょうかいを してね。つぎは ボスせん。せんせいは あなたが ほこらしいよ！ またね！ | A: おなじ |
| 60 | `teacherScript` | Congratulations! ワールド2 さいごの レッスン！まずは スピード チャレンジ。どんどん はやく なるよ。さいごは ビリモの ショーで、すきな もの・ほしい もの・おでかけを ぜんぶ はなそう！あしたは ボスせんだよ。 | Congratulations! ワールド2 さいごの レッスン！まずは スピード チャレンジ。どんどん はやく なるよ。さいごは ビリモの ショーで、すきな もの・ほしい もの・おでかけを ぜんぶ はなそう！つぎは ボスせんだよ。 | A: おなじ |
| 61 | `teacherScript` | Hello, everyone! ワールド3「せかいの港」へ ようこそ！ここからは 小学3年生の えいごの テーマだよ。きょうは せかいの いろいろな「こんにちは」を ならおう。さいごは「Nice to meet you.」で あいさつ！ | Hello, everyone! ワールド3「せかいの みなと」へ ようこそ！きょうは せかいの いろいろな「こんにちは」を ならおう。さいごは「Nice to meet you.」で あいさつ！ | objective(A+B+C): 漢字（港・小学3年生）。1年生の 子に「3年生の えいご」と いうのは まちがい |
| 66 | `teacher.segments[8].say` | ポイント！ How are you? は「げんき？ ちょうしは どう？」。こたえは I'm のあとに great, good, so-so。まあまあの ひも あるよね。しょうじきに こたえて だいじょうぶ。 | ポイント！ How are you? は「げんき？ ちょうしは どう？」。こたえは I'm のあとに great, good, OK。まあまあの ひも あるよね。しょうじきに こたえて だいじょうぶ。 | A+B: この レッスンの こたえは I'm OK.（字幕・かいわ・ロールプレイ） |
| 66 | `teacher.segments[19].say` | まあまあ、だね！ so-so は まあまあ。Let's have a fun day, Haru! Super! | まあまあ、だね！ I'm OK. は まあまあ。Let's have a fun day, Haru! Super! | objective(A+B+C): クイズで ハルが いったのは I'm OK.。so-so の せつめいは あわない |
| 66 | `teacher.segments[19].subtitleJa` | こたえは「まあまあ」！ so-so は まあまあ。ハル、たのしい いちにちに しようね！ すばらしい！ | こたえは「まあまあ」！ I'm OK. は まあまあ。ハル、たのしい いちにちに しようね！ すばらしい！ | objective(A+B): おなじ |
| 68 | `conversation.rolePlay.turns[0].answers[1].reply.ja` | あら！ もうすぐ おやつに しよう！ | そっか！ もうすぐ おやつに しよう！ | A+B: あら は ビリモ（ぼく）に あわない |
| 68 | `conversation.rolePlay.turns[0].answers[2].reply.ja` | あら！ おおきな あくび！ | あっ！ おおきな あくび！ | A+B: おなじ |
| 68 | `conversation.lines[2].ja` | キコは うれしい？ | キコ、うれしい？ | objective(B): リコは キコに はなしかけて いる（キコは… だと ほかの 人に きく いみ） |
| 68 | `teacher.segments[7].subtitleJa` | リコ「キコは うれしい？」キコ「ううん。おなかが すいてるの。」ビリモ「クッキー どうぞ！これで うれしい？」キコ「うん！ありがとう！」 | リコ「キコ、うれしい？」キコ「ううん。おなかが すいてるの。」ビリモ「クッキー どうぞ！これで うれしい？」キコ「うん！ありがとう！」 | objective(B): おなじ |
| 69 | `conversation.rolePlay.turns[2].answers[0].reply.ja` | ぼくも！ ジャケットを ぬごう！ | ぼくも！ ジャケット、ぬいで いいよ！ | objective(B): 英語は Take off the jacket!（子どもへの ことば）。日本語と いみが ちがう |
| 71 | `teacher.segments[17].say` | Quiz time! Which one is 12? Eleven or twelve? 12は どっち？ | Quiz time! じゅうに は どっち？ Eleven or twelve? | objective(C): 英文の なかの 12 は twelve と よまれ、こたえを 声で いって しまう |
| 72 | `teacher.segments[16].say` | Quiz time! Listen carefully. Which one is 19? Nineteen or seventeen? 19は どっち？ | Quiz time! Listen carefully. じゅうきゅう は どっち？ Nineteen or seventeen? | objective(C): おなじ（19 が nineteen と よまれる） |
| 72 | `conversation.rolePlay.turns[0].partner.en` | Look at my sticker book! Wow, so many! Ask me! | Look at my sticker book! I have so many! Ask me! | A+B: Wow, so many! は 見た 人の ことば。じぶんの シールちょうに いうのは へん |
| 72 | `conversation.rolePlay.turns[0].partner.ja` | ぼくの シールちょうを みて！ わあ、たくさん！ きいてみて！ | ぼくの シールちょうを みて！ たくさん あるよ！ きいてみて！ | A+B: おなじ |
| 72 | `conversation.aiTask.starterEn` | Look at my sticker book! Wow, so many! Ask me! | Look at my sticker book! I have so many! Ask me! | A+B: ロールプレイの さいしょと おなじに |
| 75 | `conversation.rolePlay.turns[1].answers[2].reply.en` | Five! Not bad! | Five! Good job! | A+B: Not bad は 1年生には つめたい ほめかた |
| 75 | `conversation.rolePlay.turns[1].answers[2].reply.ja` | 5ほん！ わるくないね！ | 5ほん！ やったね！ | A+B: おなじ |
| 77 | `school.expressions[2].ja` | ううん。きいろが すき。 | ううん、すきじゃない。きいろが すき。 | B（L18 と おなじ）: No, I don't. の 訳が ない |
| 77 | `conversation.lines[1].ja` | ううん。きいろが すき。 | ううん、すきじゃない。きいろが すき。 | B: おなじ |
| 77 | `conversation.rolePlay.turns[0].answers[1].ja` | ううん。きいろが すき。 | ううん、すきじゃない。きいろが すき。 | B: おなじ |
| 77 | `conversation.rolePlay.turns[0].answers[2].ja` | ううん。あおが すき。 | ううん、すきじゃない。あおが すき。 | B: おなじ |
| 77 | `teacher.segments[5].subtitleJa` | 「キコ、あかは すき？」「ううん。きいろが すき。」「わかった。きいろ どうぞ！」 | 「キコ、あかは すき？」「ううん、すきじゃない。きいろが すき。」「わかった。きいろ どうぞ！」 | B: おなじ |
| 77 | `teacher.segments[14].subtitleJa` | 「ううん。きいろが すき。」 | 「ううん、すきじゃない。きいろが すき。」 | B: おなじ |
| 79 | `teacher.segments[17].subtitleJa` | こたえは How many colors? すばらしい！ こたえは Seven colors! だね。 | せいかいは How many colors? すばらしい！ へんじは Seven colors! だね。 | A+B: 「こたえは」が 2回 ちがう いみで でて くる |
| 82 | `conversation.rolePlay.turns[1].answers[0].reply.en` | I like noodles! Slurp, slurp! | I like sushi! Yummy! | objective(A): リコは かいわで おすしが すき と いって いる |
| 82 | `conversation.rolePlay.turns[1].answers[0].reply.ja` | めんが すき！ ずるずる！ | おすしが すき！ おいしいよ！ | objective(A): おなじ |
| 82 | `conversation.rolePlay.turns[1].answers[1].reply.en` | I like pizza! Cheesy! | I like sushi! I like pizza, too! | objective(A): おなじ |
| 82 | `conversation.rolePlay.turns[1].answers[1].reply.ja` | ピザが すき！ チーズ たっぷり！ | おすしが すき！ ピザも すき！ | objective(A): おなじ |
| 83 | `conversation.rolePlay.turns[1].answers[2].reply.ja` | あら！ じゃあ きみの にんじん たべちゃう！ | えっ！ じゃあ きみの にんじん たべちゃう！ | A+B: あら は 子ども（キコ）に あわない |
| 83 | `conversation.rolePlay.turns[2].partner.en` | Let's try a little onion! It's good! | Let's try a little onion together! | objective(A): あいての キコは たまねぎが すきじゃない（かいわ）。It's good! と いうのは むじゅん |
| 83 | `conversation.rolePlay.turns[2].partner.ja` | たまねぎを ちょっと たべてみよう！ おいしいよ！ | いっしょに たまねぎを ちょっと たべてみよう！ | objective(A): おなじ |
| 84 | `conversation.rolePlay.turns[0].answers[1].ja` | ううん。サッカーを するよ。 | ううん、しない。サッカーを するよ。 | B: No, I don't. の 訳が ない（かいわは「ううん、しない。」） |
| 84 | `conversation.rolePlay.turns[0].answers[2].ja` | ううん。〇〇を するよ。 | ううん、しない。〇〇を するよ。 | B: おなじ |
| 85 | `conversation.rolePlay.turns[3].answers[1].reply.en` | I like noodles! Slurp! | I like pizza! Yummy! | objective(A): ハルは かいわで ピザが すき と いって いる |
| 85 | `conversation.rolePlay.turns[3].answers[1].reply.ja` | めんが すき！ ずるずる！ | ピザが すき！ おいしいよね！ | objective(A): おなじ |
| 86 | `conversation.rolePlay.turns[2].answers[0].reply.en` | Ha ha! Spiders are scary! | Ha ha! Same here! | A+B: 先生が「クモ、こわくないよ」と いった すぐ あとに「こわい」と きめつけない |
| 86 | `conversation.rolePlay.turns[2].answers[0].reply.ja` | あはは！ クモって こわいよね！ | あはは！ おなじだね！ | A+B: おなじ |
| 88 | `teacherScript` | Hello! きょうは すきなもの クイズ。エマ先生の すきな ものを「Do you like ～?」で あてよう。あたったら「Bingo!」 | Hello! きょうは すきなもの クイズ。エマせんせいの すきな ものを「Do you like ～?」で あてよう。あたったら「Bingo!」 | objective(A+B+C): 漢字（声の say は 画面に 出ない ので 声は そのまま） |
| 89 | `conversation.rolePlay.turns[1].answers[0].ja` | 12こ！ | 12まい！ | A+B+C: はたは この レッスンで「まい」 |
| 89 | `conversation.rolePlay.turns[1].answers[1].ja` | 10こ。 | 10まい。 | A+B+C: おなじ |
| 89 | `conversation.rolePlay.turns[1].answers[1].reply.ja` | 10こ！ かぞえるの じょうず！ | 10まい！ かぞえるの じょうず！ | A+B+C: おなじ |
| 90 | `teacherScript` | Congratulations! ワールド3 さいごの レッスン！まずは スピード TPR。どんどん はやく なるよ。そのあと すきなもの はっぴょうかいで、ワールド3の ことばを ぜんぶ つかおう！あしたは ボスせんだよ。 | Congratulations! ワールド3 さいごの レッスン！まずは スピード チャレンジ。どんどん はやく なるよ。そのあと すきなもの はっぴょうかいで、ワールド3の ことばを ぜんぶ つかおう！あしたは ボスせんだよ。 | TPR（ワールド1・2 と おなじ） |
| 90 | `teacherScript` | Congratulations! ワールド3 さいごの レッスン！まずは スピード チャレンジ。どんどん はやく なるよ。そのあと すきなもの はっぴょうかいで、ワールド3の ことばを ぜんぶ つかおう！あしたは ボスせんだよ。 | Congratulations! ワールド3 さいごの レッスン！まずは スピード チャレンジ。どんどん はやく なるよ。そのあと すきなもの はっぴょうかいで、ワールド3の ことばを ぜんぶ つかおう！つぎは ボスせんだよ。 | A: あした とは かぎらない |
| 90 | `recap.highlightsJa[0]` | スピード TPR で ワールド3の めいれいを ふくしゅう | スピード チャレンジで ワールド3の めいれいを ふくしゅう | TPR |
| 90 | `teacher.segments[11].say` | Speed TPR! ワールド1の めいれいから いくよ。Look! Stop! Come here! Go! | Speed challenge! ワールド1の めいれいから いくよ。Look! Stop! Come here! Go! | TPR（L89〜 は まだ 声を つくって いない ので 声も なおす） |
| 90 | `teacher.segments[11].subtitleJa` | スピード TPR！ ワールド1の めいれい。みて！ とまって！ きて！ いって！ | スピード チャレンジ！ ワールド1の めいれい。みて！ とまって！ きて！ いって！ | TPR |
| 90 | `teacher.segments[11].subtitleEn` | Speed TPR! Look! Stop! Come here! Go! | Speed challenge! Look! Stop! Come here! Go! | TPR |
| 122 | `conversation.rolePlay.turns[0].answers[2].reply.ja` | あら！ うたって めを さまそう！ | あっ！ うたって めを さまそう！ | A+B（L68・L83 と おなじ）: あら は 子ども（リコ）に あわない |
| 138 | `conversation.rolePlay.turns[1].answers[1].reply.ja` | あら！ かおを あらって！ | あっ！ かおを あらって！ | おなじ |
| 75 | `conversation.rolePlay.turns[1].answers[2].reply.en` | Five! Good job! | Five! Great! | A+B: Not bad の かわり（Good job! は シミュレーションの きまりで つかわない） |
