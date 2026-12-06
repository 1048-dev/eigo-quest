# FINAL（PLAN Work list 6）- 絵の なおしの プロンプト（scripts/art-generate.ts --run final が 読む）

共通の 文（`style`・`cutout`・`reference`）は docs/run17/prompts.md の [shared]。ここは `## [final]` の 行だけ 読む。
本文の 先頭の しるし: `[1:1]` 縦横比・`[c3]` 候補 3まい（`--choose キー=N` で えらぶ）・`[ref=キー]` .final-art の 絵を 参考に・`[ref=run17:キー]` run17 の 絵を 参考に。

なおす わけ:
- ビリモ: run17 の 絵は 黄色くて ふわふわの 小さな 体に 細い あし → **ひよこに 見える**。SVG の ビリモ（まるい 耳・内がわが 空色・くるくるの 電気の しっぽ）に あわせ、
  **頭と 体が 1つの まんまるの ボール**の マスコットに する。いなずまの 形の しっぽと とがった 耳は 有名な キャラクターに 似るので つかわない。くちばしに 見える 口も だめ。
- エマせんせいの nod: いまの 絵は **親指を たてる（サムズアップ）**。うなずく だけに する（手は からだの まえで かるく くむ）。

## [final]

- `birimo-happy`: [1:1] [c3] Birimo, an original small electric mascot creature about the size of a cat. Its head and body are one single big perfectly round soft ball shape like a plump round mochi dumpling, wider than tall, with no neck and no separate head. Short velvety warm golden-yellow fur with a slightly lighter cream round belly patch, big round shiny sky-blue eyes, rosy cheeks, a tiny pink triangle nose and a small cat-like smiling mouth (no beak, not a bird, no feathers, no wings). Two small perfectly round bear-like ears on top with light sky-blue inner ears. A short thin antenna on top of the head ending in a small softly glowing golden star. Tiny round stubby arms and two very short round stubby feet hidden under the ball body (no thin legs). A short curly coiled spring-shaped tail glowing soft cyan. Pose: sitting happily facing the viewer, small open smile, star antenna glowing softly.
- `birimo-excited`: [1:1] [ref=birimo-happy] New pose: bouncing up in the air like a happy ball with its tiny round arms raised, sparkling eyes, big open smile, a few small cyan sparks around the curly tail.
- `birimo-worried`: [1:1] [ref=birimo-happy] New pose: sitting with its tiny round arms together in front of its mouth, worried eyebrows, slightly teary eyes, the star antenna drooping a little to one side.
- `birimo-sleepy`: [1:1] [ref=birimo-happy] New pose: sitting still facing the viewer with the same perfectly round ball body as the reference (not stretched, not lying long like a cat), eyes peacefully closed, dozing with a tiny content smile, head tilted slightly, the star antenna dimly glowing, the same thin glowing cyan spiral tail as the reference beside it. Pure white background.
- `birimo-cheer`: [1:1] [ref=birimo-happy] New pose: standing on its tiny stubby feet with both tiny round arms raised high in a cheer, eyes closed in joy with a very big open happy smile, the star antenna glowing brightly.
- `emma-nod`: [3:4] [ref=run17:emma-idle] New pose: a gentle approving nod, head tilted slightly down and to one side, eyes warm and softly smiling, both hands loosely clasped together in front of her waist, relaxed standing posture. No thumbs up, no pointing, no raised hands.
