# ワールド40（L1171〜1200・はじまりの ほし）ロールプレイ台本 — 3人レビューの きろく（run20）

方法: docs/run9/BRIEF.md の 3人レビュー（A: アメリカの 小学校の 先生／B: 子どもの ESL 専門家／C: 声優・TTS）を べつべつの エージェントで おこない、
**2人 いじょうが 指摘した ところ** と **客観的な まちがい** だけを なおした。
台本の 元: `scripts/roleplay/world-40.ts` → `npm run roleplay:merge -- 40`。ターン数: 5ターン 9・6ターン 21。小6。
チェック: なおした あと 1かいめで 問題 0。

| L | 場所 | before → after | 指摘 | 理由 |
|---|---|---|---|---|
| 1171 | turn1 候補2・反応2 日本語 | 「ベルみたいに なったよ」→「ベルみたいな おとを たてたよ」、「くるたびに なるのよ」→「くるたびに ひびくのよ」 | A,C | 「なる（鳴る）」が「〜に なる」と よめる |
| 1172 | turn3 候補2 | "We pointed and ran everywhere! It was so much fun." → "She taught us magic words, and we pointed and ran everywhere!" | B(客観) | 「なにを おしえて くれた？」に こたえて いない |
| 1173 | turn3 候補1 | "Last month, I read a whole book…" → "Last month, I finished a whole book…" | C(客観) | TTS が かこの read を「リード」と よむ |
| 1174 | turn3 候補1・反応1 日本語 | 「おだんご」→「ギョーザ」 | A,B | dumplings は くしの おだんごでは ない |
| 1176 | turn3 反応1 | "Hard work and happy readers." → "Hard work and happy people." | A,B | ポスターや 〇〇 を えらんだ とき readers が あわない |
| 1177 | turn3 相手 日本語 | 「なにの おかげ？」→「なんの おかげ？」 | A,B | ふしぜん |
| 1177 | turn4 相手 | "Now ask me the same question!" → "Now it's your turn. Ask me about my chart!"（日本語も） | A,B(客観) | 「おなじ しつもん」は「What helped you change?」に なるが、こたえは ちがう しつもん |
| 1180 | turn6 反応1 | "It was delicious, too." → "The pancakes were delicious, too."（日本語「パンケーキも」） | A,C | レシピカードが おいしい ことに なる |
| 1181 | turn6 反応2 | "Sure! I practice with my friends every week." → "Sure! I enjoy it with my friends every week."（日本語も） | A(客観) | turn5 で「よむ・かく」と いった とき practice が あわない |
| 1184 | turn1 相手 | "Wuz yer fava season?" → "What's your mumble mumble season?" | A,B ＋ lint | TTS が fava を まめの なまえと して よむ。merge の あとの english:lint で Wuz / fuh が 辞書に ない error に なったので、この レッスンの ことば mumble で もごもご いう 形に した |
| 1185 | turn1 反応1・2 | "You read it clearly." → "That was nice and clear." | C(客観) | TTS が かこの read を「リード」と よむ |
| 1186 | turn5 相手 | "I'm a traveler." の あとに "I want to go abroad someday!" を たした（日本語も） | A(客観) | りょこうしゃが がいこくの ことを いって いないのに「Why do you want to go abroad?」 |
| 1191 | turn1 候補2〜turn3 | "My friends did. They…" → "Ms. Emma did. She always cheered for me."、turn2・3 の them/they → her/she、"Friends like that…" → "People like that…" | A,B | 目標「Riko did. She…」の あとに they で ひとりを さす |
| 1191 | turn5 反応2 | "We read them slowly together." → "We went through them slowly together." | C(客観) | TTS が かこの read を「リード」と よむ |
| 1192 | turn1 相手 | "Psst!" → "Hey, listen!" | C(客観) | TTS |
| 1193 | turn3 候補1・turn5 反応2 日本語 | 「まちがいは わたしたちを まなばせて くれる」→「まちがいから、わたしたちは まなべる」 | A,B | ほんやく ちょうで ふしぜん |
| 1194 | turn3 候補2 | "Hello, everyone. Thank you for coming today." → "Hello, everyone. Today, I want to talk about our journey."（日本語も） | B(客観) | 「もう いちど」なのに ちがう 文を いう |
| 1196 | turn2 反応1 | "No, I haven't! It sounds sweet." → "Yes, I have! It's my favorite, too."（「あるよ！ ぼくも だいすき！」） | A,B,C(客観) | turn3 で ビリモが いちごの スープが いちばん すきと いう |
| 1196 | turn4 相手 | "I just read a story…" → "I just finished a story…"（日本語「よみおえた ところ」） | C(客観) | TTS が かこの read を「リード」と よむ |
| 1197 | turn1 候補2・反応2 | "…met in the Forest of Beginnings." → "…met in the Forest of Beginnings and found a map."、反応 "The forest and a map! What a great beginning." | A,B(客観) | turn2 の「They followed the map」で ちずが いきなり でる |
| 1198 | turn2 候補2 | "I read a book from another country…" → "I finished a book from another country…" | C(客観) | TTS が かこの read を「リード」と よむ |
| 1198 | turn3 相手 | "Good! What's your second reason?" → "Good! That example is your first reason. What's your second reason?"（日本語も） | B(客観) | 1つめの りゆうが ないのに「2つめ」 |
| 1198 | turn3 反応1 | "Books again!" → "Books!"（「また ほんね！」→「ほん！」） | A,C(客観) | turn2 で プリヤの れいを えらぶと「again」が あわない |
| 1199 | turn1 候補2 日本語 | 「この ほしが なつかしく なりそう」→「この ほしと はなれるのは さみしいな」 | A,C | miss の いみ。反応の「この ほしも さみしく なるわ」と あう ように |
| 1199 | turn6 候補1 | "I wish to keep learning…" → "My wish is to keep learning…" | A,B | かたくて こどもらしく ない |

なおさなかった もの（1人 だけ・好みの ちがい）: L1171 turn6 候補2 の「なぜ くらいか」、L1171 の「くらいの」の よみ（C）、L1175 turn3 反応2（セレストが じぶんで おもいだす ので のこした）、
L1179 turn3 候補1・L1183 の りょうがわ・L1188 turn2・L1193 turn3 候補2（こどもが あう 候補を えらべる）、L1184 の はっきり いう「Oops…」と「season」（A は よい ヒントと した）・日本語の ていねいさ、
L1184 反応の「Oops!」の くりかえし、L1187 turn2 候補1、L1190 の 日本語の ていねいさ、L1191 turn4「いいよ！」、L1192「tears」、L1199 turn1 相手 日本語・turn2 候補1 日本語、
L1199 turn3「when we could only say hello」（目標 そのものが せんせいの「we」なので のこした）、L1200 turn6 の「we」・おわりの くりかえし、すうじ＋かぞえかたの よみ（エンジン しだい）。

merge の あとの english:lint: L1193 の「goed」（まちがいを わざと いう 目標の ばめん）は `scripts/english-words.txt` の [allow] に たした（L1178・L1197 と おなじ）。
