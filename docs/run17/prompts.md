# Run 17 - 画像の プロンプト（scripts/art-generate.ts が 読む）

この ファイルが プロンプトの ただ 1 つの もと。`scripts/art-generate.ts` は 下の `## [セクション名]` の 中の
`` - `キー`: 本文 `` の 行を 読む（それ以外の 行は 読まない＝ メモを 書いても よい）。本文は 1 行で 書く（英語）。
文を なおしたら `npm run art:generate -- --redo <id>` で その 画像だけ つくりなおせる。

組み立て（スクリプトの 中）:
- キャラクター: `style` + `cutout` + 人物の 説明（`characters`）+ ポーズ（`poses`）。ポーズ違いは 選んだ idle 画像を 参考画像として 送り、`reference` を つける。
- モンスター: `style` + `cutout` + `monster-base` + 種族（`archetypes`）+ 属性（`elements`）+ レア度（`rarity`）。
- 背景: `style` + `background-base` + 場所（`backgrounds` / `worlds`）。

元の 指示: docs/run17/BRIEF.md の 「Image list」（オーナーの プロンプト一覧は BRIEF の 人物・モンスター・背景の 説明を そのまま 写して、英語で 足した）。

## [shared] 共通

- `style`: Semi-realistic 3D CG render in the style of a high-end animated feature film, realistic skin, hair and fabric textures with fine detail, subsurface scattering, soft cinematic lighting with a gentle rim light, rich but natural colors, warm and kid friendly mood, completely original design that does not imitate any existing franchise, character or mascot. No text, no letters, no numbers, no logos, no watermark, no signature, no frame, no border.
- `cutout`: Full body visible from head to toe with a little empty space around it, nothing cropped, centered, single subject only, isolated on a plain solid pure white background (#FFFFFF), no floor, no scenery, no props on the ground, only a very soft contact shadow.
- `reference`: Use the attached image as the character reference: exactly the same character, same face, same hair, same outfit, same colors, same proportions and same rendering style. Only change the pose and expression as described. Keep the plain solid white background and full body framing.
- `background-base`: Wide environment illustration with no characters, no people, no animals, no creatures, no text or signs with writing. Clear readable composition with depth, atmospheric perspective, magical adventure feeling, bright and welcoming for children aged 6 to 12. Any signs, books, papers, flags, screens, clocks and carvings are completely blank or have only simple plain patterns: no runes, no glyphs, no numbers, no letter-like symbols anywhere.
- `monster-base`: A cute but cool fantasy creature for a children's English learning game, friendly big expressive eyes, heroic confident pose, appealing rounded shapes, not scary, no blood, no sharp menacing teeth, square composition, the whole creature visible. Any armor, harness or jewelry has only smooth abstract ornaments and gems, no runes, glyphs or letter-like symbols. The background is pure white (#FFFFFF) from edge to edge, no grey backdrop, no vignette, no gradient.

## [characters] 人物

- `haru`: Haru, a cheerful brave 10-year-old Japanese boy explorer, spiky dark-brown hair, warm brown eyes, red bandana headband, green explorer jacket over a white T-shirt, khaki cargo shorts, brown leather satchel across the body, sturdy brown hiking boots.
- `riko`: Riko, a bright kind 8-year-old Japanese girl, orange hair in two low pigtails tied with yellow hair ties, green eyes, orange top with a small yellow scarf, orange-brown pleated skirt, yellow belt, navy leggings, brown boots.
- `kiko`: Kiko, a gentle 7-year-old Japanese girl who loves words, short purple bob haircut with a small pink flower hair clip, violet eyes, purple dress with a lavender cape, white knee socks, purple shoes, holding a small white alphabet card that shows only the single capital letter "A" (the only letter allowed in the image).
- `emma`: Ms. Emma, a warm energetic native English teacher in her late twenties, long wavy auburn-brown hair, green eyes, friendly smile, small gold earrings, teal tailored blazer, white blouse, dark trousers, simple dark flat shoes.
- `birimo`: Birimo, a small round electric mascot creature about the size of a cat, fluffy golden-yellow fur, big shiny blue eyes, tiny paws, a short antenna on its head topped with a softly glowing star, a small lightning-bolt shaped tail with a cyan glow, adorable and original.

## [poses] ポーズ（キー = 人物-ポーズ。人物の 最初の ポーズが 基本形 = 3 まいの 候補から 選ぶ）

- `haru-idle`: Standing relaxed and confident, facing the viewer at a slight three-quarter angle, hands loosely at the sides, friendly smile.
- `haru-wave`: Waving hello with one raised open hand, big friendly smile, standing.
- `haru-point`: Pointing forward and slightly to the side with one index finger as if showing the way, excited expression, standing.
- `haru-cheer`: Jumping with joy, both fists raised in celebration, huge happy grin.
- `riko-idle`: Standing relaxed, facing the viewer at a slight three-quarter angle, hands clasped softly in front, kind smile.
- `riko-wave`: Waving hello with one raised open hand, cheerful smile, standing.
- `riko-point`: Pointing forward and slightly to the side with one index finger, curious bright expression, standing.
- `riko-cheer`: Jumping with joy, both arms raised high, eyes sparkling, big smile.
- `kiko-idle`: Standing shyly but happily, holding the "A" alphabet card in front of her chest with both hands, gentle smile.
- `kiko-wave`: Waving hello with one small raised hand, holding the "A" card in the other hand, gentle smile, standing.
- `kiko-point`: Pointing at the "A" card held in her other hand, delighted expression, standing.
- `kiko-cheer`: Hopping happily with both arms up, the "A" card held up in one hand, joyful expression.
- `emma-idle`: Standing upright and welcoming, facing the viewer, hands lightly together at waist height, warm smile.
- `emma-wave`: Waving hello with one raised open hand, bright warm smile, standing.
- `emma-point`: Pointing to the side at an imaginary blackboard on her left with one index finger, encouraging expression, standing.
- `emma-nod`: Nodding with an approving smile, head tilted slightly down, one hand with a gentle thumbs up near the chest, standing.
- `emma-clap`: Clapping her hands together in front of her chest, delighted proud expression, standing.
- `emma-think`: Thinking pose, one hand touching her chin, eyes looking slightly up, curious smile, standing.
- `emma-open_hands`: Both arms opened outward with palms up in an inviting explaining gesture, friendly expression, standing.
- `birimo-happy`: Sitting happily facing the viewer, small smile, star antenna glowing softly.
- `birimo-excited`: Jumping in the air with tiny paws raised, sparkling eyes, little cyan sparks around the tail.
- `birimo-worried`: Slightly hunched with paws together near the mouth, worried eyebrows, antenna drooping a little.
- `birimo-sleepy`: Curled up dozing with eyes closed, antenna star dimly glowing, peaceful expression.
- `birimo-cheer`: Standing on its hind legs with both paws raised in a cheer, big open happy smile, bright glowing star antenna.

## [backgrounds] 画面の 背景（キー = id。アスペクト比は スクリプトで: classroom・welcome = 16:9、ほか 4:3）

- `map`: A bird's-eye adventure world map landscape of a jungle full of ancient temples, winding dirt paths, rivers, waterfalls, hills and small stone ruins, like a fantasy board seen from above at an angle, with no labels.
- `dashboard`: A cozy explorer base camp clearing at the edge of a sunny jungle, a canvas tent, wooden crates, a campfire ring, vines and an ancient temple visible in the distance, calm open space in the center.
- `arena`: An ancient open-air stone arena inside a jungle temple, circular sand floor, carved stone pillars with vines, glowing crystal torches, dramatic sky, empty and ready for a friendly monster battle.
- `gacha`: A mysterious treasure chamber deep in a jungle temple, in the center a round stone altar platform with a large glowing cyan and gold magic circle of light on its top surface made only of plain smooth concentric rings, a big flower-petal star in the middle and small round dots (the rings are clean empty bands with no symbols between them), piles of gold coins and colorful gems around it, shafts of golden light from above. All carvings are simple spirals and leaf patterns only: no runes, no glyphs, no inscriptions, no letter-like symbols anywhere.
- `ranking`: The top of a tall jungle temple pyramid at sunset, a stone podium terrace with three steps, banners of plain colored cloth with no writing, golden sky and endless jungle below.
- `lesson`: A peaceful study corner in jungle temple ruins, a large flat stone table, scrolls and books without readable text, soft green light through leaves, butterflies, calm and focused mood.
- `classroom`: A bright friendly modern English classroom for a virtual teacher, a large clean green blackboard on the right side of the image with nothing written on it, the left half is calm and completely empty of furniture (only a soft cream wall, a window with sheer curtains and gentle daylight, and one potted plant at the far left edge) so a teacher can stand there, no desk, no chairs, no globe, no bookshelves, no cushions, the blackboard is on a flat wall facing the camera, warm wooden floor, eye-level camera.
- `welcome`: A breathtaking welcome vista of a magical jungle valley at sunrise, ancient temple towers rising above the mist, waterfalls, floating glowing particles, a dirt path leading into the scene, inviting and hopeful.

## [worlds] ワールドの 背景（キー = world-NN。16:9。名前は src/lib/game/worlds.ts）

- `world-01`: Forest of Beginnings - a gentle sunlit forest with a soft mossy path, tall friendly trees, ferns and wildflowers, the start of a great journey.
- `world-02`: Town of Words - a charming colorful small town with cobblestone streets, cute shops with blank signboards, flower boxes and lanterns.
- `world-03`: Harbor of the World - a busy cheerful seaport with sailing ships, wooden piers, seagulls far away and a lighthouse, bright blue sea.
- `world-04`: Riddle Mountain - a tall mysterious mountain with winding trails, puzzle-like carved stone blocks and floating question-shaped clouds without symbols, misty peaks.
- `world-05`: Tower of Time - a tall elegant clock tower with giant brass gears and a large clock face that has only plain short tick marks and two hands (no numerals at all), standing on a hill under a swirling twilight sky.
- `world-06`: Castle of Learning - a grand storybook castle with towers, blue rooftops, a library window glowing warmly, surrounded by gardens.
- `world-07`: Island of Light - a small tropical island glowing with soft golden light, luminous crystals on the beach, gentle waves and a radiant sky.
- `world-08`: Road of Departure - a long winding country road through rolling green hills at morning, signposts without writing, a wide open horizon.
- `world-09`: Sky Continent - floating islands in the sky connected by bridges, waterfalls pouring into clouds, airy blue sky.
- `world-10`: Sea of Life - an underwater coral reef bursting with color, sea plants, rays of sunlight through clear water, bubbles, a sandy floor with round pebbles and shells, no fish in focus, no stone slabs, no tablets, no upright stones.
- `world-11`: City of Dreams - a whimsical pastel dream city at dusk with curved towers, glowing windows, soft clouds and stars.
- `world-12`: Kingdom of English - a majestic royal kingdom with a golden palace on a hill, colorful flags without symbols, a grand gate and a festive road.
- `world-13`: Sunrise Harbor - a small harbor town at sunrise, orange and pink sky reflected in calm water, fishing boats and warm windows.
- `world-14`: Bustling Market - a lively open-air market street with colorful tents, baskets of fruit and vegetables, hanging lanterns, plain solid-colored awnings and pennants, no signboards or hanging boards at all, no painted marks or squiggles on any cloth.
- `world-15`: Windy Plains - vast grassy plains with grass waving in the wind, windmills on gentle hills, kites in a bright sky.
- `world-16`: Ruins of Memory - ancient overgrown stone ruins with broken arches, fallen columns and stone steps covered in moss and flowers, glowing fireflies, soft nostalgic light, no upright stone slabs or tablets (nothing that looks like a gravestone), no hanging cloth.
- `world-17`: Starfall Observatory - a domed observatory on a mountain top under a sky full of shooting stars and the milky way.
- `world-18`: Echo Valley - a deep green valley between tall cliffs with a winding river, layered mountains fading into mist.
- `world-19`: Gadget Workshop - a cozy inventor's workshop full of gears, tools, copper pipes, little robot parts and warm lamps.
- `world-20`: Festival Island - a tropical island during a joyful festival with paper lanterns, colorful stalls, fireworks over the sea at night.
- `world-21`: Tower of Messages - a tall tower with many windows where paper birds and plain blank envelopes fly around it, blue sky with clouds, no sign, plaque or nameboard on the tower.
- `world-22`: Amber Library - a vast warm library with towering wooden bookshelves, amber-colored light, ladders and floating dust sparkles, book spines without text.
- `world-23`: Green Laboratory - a bright greenhouse laboratory full of plants, glass flasks, leafy vines and sunlight through glass panels.
- `world-24`: Cloudtop Railway - a gleaming train track running across the top of fluffy clouds, a small station platform, golden sunlight.
- `world-25`: Cave of Riddles - a magical cave with glowing crystals and mysterious carved stone doors without letters, blue and purple light.
- `world-26`: Theater of Echoes - a grand old theater interior with red velvet curtains, golden balconies and a glowing empty stage.
- `world-27`: Village of Springs - a peaceful mountain village with hot springs, steam rising, wooden houses and cherry trees.
- `world-28`: Rainbow Bridge - a huge rainbow arching like a bridge between two cliffs over a sparkling waterfall valley.
- `world-29`: Lighthouse of Ideas - a tall striped lighthouse on a rocky coast at dusk, its beam shining across the sea, glowing like a light bulb of ideas.
- `world-30`: City of Tomorrow - a clean futuristic city with green rooftop gardens, smooth white towers, flying trams, blue sky, no signs.
- `world-31`: Corridor of Time - a long mystical hallway with arches, floating clocks without numbers and swirling light at the far end.
- `world-32`: Desert of the Sun - golden sand dunes under a blazing friendly sun, an oasis with palm trees and ancient sandstone pillars.
- `world-33`: Island of Fire - a tropical volcanic island with a gently smoking volcano, glowing lava streams far away, black sand beach, safe and dramatic.
- `world-34`: Airport of Wings - a bright airy airport with big windows, planes and hot air balloons in the sky, runway lights, no signs.
- `world-35`: Hall of Wisdom - a grand marble hall with tall columns, a domed ceiling with a sky painting and warm sunlight, very calm.
- `world-36`: Deep Sea City - a glowing underwater city inside glass domes on the deep sea floor, bioluminescent plants, gentle blue light.
- `world-37`: Labyrinth of Tales - a fairy tale hedge labyrinth with giant storybook pages without text, toadstools and magical lanterns.
- `world-38`: Highlands of the Heart - beautiful rolling highlands with heart-warming wildflower fields, a lone big tree and soft pink clouds.
- `world-39`: World Round Table - a grand round table in a bright hall with chairs around it and a large globe-shaped chandelier, flags without symbols.
- `world-40`: Star of Beginnings - a magical cosmic scene of a small glowing planet with a bright star rising, galaxies and nebula colors, hopeful and grand.

## [archetypes] モンスターの 種族（キーは src/lib/game/monsters.ts の ArchetypeId）

- `dragon`: a young majestic dragon with spread wings, a long tail and small rounded horns.
- `wolf`: Fenrir, a noble wolf with a flowing mane and a fluffy tail, standing proudly.
- `behemoth`: Behemoth, a sturdy armored beast like a giant friendly rhino-boar with shell-like armor plates and short horns.
- `phoenix`: a graceful phoenix bird with wide wings and long flowing tail feathers.
- `leviathan`: Leviathan, a sea serpent with a long coiling body, fins and a gentle dragon-like face, rising in a curl.
- `spirit`: a floating magical spirit with a soft round glowing body, small arms, a wispy tail instead of legs and a little crown-like crest.
- `golem`: a friendly golem built from chunky blocks of its element's material (the element colors and material must dominate the whole body, e.g. clear faceted crystal, ice, glowing rock; moss only for forest or earth), with a round head, big hands and glowing eyes.
- `unicorn`: a beautiful unicorn with a spiral horn, a flowing mane and tail, rearing gently.
- `griffin`: a griffin with an eagle head, wings and front talons and a lion body and tail, standing proudly.
- `lion`: Leo, a lion king with a magnificent mane and a small crown-like crest, sitting regally.

## [elements] 属性（キーは ElementId。日本語名: flame=フレア, tide=タイド, thunder=ボルト, verdant=シルヴァ, radiant=ルミナ, umbra=アンブラ, frost=フロスト, terra=テラ, gale=ゲイル, crystal=プリズム）

- `flame`: Flame element: warm red-orange colors, gentle flickering flames along the mane, wings or tail, ember sparks.
- `tide`: Tide (water) element: deep and light blue colors, flowing water ribbons, bubbles and splashes.
- `thunder`: Volt (thunder) element: bright yellow and gold colors, small crackling lightning bolts and sparks.
- `verdant`: Sylva (forest) element: fresh green colors, leaves, vines and small flowers growing on the body.
- `radiant`: Lumina (light) element: white and soft gold colors, a warm holy glow, light rays and tiny sparkles.
- `umbra`: Umbra (shadow) element, kid friendly: deep purple and indigo colors with violet glowing accents, soft starry wisps like a night sky, cute not creepy.
- `frost`: Frost (ice) element: pale icy blue and white colors, ice crystals, snowflakes and a frosty breath.
- `terra`: Terra (earth) element: warm brown and amber colors, rocky plates, sand and small glowing amber stones.
- `gale`: Gale (wind) element: teal and mint colors, swirling wind currents and floating leaves.
- `crystal`: Prism (crystal) element: magenta and pink colors, translucent faceted gem crystals forming or covering the body, refracting rainbow light.

## [rarity] レア度（キーは Rarity。上ほど 豪華に）

- `COMMON`: Simple clean design, small and cute, minimal effects.
- `RARE`: A few ornamental details and a subtle glow from its element.
- `EPIC`: Ornate armor-like accents, a bright aura of its element swirling around it and sparkling particles, impressive.
- `LEGENDARY`: Truly legendary and majestic, golden ornate accents, a radiant powerful aura and a halo of element energy, the most impressive of all, still friendly.
