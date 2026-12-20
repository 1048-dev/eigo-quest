/**
 * 改善ループ 117（PLAN「Update Dec 20 Emma motion」C）: 3DCG の エマ先生の 話す 口。
 *   .motion-art/raw/characters/emma-<pose>-m-<shape>.jpg（Gemini で「口だけ ちがう」おなじ 絵）から 口の まわりだけ を 切りだし、
 *   public/art/characters/mouth/emma-<pose>-<shape>.webp（とうめいな 小さな 絵）と src/lib/art/emmaMouthManifest.ts（470×800 の なかの 場所）を 書く。
 *   1 つの ポーズの 口は ぜんぶ おなじ 箱（かさねかえる だけで ずれない）。
 *
 *   npx tsx scripts/emma-mouth-patch.ts            # ぜんぶ
 *   npx tsx scripts/emma-mouth-patch.ts --check    # 一覧の 絵（.tmp/mouth-check.jpg: ポーズごとに もとの 顔 | 口 6 つ）
 *
 * しかた（emma-blink-patch.ts と おなじ 考え）:
 *   1. もとの 生の 絵と -m-<shape> を final-art-process.ts と おなじ 切りぬき・置きかた で 470×800 に
 *   2. 口の 絵を もとの 絵に ±4 px で あわせる（目と はなの まわり＝かわらない ところ で くらべる）
 *   3. 目の 下〜あごの 上 の あいだで ちがいの ある 点（顔の まんなか ±32 px）の 箱を 6 つ ぶん あわせる
 *   4. サイトの 絵（public/art/characters/emma-<pose>.webp）と ±6 px で いちばん あう ずれを さがす
 *   5. ふちを 5 px かけて ぼかした 小さな 絵に する
 */
import { existsSync, mkdirSync, readdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";
import { cutout, load, place, type Img } from "./final-art-process";
import { EMMA_BLINK } from "../src/lib/art/emmaBlinkManifest";

const ROOT = process.cwd();
const RAW = path.join(ROOT, ".motion-art", "raw", "characters");
const RUN17_RAW = path.join(ROOT, ".run17-art", "raw", "characters");
const SITE = path.join(ROOT, "public", "art", "characters");
const OUT = path.join(SITE, "mouth");
const MANIFEST = path.join(ROOT, "src", "lib", "art", "emmaMouthManifest.ts");
const W = 470, H = 800;
const FEATHER = 5;
export const MOUTH_SHAPES = ["small", "a", "e", "o", "u", "f"] as const;

async function placed(file: string): Promise<Img> {
  const c = await place(cutout(await load(file)), W, H, 0.98, 0.97, 0.024, 0.88);
  const { data } = await c.raw().toBuffer({ resolveWithObject: true });
  return { w: W, h: H, px: data };
}
async function site(pose: string): Promise<Img> {
  const { data, info } = await sharp(path.join(SITE, `emma-${pose}.webp`)).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  return { w: info.width, h: info.height, px: data };
}
const diffAt = (a: Img, b: Img, i: number, j = i) => Math.max(Math.abs(a.px[i] - b.px[j]), Math.abs(a.px[i + 1] - b.px[j + 1]), Math.abs(a.px[i + 2] - b.px[j + 2]));

/** a の 窓と b（dx,dy ずらし）の あわなさ が いちばん 小さい ずれ */
function bestShift(a: Img, b: Img, win: { x0: number; x1: number; y0: number; y1: number }, r: number) {
  let best = { dx: 0, dy: 0, err: Infinity };
  for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) {
    let err = 0, n = 0;
    for (let y = win.y0; y < win.y1; y += 2) for (let x = win.x0; x < win.x1; x += 2) {
      const sx = x + dx, sy = y + dy;
      if (x < 0 || y < 0 || x >= W || y >= H || sx < 0 || sy < 0 || sx >= W || sy >= H) continue;
      const i = (y * W + x) * 4, j = (sy * W + sx) * 4;
      if (a.px[i + 3] < 200 || b.px[j + 3] < 200) continue;
      err += Math.abs(a.px[i] - b.px[j]) + Math.abs(a.px[i + 1] - b.px[j + 1]) + Math.abs(a.px[i + 2] - b.px[j + 2]);
      n++;
    }
    const e = n ? err / n : Infinity;
    if (e < best.err) best = { dx, dy, err: e };
  }
  return best;
}

