# ワールド10（L271〜300）ロールプレイ台本 — 3人レビューの きろく（run20）

方法: docs/run9/BRIEF.md の 3人レビュー（A: アメリカの 小学校の 先生／B: 子どもの ESL 専門家／C: 声優・TTS）を それぞれ べつに おこない、
**2人 いじょうが 指摘した ところ** と **客観的な まちがい（なりたたない やりとり・訳の ずれ・事実の まちがい・TTS が へんに よむ・かなの きまり）** だけを なおした。
台本の 元: `scripts/roleplay/world-10.ts` → `npm run roleplay:merge -- 10` で world-10.json に 入れる。
ターン数: 5ターン 27 レッスン、6ターン 3 レッスン（L297 クイズショー・L299 ふりかえり さんぽ・L300 そうふくしゅう）。小2 の はんい 4〜6。
チェック: `npx tsx scripts/roleplay-sim.ts 10` → レビューの まえに 問題 0（`world-10: 30 レッスン・問題 0・ターン数 5:27 6:3`。
さいしょの 実行で L295 turn1 の 反応「That's a good idea! …」が turn2 の 候補と おなじで 2つ 出たので、反応を「Yes! No more plastic bottles!」に なおした）。
レビューの あとの 実行は main が おこなう。

| L | 場所 | before → after | 指摘 | 理由 |
|---|---|---|---|---|
| 271 | turn2 反応2 | "Yes! Brr! So cold!" → "Yes! So cold!" | C(TTS・客観) | 「Brr」を TTS が 1もじずつ よむ おそれ |
| 272 | turn1 反応2 | "I'll put them on Australia!" → "I'll put them on the map!" | A,C | on Australia は ふしぜん |
| 274 | turn3 候補2 | "They need cold ice." → "They need ice." | A,B | cold ice は おなじ ことの くりかえし |
| 275 | turn2 反応2 | "Squid have ten arms." → "Squid have ten legs." | A,B | タコは legs と いったのに arms に かわる（訳は あし） |
| 276 | turn3 反応1 | "Kiwis love kiwis!" → "New Zealand has lots of kiwis!" | A,B,C | ニュージーランド人を Kiwi と よぶ だじゃれは 子どもに つうじない |
| 276 | turn3 反応2 | "It's next to Australia!" → "It's near Australia!"（となり → ちかく） | A(事実・客観) | あいだに うみが ある |
| 277 | turn2 候補2 | "This apple is from Aomori!" → "Is this apple from Aomori?" | A,B | 「Now you ask me!」なのに しつもんに なって いない |
| 277 | turn5 候補1 | "Rice is from Niigata." → "This rice is from Niigata." | A,B | おこめ ぜんぶが にいがたと きこえる |
| 278 | おわり 訳 | じゅんび OK → じゅんび できた | B,C | ローマじ（OK）が まざる。かなだけの きまり |
| 281 | turn2 反応1 | "Mmm, yummy!" → "So yummy!" | C(TTS・客観) | 「Mmm」を TTS が よみにくい |
| 282 | turn2 相手 | "Ms. Emma's niece Lily lives there." → "My friend Lily lives in Australia." | B,C | niece が むずかしい・ながい・there が どこか わからない |
| 286 | turn2 反応1 | "Ooh, I want to see it!" → "Wow, I want to see it!" | C(TTS・客観) | 「Ooh」の よみが エンジンで ちがう |
| 287 | turn2 反応2 | "Mmm! Good for winter!" → "Yes! Good for winter!" | C(TTS・客観) | 「Mmm」を TTS が よみにくい |
| 289 | turn2 候補3 | "Because I love animals." → "Because it's beautiful!" | A,B | turn1 で こうえん・やまを えらんだ 子には あわない |
| 290 | turn2 相手・候補 | "What color is it?" / "It's blue, like the sea." → "What color do you want?" / "Blue, like the sea!"（"Green and yellow!" も） | A,B,C | まだ かいて いない ひょうしの いろを きいて いる。訳「なにいろに する？」とも あう |
| 292 | turn3 候補1 訳 | みじかい シャワーに できるよ → シャワーを みじかく できるよ | B(訳・客観) | にほんごが ふしぜん |
| 293 | turn2 反応2 | "OK! In it goes!" → "OK! Drop it in!" | B,C | ぎゃくの ごじゅんで ききとりにくい |
| 294 | turn3 相手 | "Brr! It's cold in winter. What can we do?" → "It's cold in winter! How can we stay warm and save energy?" | A,C | 「Brr」の TTS・なんの ための アイデアか わからない |
| 296 | turn1 候補2・turn2 候補2・turn4 候補1 | "Polar bears are in danger." → "Whales are in danger."、"…getting small." → "Because their homes are getting dirty."、"Let's save the sea turtles!" → "Let's save the sea animals!" | A,C | ホッキョクグマを えらぶと「うみの ゴミ」「Let's save the sea turtles!」が あわない。getting small は ふしぜん |
| 297 | turn6 相手 | "What do people eat a lot in India?" → "What food do people eat in India?" | A,C | ごじゅんが ふしぜん |
| 298 | turn1 相手 | "The show is soon! … What's your first line?" → "The show is almost here! … What do you say first?" | A,B | is soon は ふしぜん・line（セリフ）は 子どもに わからない |
| 299 | turn5 候補3 | "In Venice, people go by boat." → "In Mongolia, people ride horses." | A,B | 「どの くに」の しつもんに まち（ベネチア）で こたえて いる |
| 300 | turn1 候補1 訳 | じゅんび OK → じゅんび できた | B,C | ローマじが まざる |
| 300 | turn4 候補2 | "You can see whales." → "You can see dolphins."（反応も "Wow! Dolphins jump high!"） | A,B | ふつうの すいぞくかんに クジラは いない |

