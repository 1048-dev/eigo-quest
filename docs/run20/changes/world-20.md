# ワールド20（L571〜600）ロールプレイ台本 — 3人レビューの きろく（run20）

方法: docs/run9/BRIEF.md の 3人レビュー（A: アメリカの 小学校の 先生／B: 子どもの ESL 専門家／C: 声優・TTS）を べつべつの エージェントで おこない、
**2人 いじょうが 指摘した ところ** と **客観的な まちがい** だけを なおした（ワールド17〜19 と おなじ きじゅん）。
台本の 元: `scripts/roleplay/world-20.ts` → `npm run roleplay:merge -- 20`。
ターン数: 5ターン 23・6ターン 7（L575・L580・L585・L590・L595・L599・L600）。小3。
チェック: `npx tsx scripts/roleplay-sim.ts 20` → レビューの まえ 問題 0。なおしの あと 7（L597 の ながい 候補）→ 0（下の とおり）。

| L | 場所 | before → after | 指摘 | 理由 |
|---|---|---|---|---|
| 571・575 | 日本語 | 「ちょうちん」→「ランタン」（4 か所） | B(客観) | L576〜600 は ずっと ランタン。おなじ ものが 2つの ことばに なって いた |
| 572 | turn1 反応2 | "Great! It's going to be fun!" → "Great! Let's go together!" | A,C | 子どもが「It sounds fun!」と いった すぐ あとに fun |
| 573 | turn1 候補3 | "I'd love to, but 〇〇." → "I'd love to, but I have 〇〇." | B(客観) | 〇〇 に ことば 1つ だと 文に ならない |
| 573 | turn2 候補1 日本語 | 「ごめんね、いけないの。」→「ごめんね、できないの。」 | B,C | サッカーの さそい。「いけない」は「だめ」にも きこえる |
| 574 | turn1 反応1・2 | "Um... I'm a little shy." → "Oh... …" | C(TTS) | Um は TTS が よみにくい（Hmm と おなじ） |
| 574 | turn3 相手・候補2 日本語 | "Step to the right, …" → "Look! They step to the right, …"、「いこう！」→「やろう！」 | A,B／C | 1つ まえで「ステップを しらない」と いった リコが きゅうに おしえて いる |
| 575 | turn1 反応2・おわり | "Good! Everyone can read it!" → "Good! That's a happy start!"、"Our cards worked! Everyone is coming!" → "Our card worked! The fisherman is coming!" | A,B,C／A,B,C | りゆうが つながらない。カードは りょうしさん 1人に わたした だけ |
| 577 | turn2 反応1 | "Yes! Look at them jump!" → "Yes! Look at them dance!" | A,B,C | 子どもは「うたって おどる」と いった |
| 578 | turn4 候補1 日本語 | 「あめさん、ありがとう！」→「あめを ありがとう！」 | A,B,C | 英語は Thank you for the rain |
| 579 | turn4 反応1 | "Then we need warm coats!" → "Oh no! I don't like the cold!" | B,C | キコが じぶんで コートと いってから「なにを きたら いい？」と きいて いる |
| 579 | turn5 候補2 日本語・turn3 候補2 日本語 | 「コートと てぶくろを つけて」→「コートを きて、てぶくろを して」、「ゆきの ちょうこく」→「ゆきの ぞう」 | B,C／B | つける は コートに あわない。ちょうこく は 小3 に むずかしい（L580 も） |
| 580 | turn5 反応2 | "Snow bears! So cute!" → "Snow sculptures! So cool!" | A(客観) | くまは L579 の 1つの えらびかたで しか でて こない |
| 581 | turn3 相手 | "Thank you! Your house is so nice!" → "Wow! …" | A,B,C | 反応・相手・候補で Thank you が 3かい つづく |
| 584 | turn2 候補2 日本語 | 「あんまり。」→「あんまり こわくない。」 | C(客観) | 文が とちゅうで おわって いる |
| 585 | turn5 相手・turn4 反応1 日本語 | "Can you tell me the whole day?" → "Can you tell me our plan?"、「およぐの！」→「およぐんだね！」 | A,B／C | こたえは 2つの よてい だけで「1にち ぜんぶ」に なって いない |
| 586 | 日本語 5 か所 | 「…おどろう」「たべよう」→「…おどるよ」「たべるよ」 | B(客観) | 英語は we will（よてい）。「～しよう」は さそい |
| 590 | turn3 反応2・turn2 候補2 日本語 | "Evening! The lanterns will shine!" → "Evening! Perfect!"、「ランタンの さんぽ」→「ランタン ウォーク」 | C(客観)／B | turn2 で やたいを えらぶと ランタンが ない。さんぽ は いみが ずれる（L600 も） |
| 591 | turn2 相手 | "What does she like to do?" → "What does your friend like to do?" | A,B,C | 子どもの ともだちが おんなのこ とは かぎらない（候補の She plays ～ は 目標 なので のこす） |
| 592 | おわり 日本語 | 「きのうも」→「きのうは」 | C(客観) | 英語と ずれ |
| 594 | turn4 候補1 | "The workshop is as fun as …" → "was"（日本語「たのしかった」） | A,B,C | Was…? の しつもんに 現在形 |
| 597 | turn1・turn5 日本語・turn5 相手・候補1 | 「5ぶんの スピーチ」→「5つの ぶんで スピーチ」、"Can you say the whole speech?" → "Can you say the start of your speech?"、候補1 に "Last year, I went to the sea." を 入れ、Next year の 文を とった | B,C／A,B,C | かなだと 5ふん（5分）に よめる。「5つの ぶん」と いいながら 候補は 4つの 文で きょねんが ぬけて いた。5文 ぜんぶ だと 1候補 21語で 16語の きまりを こえる（シミュレーション 7 → 0）ので「はじめ」に した |
| 598 | turn2 候補1 | "Yes! Look at the audience, too." / "OK! I'll look at everyone." → "Yes! Smile, too." / "OK! I'll smile." | A,B,C | この あと turn4 で「どこを みれば いい？」と きくので つながらない（目標は turn4 に のこる） |
| 600 | turn1 候補1・turn4 反応2 | "Sure! Thank you for coming to our festival!" → "Sure! Hello! Thank you for coming!"、"So pretty!" → "So pretty! And fireworks at the end!" | A,C／A(客観) | turn6 の 候補と まったく おなじ。ランタン ウォークを えらぶと つぎの「はなび！」が とつぜん |

なおさなかった おもな もの（1人 だけ・好みの ちがい）: L573 おわりの いいかた、L585「I've never …」（現在完了）、L579「What will there be?」の ききかた、L582 リコの「Me too!」の あとの メロン、
L594 の「the island or the market」（目標の 文 そのもの）、ドン、ドン（Boom, boom）の くりかえし。