/** b を dx,dy だけ ずらして よむ（a の 座標 で b を 見る） */
function shifted(b: Img, dx: number, dy: number): Img {
  if (!dx && !dy) return b;
  const px = Buffer.alloc(W * H * 4);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const sx = x + dx, sy = y + dy;
    if (sx < 0 || sy < 0 || sx >= W || sy >= H) continue;
    b.px.copy(px, (y * W + x) * 4, (sy * W + sx) * 4, (sy * W + sx) * 4 + 4);
  }
  return { w: W, h: H, px };
}

async function main() {
  mkdirSync(OUT, { recursive: true });
  const files = readdirSync(RAW).filter((f) => /-m-[a-z]+\.jpg$/.test(f));
  const poses = [...new Set(files.map((f) => f.replace(/^emma-|-m-[a-z]+\.jpg$/g, "")))].sort();
  const boxes: Record<string, { x: number; y: number; w: number; h: number }> = {};
  const checks: Buffer[] = [];
  for (const pose of poses) {
    const origFile = [path.join(RAW, `emma-${pose}.jpg`), path.join(RUN17_RAW, `emma-${pose}.jpg`)].find(existsSync);
    const eye = EMMA_BLINK[pose];
    if (!origFile || !eye || !existsSync(path.join(SITE, `emma-${pose}.webp`))) { console.log(`- ${pose}: もとの 絵 か 目の 場所が ない`); continue; }
    const shapes = MOUTH_SHAPES.filter((m) => existsSync(path.join(RAW, `emma-${pose}-m-${m}.jpg`)));
    if (shapes.length !== MOUTH_SHAPES.length) { console.log(`- ${pose}: 口が ${shapes.length}/${MOUTH_SHAPES.length} だけ`); continue; }
    const o = await placed(origFile);
    // 目の 場所は サイトの 絵の 座標。生の 絵とは ±6 px くらい ちがう ので ひろめに
    const eyeC = eye.y + eye.h / 2, faceX = eye.x + eye.w / 2;
    const same = { x0: Math.round(faceX - 55), x1: Math.round(faceX + 55), y0: Math.round(eyeC - 30), y1: Math.round(eyeC + 18) };
    const ims: Img[] = [];
    let ux0 = Infinity, ux1 = -Infinity, uy0 = Infinity, uy1 = -Infinity;
    for (const m of shapes) {
      const raw = await placed(path.join(RAW, `emma-${pose}-m-${m}.jpg`));
      const sh = bestShift(o, raw, same, 4);
      const b = shifted(raw, sh.dx, sh.dy);
      ims.push(b);
      // 口の あたり: 目の まんなかの 22 px 下 〜 80 px 下・顔の まんなか ±32 px
      const pts: [number, number][] = [];
      for (let y = Math.round(eyeC + 22); y < eyeC + 80; y++) for (let x = Math.round(faceX - 32); x <= faceX + 32; x++) {
        const i = (y * W + x) * 4;
        if (o.px[i + 3] > 200 && diffAt(o, b, i) > 45) pts.push([x, y]);
      }
      if (pts.length < 15) throw new Error(`${pose}-${m}: 口の ちがいが 見つからない（${pts.length}）`);
      const xs = pts.map((p) => p[0]).sort((a, c) => a - c), ys = pts.map((p) => p[1]).sort((a, c) => a - c);
      const q = (a: number[], f: number) => a[Math.min(a.length - 1, Math.max(0, Math.round(f * (a.length - 1))))];
      ux0 = Math.min(ux0, q(xs, 0.01)); ux1 = Math.max(ux1, q(xs, 0.99)); uy0 = Math.min(uy0, q(ys, 0.01)); uy1 = Math.max(uy1, q(ys, 0.99));
      console.log(`  ${pose}-${m}: ずれ ${sh.dx},${sh.dy}（あわなさ ${sh.err.toFixed(1)}）・ちがう 点 ${pts.length}`);
    }
    const box = { x: ux0 - 3 - FEATHER, y: uy0 - 3 - FEATHER, w: 0, h: 0 };
    box.w = ux1 + 3 + FEATHER - box.x + 1; box.h = uy1 + 4 + FEATHER - box.y + 1;
    const s = await site(pose);
    const sh = bestShift(o, s, { x0: box.x - 30, x1: box.x + box.w + 30, y0: box.y - 40, y1: box.y + box.h + 20 }, 6);
    const at = { x: box.x + sh.dx, y: box.y + sh.dy, w: box.w, h: box.h };
    boxes[pose] = at;
    const patches: Buffer[] = [];
    for (let k = 0; k < shapes.length; k++) {
      const b = ims[k];
      const patch = Buffer.alloc(box.w * box.h * 4);
      for (let y = 0; y < box.h; y++) for (let x = 0; x < box.w; x++) {
        const i = ((box.y + y) * W + box.x + x) * 4, p = (y * box.w + x) * 4;
        const edge = Math.min(x + 1, y + 1, box.w - x, box.h - y);
        const f = Math.min(1, edge / FEATHER);
        patch[p] = b.px[i]; patch[p + 1] = b.px[i + 1]; patch[p + 2] = b.px[i + 2];
        patch[p + 3] = Math.round(Math.min(b.px[i + 3], o.px[i + 3]) * f * f * (3 - 2 * f));
      }
      const file = path.join(OUT, `emma-${pose}-${shapes[k]}.webp`);
      await sharp(patch, { raw: { width: box.w, height: box.h, channels: 4 } }).webp({ quality: 88, alphaQuality: 90, effort: 6 }).toFile(file);
      patches.push(await sharp(file).png().toBuffer());
    }
    console.log(`✔ ${pose.padEnd(11)} 口 ${at.x},${at.y} ${at.w}×${at.h}・サイトとの ずれ ${sh.dx},${sh.dy}（あわなさ ${sh.err.toFixed(1)}）`);
    if (process.argv.includes("--check")) {
      const face = { left: Math.max(0, at.x - 45), top: Math.max(0, at.y - 75), width: at.w + 90, height: at.h + 100 };
      const siteRaw = await sharp(s.px, { raw: { width: W, height: H, channels: 4 } }).png().toBuffer();
      const crop = async (buf: Buffer) => sharp(buf).extract(face).resize(face.width * 2).flatten({ background: "#2d4a3e" }).png().toBuffer();
      const tiles = [await crop(siteRaw)];
      for (const p of patches) tiles.push(await crop(await sharp(siteRaw).composite([{ input: p, left: at.x, top: at.y }]).png().toBuffer()));
      const tw = face.width * 2, th = (await sharp(tiles[0]).metadata()).height!;
      const label = Buffer.from(`<svg width="${tw * tiles.length}" height="18"><rect width="100%" height="100%" fill="#111"/><text x="4" y="13" font-size="12" fill="#fff" font-family="sans-serif">${pose}: rest | ${shapes.join(" | ")}</text></svg>`);
      checks.push(await sharp({ create: { width: tw * tiles.length, height: th + 18, channels: 3, background: "#000" } })
        .composite([{ input: label, left: 0, top: 0 }, ...tiles.map((t, i) => ({ input: t, left: i * tw, top: 18 }))]).png().toBuffer());
    }
  }
  const body = Object.entries(boxes).map(([k, v]) => `  ${/^[a-z]+$/.test(k) ? k : JSON.stringify(k)}: { x: ${v.x}, y: ${v.y}, w: ${v.w}, h: ${v.h} },`).join("\n");
  writeFileSync(MANIFEST, `// scripts/emma-mouth-patch.ts が 書く（手で 直さない）。エマ先生の 話す 口の 絵（public/art/characters/mouth/emma-<pose>-<shape>.webp）の 場所。\n// 立ち絵 470×800 の なかの px。1 つの ポーズの 口は ぜんぶ おなじ 箱。\nexport const EMMA_MOUTH_SHAPES = ${JSON.stringify(MOUTH_SHAPES)} as const;\nexport type EmmaMouthShape = (typeof EMMA_MOUTH_SHAPES)[number];\nexport const EMMA_MOUTH: Readonly<Record<string, { x: number; y: number; w: number; h: number }>> = {\n${body}\n};\n`);
  if (checks.length) {
    const metas = await Promise.all(checks.map((c) => sharp(c).metadata()));
    const cw = Math.max(...metas.map((m) => m.width!));
    let top = 0; const comps = checks.map((c, i) => { const r = { input: c, left: 0, top }; top += metas[i].height!; return r; });
    await sharp({ create: { width: cw, height: top, channels: 3, background: "#000" } }).composite(comps).jpeg({ quality: 85 }).toFile(path.join(ROOT, ".tmp", "mouth-check.jpg"));
    console.log("一覧: .tmp/mouth-check.jpg");
  }
}

main().catch((e) => { console.error(e); process.exit(1); });
