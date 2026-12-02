# Run 17 - replace all SVG art with high-quality 3D-style images made by the Gemini API (read earlier BRIEF.md files; this file wins)

You are working ALONE on the owner's Windows PC. Never ask questions. Record decisions in docs/run17/PROGRESS.md (Japanese).
The owner finds the SVG characters low quality and wants images close to a semi-realistic 3D animated feature film, for EVERY character, monster and background.
The owner does not want to do any manual work: generate, review, regenerate and integrate everything yourself.

## Gemini API
- Key: GEMINI_API_KEY in the owner's desktop secrets file (path given in the request). Never print it, never commit it, never send it anywhere except Google's API.
- Write scripts/art-generate.ts (Node, fetch) that calls the Gemini API (generativelanguage.googleapis.com). First list available models and pick the best one that can output images
  (a Gemini image model; fall back to an Imagen model if needed). Record the chosen model in docs/run17/PROGRESS.md.
- Character consistency: generate 3 candidates of each base character (idle), LOOK at them yourself (Read the image files), pick the best, then create every other pose/mood
  by sending the chosen image as a reference input with "same character, same face, hair, outfit, colors and style, only change the pose".
- Resumable (skip finished files), progress output, retry with backoff on rate limits/5xx, a hard cap of 450 API image calls for the whole run, stop cleanly if billing/quota errors appear
  and record exactly what the owner must do in docs/run17/OWNER-TODO.md (Japanese, short).
- Prompts: use docs/run17/prompts.md (copy the content of the owner's prompt list below into it and refine). Shared style: semi-realistic 3D CG like a high-end animated feature film,
  realistic skin/hair/fabric textures, soft cinematic lighting with rim light, kid friendly, ORIGINAL designs (never imitate existing franchises), no text/logos/watermarks.
  Characters and monsters on a plain solid white background (to cut out), full body. Backgrounds without characters.

## Image list (172)
- Characters (24): haru/riko/kiko: idle, wave, point, cheer. emma: idle, wave, point, nod, clap, think, open_hands. birimo: happy, excited, worried, sleepy, cheer.
  Haru: cheerful brave 10-year-old Japanese boy explorer, spiky dark-brown hair, red bandana headband, green explorer jacket over white T-shirt, khaki cargo shorts, brown satchel, hiking boots.
  Riko: bright kind 8-year-old Japanese girl, orange hair in two low pigtails with yellow ties, green eyes, orange top with small yellow scarf, orange-brown pleated skirt, yellow belt, navy leggings, brown boots.
  Kiko: gentle 7-year-old Japanese girl who loves words, short purple bob with a small pink flower clip, violet eyes, purple dress with lavender cape, white knee socks, holding an alphabet card "A".
  Ms. Emma: warm energetic native English teacher in her late twenties, long wavy auburn-brown hair, green eyes, small gold earrings, teal tailored blazer, white blouse, dark trousers.
  Birimo: small round electric mascot creature (cat size), fluffy golden-yellow fur, big blue eyes, tiny paws, short antenna with a glowing star, small lightning-bolt tail with cyan glow.
- Backgrounds (8): map, dashboard, arena, gacha, ranking, lesson (landscape 4:3, jungle-temple adventure theme), classroom for the virtual teacher (16:9, blackboard on the right, calm left half), welcome (16:9).
- Monsters (100): 10 archetypes (dragon, wolf "Fenrir", armored beast "Behemoth", phoenix, sea serpent "Leviathan", floating spirit, friendly golem, unicorn, griffin, lion king "Leo")
  x 10 elements (flame, tide/water, volt/thunder, sylva/forest, lumina/light, umbra/shadow but kid friendly, frost/ice, terra/earth, gale/wind, prism/crystal), ids and rarities from src/lib/game/monsters.ts
  (higher rarity = more impressive aura/accents). Cute but cool, not scary. Square.
- Worlds (40): one background per world name in src/lib/game/worlds.ts (16:9), matching the place name.

## Quality review (do it yourself)
- After each batch, look at every image. Reject and regenerate (max 3 tries each) if: wrong character look vs. the reference, extra/missing fingers or limbs, distorted face,
  any text/letters/logos (except Kiko's single "A" card), scary content, cropped body, not plain background for cutouts. Keep a log of rejects.
- Make contact sheets (grids) of all final images to docs/run17/sheets/ for the owner.

## Integration
- Cut out characters and monsters to transparent PNG/WebP (pip install rembg[cpu] or an equivalent local tool; no external upload). Trim and pad consistently, resize (standing ~ 800px tall, monsters 512px,
  backgrounds 1600px wide), WebP with good quality. Put them in public/art/ (static, deployed, protected by the site password like everything else). Keep total size reasonable (record it).
- Use them everywhere the SVG art appears: standing figures and portraits (crop faces from idle), Ms. Emma in the virtual classroom (gesture -> matching image, gentle CSS motion/breathing,
  mouth movement can stay as a subtle overlay or be dropped if it looks wrong), Birimo moods, monster cards/collection/gacha/battle, hero scene backgrounds, world map/world banners, welcome page.
  Keep the SVG art as fallback when an image is missing. Make sure layout still looks good on phones (360-430px) and tablets; take Playwright screenshots and look at them.
- Run npm run check:all (full) until PASS. Deploy to the existing Vercel production project and verify the live site (site password from the secrets file; never print it).

## Rules
- Every phase: tsc, vitest, next build pass; git add -A; git commit (Japanese). Never put a company name in the product. Local DB checks: port 5544 only (never 5432).
- Generated raw images and candidates stay out of git (gitignore a work folder); only the final optimized files in public/art are committed.