## チェックに あわせた 書きかた（きめた こと）
- 「Where…?」の あとの こたえには in/at/it's/here を かならず 入れた。「～ is from ～.」の 目標（L277・L280）は「Where」で きかず、
  「Guess the place!」「Tell me about the beef or the fish!」「What did you find?」の あとに いわせた。
- しつもんの 目標（Where do ～ live? / What do ～ eat? / Where is ～ from? / What's in ～?）は「Now you ask me!」「Ask me!」の ターンで 子どもが きく。
  「Now you ask me!」の まえの 文は「I like …」「I live …」で はじめない（こたえの 形の チェックに かかる）。
- 「What can you do?」の あとは「I can ～」しか みとめられないので、目標が「We can ～」の ターンは「What can we do?」「How can we …?」に した。
- 「A or B?」は L278「Niigata or Akita?」・L286「long or short?」・L297「Ghana or Canada?」だけ。こたえに どちらかの ことばを 入れた。
- 小1・2 の ステージ1 では つかえない「I think」「Do you want to」「Here you go」は つかわない。
- L280・L288・L289・L300 は ほんとうの なまえや ばしょを いわせない ため、ばしょの ターンに 〇〇 を おかず、きまった 候補（the park / the library など）に した。
- L300 も「World 11」「Lesson 300」などは 入れず、はっぴょうかいの なかの かいわ だけに した。

## なおさなかった もの（1人 だけの 指摘・スタイル）
- L273 の すいぞくかんの クジラ（A）、L275 の 子どもの クイズに「Guess!」が ない（A）、L278 turn1 の サラダが とつぜん（A）、L289「the movies」（A）、
  L291「What can we use?」・L292「What can I do?」（A）、L294 turn4 の 反応「It uses less energy!」（A）と 候補「Let's wear a hat and drink water!」（B）は
  1人 だけの 指摘なので そのまま。
- L278「mild」（B）、L284「soft tatami mats」（B）、L287「this ramen」（B）、L299「りょうせん」（B）、L272・L288 の 訳の いいまわし（B）、
  「I can 〇〇.」の 訳「〇〇 が できるよ」（B。ワールド7 と そろえて のこした）も 1人 だけ。
- C だけの 指摘: L281・L284・L285 の「Now you tell me!」が なにを いうか わかりにくい、L274 反応の they、L298 turn5 の 候補が ながい（11語・3文）、
  ローマじの けんめい（Ehime など）の よみ、「Now you ask me!」「Me too!」の くりかえし、L297 の 10てんへの とび、「They eat bamboo?」の ような かきかた。

## merge の あとで なおした もの（メイン）
- シミュレーション 1かいめ（レビューの まえ）: L295 turn1 の 反応 "That's a good idea! No plastic bottles!" が turn2 の 候補「That's a good idea!」と おなじ 文で 問題 2 → "Yes! No more plastic bottles!" に した。
- english:lint の spelling error 2: "Tochigi" は 辞書に ない → L277 の いちごの さんちを "Shizuoka"（データに ある・いちごも そだつ）に した。
- 1文 9語の warn: L271 "They live in the sea and on the beach!" → "…and on beaches!"、L274 "Bottles can stay in the sea a long time." → "Bottles stay in the sea for years."、
  L283 "What do people do in Japan to say hello?" → "How do people say hello in Japan?"
- シミュレーション: メインで `npx tsx scripts/roleplay-sim.ts 10` → 問題 0（30 レッスン・5ターン 27・6ターン 3）。
