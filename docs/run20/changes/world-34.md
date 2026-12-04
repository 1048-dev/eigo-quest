# ワールド34（L991〜1020・つばさの くうこう）ロールプレイ台本 — 3人レビューの きろく（run20）

方法: docs/run9/BRIEF.md の 3人レビュー（A: アメリカの 小学校の 先生／B: 子どもの ESL 専門家／C: 声優・TTS）を べつべつの エージェントで おこない、
**2人 いじょうが 指摘した ところ** と **客観的な まちがい** だけを なおした（ワールド17〜22 と おなじ きじゅん）。
台本の 元: `scripts/roleplay/world-34.ts` → `npm run roleplay:merge -- 34`。
ターン数: 5ターン 23・6ターン 7（L995・L1000・L1005・L1010・L1015・L1019・L1020）。小5（L991〜1000）・小6（L1001〜1020）。
チェック: `npx tsx scripts/roleplay-sim.ts 34` → なおしの とちゅうで 2けん（L999・L1008 の こたえの 形）が でたので いいかたを かえた。さいごは 問題 0。

| L | 場所 | before → after | 指摘 | 理由 |
|---|---|---|---|---|
| 992 | turn1 相手 日本語 | 「どう なさいましたか？」→「ごようけんを どうぞ。」 | B,C | チェックイン カウンターで「なにか こまった ことが あった？」の いみに なる |
| 993 | turn1 相手 日本語 | 「まどがわと つうろがわ、どっちが いい？」→「まどがわと つうろがわ、どちらが よろしいですか？」 | B,C | おなじ セリフの なかで けいごから くだけた いいかたに かわる |
| 993 | おわり | "Here are your boarding passes. Have a nice flight!" → "You were a great clerk! Let's go to the gate!"（「すてきな かかりの ひと だったよ！ ゲートへ いこう！」） | A,C(客観) | さいごの こうたいで ハルは りょこうしゃ。かかりの ひとの セリフに なって いて、turn3 の くりかえし にも なる |
| 996 | turn1 候補2 | "Yes, please. Could I have some apple juice, please?" → "Yes. Could I have some apple juice, please?"（「はい。りんごジュースを いただけますか？」） | A,B,C | please が 2かい |
| 996 | turn2 候補2 日本語 | 「あまり。もうふを …」→「あんまり あたたかく ないです。もうふを …」 | A,B(客観) | 「さむく ないですか？」への「あまり。」は「あまり さむく ない」と よめて、もうふを たのむ ことと あわない |
| 996 | turn3 候補2 日本語 | 「あまり。みみが へんな かんじ。」→「あんまり だいじょうぶ じゃ ない。みみが へんな かんじ。」 | A,B | 「あまり。」だけ では ふしぜんで みじかすぎる |
| 996 | turn4 候補1・2 日本語 | 「あくびを するか、かんで みて ください。」→「あくびを したり、なにかを かんだり して みて ください。」 | A,B,C | 「かんで」に なにを が なくて わからない |
| 997 | turn3 候補・反応、turn5 反応2 日本語 | 「5かかん」→「いつかかん」（4かしょ） | C(客観) | 5日間 の よみかたが ちがう（「ごかかん」と よまれる） |
| 999 | turn1 相手 日本語 | 「どう なさいましたか？」→「ごようけんを どうぞ。」 | B,C | りょうがえじょで「なにか こまった ことが あった？」の いみに なる |
| 999 | turn5 候補2 | "Maybe! Let's count it together." → "I'm sure it is! Let's count it together."（「きっと ありますよ！ …」） | B,C | 子どもは かかりの ひと。「たぶん！」は かかりの こたえと して へん（目標「Let's count it together.」は のこす。sim の こたえの 形にも あわせた） |
| 1001 | turn2 候補・反応、turn5 反応1 日本語 | 「4はく」→「よんぱく」（5かしょ） | C(客観) | 4泊 の よみかたが ちがう |
| 1003 | turn2 反応2 | "Of course. Go straight …" → "Of course. It's a five-minute walk. Go straight …"（「あるいて 5ふん です。」を たした） | C(客観) | turn3 候補2 で 子どもが「あるいて 5ふん」と いうが、この みちでは まだ きいて いない |
| 1007 | turn2 候補2・反応2 | "It's making a strange noise. And it's so hot in here!" → "… It's very loud!"、反応 "Oh dear! Please open the window for now." → "A loud noise? Oh dear!"（「とても うるさいんです！」「おおきな おと？ たいへん！」） | A,B,C(客観) | turn3 の "Is the room very hot?" と かさなる（もう あついと いって まどを あけた あと）。目標「It's making a strange noise.」は のこす |
| 1008 | turn1 候補2 | "Oh no! That's OK, but it's going to be a hot night." → "That's OK. But it's going to be a hot night."（「だいじょうぶ です。でも、あつい よるに なりそう。」） | B,C | 「ええっ！」と「だいじょうぶ」が つづいて むじゅんして きこえる（sim の こたえの 形に あわせて That's OK を のこした） |
| 1008 | turn3 反応2 | "Yes! It's on the eighth floor. …" → "Yes, it is! …"（「8かい です。」→「そうです！」） | A(客観) | L1013 で みんなは エレベーターで「5かい」へ いく。8かい だと ものがたりが あわない |
| 1010 | turn1 候補2・反応2 | "Hi, this is Room 512. …" → "Hi, I'm calling from our new room. …"、反応 "Room 512? …" → "Your new room? …"（「あたらしい へやから です」「あたらしい おへや ですね？」） | A(客観) | L1008 で とけいだいが みえる へやに かわった。もう 512ごうしつ では ない（目標「I'm afraid the shower is broken.」は のこす） |
| 1016 | turn2 候補2・反応2 | "We're in Room 512." → "We're in the Clock Tower room."、反応 "Room 512. Got it!" → "The Clock Tower room. Got it!"（「とけいだいが みえる へや です」） | A(客観) | おなじ（へやは L1008 で かわった） |
| 1016 | turn5 反応2 | "Exactly! Room 512 is all I need." → "Exactly! Your room number is all I need."（「へやの ばんごう だけで じゅうぶん だよ。」） | A(客観) | おなじ |
| 1017 | turn5 反応1 | "Two hours? OK, I'm ready!" → "Two hours? That's a long walk! Thank you!"（「2じかん？ ながい さんぽ だね！ ありがとう！」） | B,C | turn4 候補1 では りょこうしゃは いちばの たべもの ツアーを えらんだ。おしろ ウォークに いく ように きこえる |
| 1018 | turn2 相手・候補1・2 日本語 | 「2にちめ」→「ふつかめ」（3かしょ） | C(客観) | 2日目 の よみかたが ちがう（「ににちめ」と よまれる） |

なおさなかった もの（1人 だけ・好みの ちがい）: L991 の「すみずみまで とびたつ」、L995 などの「1つめ」（よみの しんぱい だけ）、L996 turn2 候補1 の「ううん、ちょっと さむいです」、
L997 の「That's a good trip.」、L998 の「Flight 1120」・「Room 512」の えいごの よみかた、L999 の「かんぺきな かぞえかた！」・turn4 の「Here you are. Here are your dollars.」、
L1000 turn5 の「at the airport」と「くもの うえ」、L1002 turn3 の「pillow」だけ（タオルを たのんでも まくらは とどく）、L1003・L1017 の「あまり。」、
L1005・L1015 の「Stamp!」、L1006 の「ちいさくて あかい の。」、L1009 の「Good news!」の まえの でんわ、L1010・L1020 の かぎかっこの よみかた、
L1011 の「かんこうきゃく」と「りょこうしゃ」、L1017 の ながめ・まちじゅうの くりかえし、L1019 の「Can I help you?」の あとの「Would you mind helping us?」。
