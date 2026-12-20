/**
 * 改善ループ 116（PLAN「Update Dec 20 Emma motion」B）: 3DCG の エマ先生の まばたき。
 *   .motion-art/raw/characters/emma-<pose>-blink.jpg（Gemini で「目を とじた だけ」の おなじ 絵）から 目の まわりだけ を 切りだし、
 *   public/art/characters/blink/emma-<pose>.webp（とうめいな 小さな 絵）と src/lib/art/emmaBlinkManifest.ts（470×800 の なかの 場所）を 書く。
 *
 *   npx tsx scripts/emma-blink-patch.ts            # ぜんぶ
 *   npx tsx scripts/emma-blink-patch.ts --check    # 一覧の 絵（.tmp/blink-check.jpg: もとの 顔 | とじた 目を かさねた 顔）
 *
 * しかた:
 *   1. もとの 生の 絵と -blink を scripts/final-art-process.ts と おなじ 切りぬき・置きかた で 470×800 に（どちらも おなじ 置きかたに なる）
 *   2. 2つの ちがいが いちばん おおい 行（＝目）の まわりの 帯だけ を 目の 場所に（口・まゆが すこし かわっても 入れない）
 *   3. サイトの 絵（public/art/characters/emma-<pose>.webp。run17 の 6 まいは python で 切りぬいた）と ±6 px で いちばん あう ずれを さがす
 *   4. ふちを 5 px かけて ぼかした 小さな 絵に する
 */
