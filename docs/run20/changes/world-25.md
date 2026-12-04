# ワールド25（L721〜750・なぞときの どうくつ）ロールプレイ台本 — 3人レビューの きろく（run20）

方法: docs/run9/BRIEF.md の 3人レビュー（A: アメリカの 小学校の 先生／B: 子どもの ESL 専門家／C: 声優・TTS）を べつべつの エージェントで おこない、
**2人 いじょうが 指摘した ところ** と **客観的な まちがい** だけを なおした（ワールド17〜22・29〜40 と おなじ きじゅん）。
台本の 元: `scripts/roleplay/world-25.ts` → `npm run roleplay:merge -- 25`。
ターン数: 5ターン 22・6ターン 8（L725・L730・L733・L735・L740・L745・L749・L750）。小4・ステージ4。
チェック: `npx tsx scripts/roleplay-sim.ts 25` → レビューの まえ 問題 0。なおしの あと 0。

| L | 場所 | before → after | 指摘 | 理由 |
|---|---|---|---|---|
| 721 | turn4 反応2 日本語 | 「え？ すごく ふるそう！」→「えが あるの？ すごく ふるそう！」 | A,B,C(客観) | ひらがな だけ だと「え？（なに？）」と よめ、TTS でも そう きこえる |
| 725 | turn2・turn3 相手 | "Which tunnel goes to the Great Hall?" → "Which tunnel goes to the lake?"、"Then how do we get to the Great Hall?" → "Then how do we get to the lake?"（日本語も「ひろま」→「みずうみ」） | A,B(客観) | おなじ トンネル・おなじ みちじゅんが ひろまにも みずうみにも つづく ことに なり、turn5「ひろまは みぎ」とも あわない |
| 726 | turn5 候補2 | "It might be rain. It's raining outside!" → "It might be rain. Maybe it's raining outside!"（「ふってるんだ！」→「ふってるのかも！」） | A,B | might で おしはかった あとに いいきって いる（レッスンの「たしかで ない」いいかたと くいちがう） |
| 727 | turn3 相手 | "Look closely. Why do you think it's a key?" → "Why do you think it's a key?"（「よく みて。」を とった） | C(客観) | turn2 の 反応「…look at it closely.」と つづけて よむと "closely" が 2かい つづく |
| 731 | turn2 相手 | "They're wet, so they're new." → "So they're new!"（「ぬれてるから、」→「だから、」） | C(客観) | turn1 の 反応「And they're wet.」と つづけて よむと "wet" が 2かい つづく |
| 731 | turn3 相手 | "Who do you think it was?" → "Whose footprints do you think they are?"（「だれ だと おもう？」→「だれの あしあと だと おもう？」） | A,B(客観) | 候補は「They might be Mr. Mole's.」で「だれの？」への こたえ。しつもんと こたえの かたちが あわない |
| 734 | turn3 相手 | "Black birds are crows." → "That black bird might be a crow!"（「その くろい とりは カラス かもしれないね！」） | A,B(客観) | くろい とりが みんな カラス では ない（じじつの まちがい）。たんていの すいりにも なる |
| 736 | turn4 候補2 | "No! Try again!" → "Yes! You're so smart!"（「うん！ すごく かしこいね！」）、反応は "Yay! I'm so happy!" | A,B(客観) | ビリモの こたえ（ピアノ・とけい）は 正しい のに「ちがう」。「もう いちど」の すぐ あとに「こうさん」で、おわりの「なぞときの めいじん」とも つながらない |
| 739 | turn2 反応1・2 | "A banana! Oh, that was easy!" → "A banana! Oh, of course!"（「あ、そうか！」） | A,B(客観) | キコは レモンと まちがえた ばかり なのに「かんたん だった」 |
| 746 | turn3 相手 | "The cat was asleep all day." → "It was asleep all day."（「ネコは」を とった） | C(客観) | turn2 の 反応「What about the cat?」と つづけて よむと "the cat" が 3かい つづく |
| 747 | おわり 日本語 | 「すごい え の たんていだね」→「すごい えの たんていだね」 | C(客観) | 「え」が 1もじ だけ はなれて いて「え？」と よまれる（ほかの ところは「えの」「えも」と くっつけて いる） |

なおさなかった もの（1人 だけ・好みの ちがい）: L725 turn6 候補2 の「Then you see the lake!」（A）、L727 turn2 の「どうして？」に こたえず きき かえす（B）、
L728・L749 の「Whoooo」が "Who" と よまれる（C）、L733 turn5「Now be yourself!」と たきの そば（B）、L735 turn4 候補2「paws, not three toes」（B）、
L736・L737 の「You read」の よみ（C）、L740 turn4 の 2つめの とけい（A）・「Close!」の よみ（C）、L741 turn3「You're close!」（A）、
L743 turn4 の「Pip」の 3にんしょう（A）、L744 turn5 の「I'll be Cora now.」（B・goalJa は やくを もとめて いない）、L747 turn4「だめ！」（A・「だいじょうぶ？」への こたえ として つうじる）、
L749 turn2 反応1（A）、L750 turn5 日本語「たんていの しごと」（B）。
