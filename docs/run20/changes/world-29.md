# ワールド29（L841〜870・かんがえる とうだい）ロールプレイ台本 — 3人レビューの きろく（run20）

方法: docs/run9/BRIEF.md の 3人レビュー（A: アメリカの 小学校の 先生／B: 子どもの ESL 専門家／C: 声優・TTS）を べつべつの エージェントで おこない、
**2人 いじょうが 指摘した ところ** と **客観的な まちがい** だけを なおした（ワールド17〜22 と おなじ きじゅん）。
台本の 元: `scripts/roleplay/world-29.ts` → `npm run roleplay:merge -- 29`。
ターン数: 5ターン 23・6ターン 7（L845・L850・L855・L860・L865・L869・L870）。小5・ステージ4。
チェック: `npx tsx scripts/roleplay-sim.ts 29` → レビューの まえ 問題 0。なおしの あと 3 → 0（L843・L870、下の とおり）。
L845 turn5 候補1 の 目標の 文（25語）は ながいが、シミュレーションの あたらしい「目標 まるごとの 候補は 語数を みない」きまりで ゆるされる。

| L | 場所 | before → after | 指摘 | 理由 |
|---|---|---|---|---|
| 842 | turn4 相手 | "I love cats, too, not just dogs!" → "I think cats are great pets, too, not just dogs!"（「ねこも だいすきなの」→「ねこも すてきな ペットだと おもうの」） | A,B | きもちを いった あとに「Why do you think so?」と きくのは あわない |
| 842 | turn5 相手 | "another reason about your pet" → "another reason about your animal"（「きみが えらんだ どうぶつ」） | A,C | 子どもが その ペットを かって いるとは かぎらない |
| 843 | turn4 相手 | "For example? Give me one more example about cats!" → "Tell me one more good thing about cats, with an example!" | A,B,C／A(客観) | 候補の れいが turn3 の いけん（clean・funny）を ささえて いない。候補3 は れいが ないのに「もう 1つ」。（候補3 に "For example, 〇〇." を たすと 〇〇 が 2つに なり シミュレーションに かかった） |
| 844 | turn5 反応2 | "I love our walks on the beach, too!" → "I love walking Anchor on the beach, too!" | A,C | 「our」が だれの さんぽか わからない |
| 845 | turn6 相手・反応1・2 | "An opinion, a reason, and an example!" → "Great reading!"、"I think watching the stars is fun! …" → "Sailing, of course! And I think watching the stars is fun, too!"、"Hmm, I think cooking fish soup is fun! …" → "Sailing, of course! I think cooking fish soup is fun, too. …" | A,C(客観)／A,B | turn5 候補2 には れいが ない。turn4 で ペルは「ふねに のるのが たのしい」と いった ばかり |
| 846 | turn3 候補2 日本語 | 「ほんと おやつは」→「ほんも おやつも」 | B(客観) | ひらがな だと「ほんと（really）」に よめる |
| 849 | turn4 相手 | "Why? Bugs are so small!" → "Lots of people don't like summer bugs. Why, do you think?" | A,B,C(客観) | turn3 候補2（おまつり）の あとでは むしの はなしが でて いない |
| 850 | turn2 候補2 日本語・turn3 反応2 | 「けんか しないで」→「けんかは やめよう」、"Winter! I love skating, too." → "Winter! I love skating in winter." | B(客観)／A,B,C | Let's は「〜しよう」。子どもは スケートの はなしを して いないのに too |
| 853 | turn2 候補3 日本語・turn3 候補1・2 | 「〇〇 と いいと おもう」→「〇〇 すると いいと おもう」、"it looks / see it" → "they look / see them"（反応も "love them"・"They're easy to see"）、「みんなが みえる」→「みんなに みえる」 | A,B,C／A,B／(客観) | 日本語の 文法。ちょうちん・かいがらは ふくすう。「みんなが みえる」は「みんなを みられる」の いみに なる |
| 855 | turn5 反応1・turn6 反応1 | "Really? …" → "Great! Experiments are so exciting!"、"OK! Most people chose the aquarium!" → "… Look, the third lens is shining!" | A,B,C／B,C | さんせい された のに おどろいて いる。候補1 だと 3つめの レンズが ひからない（L860 は 4つめ） |
| 857 | turn3 相手・turn4 候補2 日本語 | "So you mean we should eat breakfast before we start?" → "And we need breakfast before we start, right?"、「はやく はじめたいけど」→「はやく はじめた ほうが いいけど」 | A,B,C(客観)／A,B(客観) | turn2 候補2・3 は あさごはんの はなしを して いない。should は「〜たい」では ない |
| 858 | turn3 反応1 日本語 | 「いわの てっぺんまで はたを はこんで とべるの」→「はたを もって、いわの てっぺんまで とんで いけるの」 | B,C | ことばの じゅんばんが ふしぜん |
| 862 | turn3 候補1・turn4 相手・反応 | "I like blue." → "I like blue, too."（「あおも すき」）、"Brown is the best color, …" → "Birimo says, Brown is the best color, …"（反応も "Birimo says, …"） | A,C／A,C(客観) | turn1 で みどり・きいろを えらんだ のに「あおが すき」。ピップは 1つ まえで あかと いった（レッスンでは ちゃいろは ビリモの セリフ） |
| 865 | turn2 候補2・turn6 反応2 | "We counted them together." → "We checked it."（「ちゃんと たしかめたよ」）、反応2 に "Look, the fifth lens is shining!" を たした | A,C(客観)／B,C | かぞえたと いった すぐ あとに「どう たしかめた？」。候補2 だと 5つめの レンズが ひからない |
| 866 | turn5 相手 | "Then how about a little homework …?" → "How about a little homework …?" | A,C | turn4 候補2「I agree.」の あとには ゆずりあう ことが ない |
| 869 | turn3 相手 | "Is the library on the first floor?" → "The library is on the first floor, right?" | A,C | じぶんの とうだいの ことを きいて いる・turn2 候補1 の くりかえし |
| 870 | turn1 候補2・turn2 候補3・turn5 相手・候補1 | "I learned to listen to each other." → "We learned …"、"I think 〇〇 was the most fun." → "… because it was exciting."、"Do you know its name?" → "Look, there are letters in the beam! What's its name?"、"Yes! It's …" → "It's the City of Tomorrow!" | A,B／B(客観)／A,B | each other は ふくすうの しゅご。りゆうが ない のに「もう 1つ」。「あの まちは なに？」と きいた 子どもが なまえを しって いる（"Can you read its name?" では 候補2「I think …」が こたえの 形で ない と シミュレーションに かかった） |

なおさなかった もの（1人 だけ・好みの ちがい）: L849 turn1→turn2 の「なつが いちばん」の あとの「すこし さんせい／はるが いい」（A(客観) だが 子どもが えらぶ 候補で、turn1 は 目標 なので のこす）、
L858 turn4 の「いわまで はたを はこぶ」（A(客観) だが カモメの しごとを てつだう ことに なり、目標 なので のこす）、L842「いい えらびかた」、L862 日本語の「ただの」、
L851 の 目標「How about you, Birimo?」（シミュレーションは つかったと かぞえる）、L841 turn1・turn5、L843 turn1・turn5、L844 turn2、L847 turn4、L848、L851 turn2、L855 turn5 相手、
L856 の「クール」・「Ha ha!」、L860、L861、L863、L864、L865 turn4・turn5、L867、L870 turn4 反応2。