import { existsSync, mkdirSync, readdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";
import { cutout, load, place, type Img } from "./final-art-process";

const ROOT = process.cwd();
const RAW = path.join(ROOT, ".motion-art", "raw", "characters");
const RUN17_RAW = path.join(ROOT, ".run17-art", "raw", "characters");
const SITE = path.join(ROOT, "public", "art", "characters");
const OUT = path.join(SITE, "blink");
const MANIFEST = path.join(ROOT, "src", "lib", "art", "emmaBlinkManifest.ts");
const W = 470, H = 800;
const FEATHER = 5;

async function placed(file: string): Promise<Img> {
  const c = await place(cutout(await load(file)), W, H, 0.98, 0.97, 0.024, 0.88);
  const { data } = await c.raw().toBuffer({ resolveWithObject: true });
  return { w: W, h: H, px: data };
}
async function site(pose: string): Promise<Img> {
  const { data, info } = await sharp(path.join(SITE, `emma-${pose}.webp`)).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  return { w: info.width, h: info.height, px: data };
}
const diffAt = (a: Img, b: Img, i: number) => Math.max(Math.abs(a.px[i] - b.px[i]), Math.abs(a.px[i + 1] - b.px[i + 1]), Math.abs(a.px[i + 2] - b.px[i + 2]));

/** 目の 帯（470×800 の なか）。ちがいの おおい 行の まわり だけ */
function eyeBox(o: Img, b: Img) {
  const rows = new Array(H).fill(0);
  const pts: [number, number][] = [];
  for (let y = 0; y < H * 0.35; y++) for (let x = 0; x < W; x++) {
    const i = (y * W + x) * 4;
    if (o.px[i + 3] > 200 && diffAt(o, b, i) > 50) { rows[y]++; pts.push([x, y]); }
  }
  // 5 行の 移動平均の いちばん 大きい ところが 目の まんなか
  let yc = 0, best = -1;
  for (let y = 2; y < H * 0.35 - 2; y++) { const v = rows[y - 2] + rows[y - 1] + rows[y] + rows[y + 1] + rows[y + 2]; if (v > best) { best = v; yc = y; } }
  // まゆは 入れない（上は 目の まんなかから 9 px まで）。よこは 顔の まんなかから はなれた 点（手・かみ）を すてる
  const band0 = pts.filter(([, y]) => y >= yc - 9 && y <= yc + 10);
  if (band0.length < 20) throw new Error("目の ちがいが 見つからない");
  const mx = band0.map((p) => p[0]).sort((a, b) => a - b)[band0.length >> 1];
  const band = band0.filter(([x]) => Math.abs(x - mx) <= 42);
  const xs = band.map((p) => p[0]).sort((a, b) => a - b), ys = band.map((p) => p[1]).sort((a, b) => a - b);
  const q = (a: number[], f: number) => a[Math.min(a.length - 1, Math.max(0, Math.round(f * (a.length - 1))))];
  const x0 = q(xs, 0.01) - 4 - FEATHER, x1 = q(xs, 0.99) + 4 + FEATHER;
  const y0 = Math.max(yc - 9, q(ys, 0.01) - 2) - FEATHER, y1 = Math.min(yc + 10, q(ys, 0.99) + 3) + FEATHER;
  return { x: x0, y: y0, w: x1 - x0 + 1, h: y1 - y0 + 1, yc };
}

/** サイトの 絵と いちばん あう ずれ（目の まわりの 広い 窓で） */
function bestShift(o: Img, s: Img, box: { x: number; y: number; w: number; h: number }) {
  const wx0 = box.x - 30, wx1 = box.x + box.w + 30, wy0 = box.y - 30, wy1 = box.y + box.h + 40;
  let best = { dx: 0, dy: 0, err: Infinity };
  for (let dy = -6; dy <= 6; dy++) for (let dx = -6; dx <= 6; dx++) {
    let err = 0, n = 0;
    for (let y = wy0; y < wy1; y += 2) for (let x = wx0; x < wx1; x += 2) {
      const sx = x + dx, sy = y + dy;
      if (sx < 0 || sy < 0 || sx >= W || sy >= H) continue;
      const i = (y * W + x) * 4, j = (sy * W + sx) * 4;
      if (o.px[i + 3] < 200 || s.px[j + 3] < 200) continue;
      err += Math.abs(o.px[i] - s.px[j]) + Math.abs(o.px[i + 1] - s.px[j + 1]) + Math.abs(o.px[i + 2] - s.px[j + 2]);
      n++;
    }
    const e = n ? err / n : Infinity;
    if (e < best.err) best = { dx, dy, err: e };
  }
  return best;
}

async function main() {
  mkdirSync(OUT, { recursive: true });
  const poses = readdirSync(RAW).filter((f) => f.endsWith("-blink.jpg")).map((f) => f.replace(/^emma-|-blink\.jpg$/g, "")).sort();
  const boxes: Record<string, { x: number; y: number; w: number; h: number }> = {};
  const checks: Buffer[] = [];
  for (const pose of poses) {
    const origFile = [path.join(RAW, `emma-${pose}.jpg`), path.join(RUN17_RAW, `emma-${pose}.jpg`)].find(existsSync);
    if (!origFile || !existsSync(path.join(SITE, `emma-${pose}.webp`))) { console.log(`- ${pose}: もとの 絵が ない`); continue; }
    const o = await placed(origFile);
    const b = await placed(path.join(RAW, `emma-${pose}-blink.jpg`));
    const s = await site(pose);
    const box = eyeBox(o, b);
    const sh = bestShift(o, s, box);
    // ふちを ぼかした 目の 絵（もとの とうめいさ も かける）
    const patch = Buffer.alloc(box.w * box.h * 4);
    for (let y = 0; y < box.h; y++) for (let x = 0; x < box.w; x++) {
      const i = ((box.y + y) * W + box.x + x) * 4, k = (y * box.w + x) * 4;
      const edge = Math.min(x + 1, y + 1, box.w - x, box.h - y);
      const f = Math.min(1, edge / FEATHER);
      patch[k] = b.px[i]; patch[k + 1] = b.px[i + 1]; patch[k + 2] = b.px[i + 2];
      patch[k + 3] = Math.round(b.px[i + 3] * f * f * (3 - 2 * f));
    }
    const at = { x: box.x + sh.dx, y: box.y + sh.dy, w: box.w, h: box.h };
    await sharp(patch, { raw: { width: box.w, height: box.h, channels: 4 } }).webp({ quality: 88, alphaQuality: 90, effort: 6 }).toFile(path.join(OUT, `emma-${pose}.webp`));
    boxes[pose] = at;
    console.log(`✔ ${pose.padEnd(11)} 目 ${at.x},${at.y} ${at.w}×${at.h}・ずれ ${sh.dx},${sh.dy}（あわなさ ${sh.err.toFixed(1)}）`);
    if (process.argv.includes("--check")) {
      const face = { left: Math.max(0, at.x - 40), top: Math.max(0, at.y - 50), width: Math.min(W - Math.max(0, at.x - 40), at.w + 80), height: 130 };
      const siteRaw = await sharp(s.px, { raw: { width: W, height: H, channels: 4 } }).png().toBuffer();
      const withLid = await sharp(siteRaw).composite([{ input: path.join(OUT, `emma-${pose}.webp`), left: at.x, top: at.y }]).png().toBuffer();
      const crop = (buf: Buffer) => sharp(buf).extract(face).resize(face.width * 2).flatten({ background: "#2d4a3e" }).png().toBuffer();
      const a = await crop(siteRaw), c = await crop(withLid);
      const m = await sharp(a).metadata();
      const label = Buffer.from(`<svg width="${m.width! * 2}" height="18"><rect width="100%" height="100%" fill="#111"/><text x="4" y="13" font-size="12" fill="#fff" font-family="sans-serif">${pose}</text></svg>`);
      checks.push(await sharp({ create: { width: m.width! * 2, height: m.height! + 18, channels: 3, background: "#000" } })
        .composite([{ input: label, left: 0, top: 0 }, { input: a, left: 0, top: 18 }, { input: c, left: m.width!, top: 18 }]).png().toBuffer());
    }
  }
  const body = Object.entries(boxes).map(([k, v]) => `  ${/^[a-z]+$/.test(k) ? k : JSON.stringify(k)}: { x: ${v.x}, y: ${v.y}, w: ${v.w}, h: ${v.h} },`).join("\n");
  writeFileSync(MANIFEST, `// scripts/emma-blink-patch.ts が 書く（手で 直さない）。エマ先生の まばたきの 絵（public/art/characters/blink/emma-<pose>.webp）の 場所。\n// 立ち絵 470×800 の なかの px。\nexport const EMMA_BLINK: Readonly<Record<string, { x: number; y: number; w: number; h: number }>> = {\n${body}\n};\n`);
  if (checks.length) {
    const metas = await Promise.all(checks.map((c) => sharp(c).metadata()));
    const cw = Math.max(...metas.map((m) => m.width!)), chh = Math.max(...metas.map((m) => m.height!));
    const cols = 3, rows = Math.ceil(checks.length / cols);
    await sharp({ create: { width: cw * cols, height: chh * rows, channels: 3, background: "#000" } })
      .composite(checks.map((c, i) => ({ input: c, left: (i % cols) * cw, top: Math.floor(i / cols) * chh }))).jpeg({ quality: 85 }).toFile(path.join(ROOT, ".tmp", "blink-check.jpg"));
    console.log("一覧: .tmp/blink-check.jpg");
  }
}

main().catch((e) => { console.error(e); process.exit(1); });
