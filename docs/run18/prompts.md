# Run 18 - 小物（props）の プロンプト（`npm run art:generate -- --run 18` が 読む）

読み方は docs/run17/prompts.md と 同じ（`## [セクション]` の 中の `` - `キー`: 本文 `` だけ 読む）。
組み立て: run17 の `style`（docs/run17/prompts.md [shared]）+ 下の `prop-base` + `Object:` + 本文。
本文の 先頭の `[3:4]` などは 縦横比（なければ 1:1）。モデルは run17 と 同じ（gemini-3-pro-image）。

**文字は ぜったいに かかせない。** レリーフの かべは 文字の ない 平らな へこんだ 面で つくり、文字は アプリで 重ねる（docs/run18/letters-overlay.md）。

## [props-shared] 共通

- `prop-base`: A single game scenery prop for a children's English learning adventure map, rendered as one isolated object, the whole object fully visible with generous empty margin on every side, nothing cropped, centered, front view from slightly above eye level. Isolated on a plain solid pure white background (#FFFFFF) from edge to edge, no ground plane, no scenery behind it, no other objects, no grey backdrop, no vignette, only a very soft small contact shadow directly under the object. Absolutely no text, no letters, no numbers, no runes, no glyphs, no symbols that look like writing anywhere on the object.

## [props] 小物（キー = public/art/props/<キー>.webp）

- `relief-wall-a`: [4:3] An ancient carved stone wall slab ruin, weathered warm grey sandstone blocks with soft green moss and a few small hanging vines on the top edges, a little chipped at the corners, and in the center a large smooth flat rectangular recessed panel framed by a simple carved border, the recessed panel is completely blank and smooth with nothing carved in it, sturdy and friendly, standing upright.
- `relief-wall-b`: [4:3] A wide low fragment of an ancient temple wall built from big weathered warm beige stone blocks, one broken uneven top edge with tiny ferns and flowers growing on it, a small decorative carved spiral ornament on each side, and in the middle a wide smooth flat blank horizontal recessed panel with a plain carved frame, the panel is completely empty with nothing carved in it, wider than tall, adventurous ruin feeling (not a gravestone, not a tombstone).
- `crystal-sapphire`: [3:4] A cluster of large glossy blue sapphire crystals growing from a small mossy rock, faceted translucent crystal points of different heights, soft inner glow, magical but realistic.
- `crystal-amethyst`: [3:4] A cluster of large glossy purple amethyst crystals growing from a small dark rock, faceted translucent crystal points of different heights, soft inner violet glow, magical but realistic.
- `crystal-emerald`: [3:4] A cluster of large glossy green emerald crystals growing from a small mossy rock, faceted translucent crystal points of different heights, soft inner green glow, magical but realistic.
- `crystal-topaz`: [3:4] A cluster of large glossy golden topaz crystals growing from a small sandy rock, faceted translucent crystal points of different heights, soft inner warm golden glow, magical but realistic.
- `fern-a`: [1:1] A lush leafy fern plant bush, many long arching bright green fronds with fine detailed leaflets, fresh and healthy, a small tuft of grass at its base.
- `fern-b`: [1:1] A leafy tropical undergrowth bush with broad glossy green leaves, a few curled young fern fronds and two small yellow flowers, fresh and healthy.
- `tree-jungle`: [3:4] A majestic ancient jungle tree with a thick twisting trunk, big buttress roots covered in moss, hanging vines and a broad lush green canopy, friendly not spooky.
- `tree-oak`: [3:4] A friendly round broadleaf oak tree with a sturdy brown trunk and a full bright green canopy, a few small flowers in the grass tuft at its roots, sunny storybook feeling.
- `tree-pine`: [3:4] A tall elegant evergreen pine tree with layered dark green branches and a straight reddish-brown trunk, a light dusting of snow on a few branch tips, a small rock at its base.
- `tree-palm`: [3:4] A tropical coconut palm tree with a gently curved trunk, big feathery green fronds and a few coconuts, a small patch of sand at its base.
- `tree-sakura`: [3:4] A beautiful cherry blossom tree in full bloom, soft pink blossoms filling a rounded canopy, a gracefully curved dark trunk, a few petals falling.
- `tree-cactus`: [3:4] A friendly tall desert saguaro cactus with two raised arms, rounded green ribs, a couple of small pink flowers on top, a few small desert stones at its base.
- `tree-coral`: [3:4] A colorful underwater coral formation shaped like a small tree, branching orange and pink corals with purple sea fans and a few green sea plants, on a small sandy rock.
- `tree-mushroom`: [3:4] A group of giant whimsical glowing mushrooms of different heights with smooth rounded caps in soft teal and violet with gentle bioluminescent spots, growing from a small mossy rock.
- `tree-skyrock`: [3:4] A small floating island chunk of rock in the sky with grass and one little round tree on top, roots and a tiny waterfall trickling from the bottom, a few small clouds around it.
- `tree-lantern`: [3:4] A charming old-fashioned dark green iron street lamp post with an ornate glowing warm lantern on top and a sturdy wide decorative iron base, a round terracotta flower pot full of red and yellow flowers standing right against the base, cozy storybook town feeling.
- `tree-column`: [3:4] A broken ancient white marble column ruin standing upright, fluted shaft with a carved plain capital, cracked top, ivy and small flowers climbing it, a few fallen stone pieces at its base.
- `chest-closed`: [1:1] A closed sturdy wooden treasure chest with a rounded lid, polished golden metal bands and corner fittings, a round golden lock plate with a plain gem, slightly glowing from the seam, appealing and shiny.
- `boss-gate`: [1:1] A grand ancient temple gate for a boss stage, a big mossy stone archway with two thick pillars and a heavy carved lintel decorated with plain geometric patterns and a large red gem at the top, the opening is closed by a pair of heavy solid carved stone double doors with smooth plain panels, a big glowing purple crystal set in the middle where the doors meet, soft purple light leaking from the door seams, two small torches with flames on the sides, standing on a low stone step, exciting but not scary.
- `summon-circle`: [16:9] A round flat magical summoning platform made of polished dark stone viewed from above at a steep angle, inlaid with glowing golden concentric rings, star points and smooth abstract geometric patterns, soft golden light rising from the rings, absolutely no runes and no letters in the patterns.
- `stage-floor`: [16:9] A wide round low stone stage platform viewed from slightly above, smooth worn light grey flagstones with a polished golden rim, tiny moss in the cracks, a soft warm spotlight glow in the center, elegant and simple, no patterns with writing.
