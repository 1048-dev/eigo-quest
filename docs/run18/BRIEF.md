# Run 18 - make every remaining old SVG illustration match the new 3D-style art (read earlier BRIEF.md files, especially docs/run17; this file wins)

You are working ALONE on the owner's Windows PC. Never ask questions. Record decisions in docs/run18/PROGRESS.md (Japanese).

## Owner request
On the map, old SVG illustrations are still visible (a stone wall with carved letters like "E F", green crystals, etc.) and they do not match the new 3D-style art from run 17.
Replace them so the whole app has one consistent look.

## What to do
1. Audit: take Playwright screenshots of every page (map with several worlds, dashboard, arena, gacha, ranking, lesson steps, recap, library, yearly test, welcome, who, parent, guide)
   at phone (430) and tablet (1024) sizes, LOOK at them, and list every remaining old SVG scenery/prop/decoration (stone reliefs, crystals, ferns, trees, signposts, chests, torches, magic circles, map path decorations, etc.)
   and where it is used in the code. Save the list to docs/run18/audit.md.
2. Generate replacements with the existing Gemini pipeline (scripts/art-generate.ts, same model and style as run 17: semi-realistic 3D CG like a high-end animated feature film, kid friendly, original, no text).
   Props on plain white background, then cut out with rembg like run 17, optimize to WebP in public/art/props/. Review every image yourself; regenerate bad ones (max 3 tries). Hard cap: 80 API image calls.
3. Letters: do NOT let the image model draw letters. Generate the stone wall/relief WITHOUT letters and overlay crisp carved-looking letters in the app (CSS/SVG text with an engraved stone effect),
   so the English-learning theme stays and the letters are always correct.
4. Replace the old props in the code with the new images (keep SVG only as fallback when an image is missing). Map node markers and paths may stay if they look fine with the new art; if they clash, restyle them to match.
5. Screenshots again (same pages and sizes), look at them, fix layout problems. Make before/after sheets in docs/run18/sheets/.
6. npm run check:all (full) must PASS. Deploy to the existing Vercel production project and verify the live site (site password from the secrets file; never print it).

## Rules
- Gemini key: GEMINI_API_KEY in the owner's desktop secrets file; never print or commit it. Raw images stay out of git; only optimized files in public/art are committed.
- Every phase: tsc, vitest, next build pass; git add -A; git commit (Japanese). Never put a company name in the product. Local DB checks: port 5544 only (never 5432).
