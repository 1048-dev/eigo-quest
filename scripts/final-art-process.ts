/**
 * FINAL 6（PLAN Work list 6）: Gemini で つくりなおした 人物の 絵（.final-art/raw/characters/*.jpg）を サイト用に する。
 *   scripts/art-process.py（rembg）と おなじ 置きかた・大きさで public/art/characters/*.webp を 上書きする（Node と sharp だけ）。
 *
 *   npx tsx scripts/final-art-process.ts            # 切りぬき → 置く → WebP → 一覧（docs/final/art/*.jpg）
 *   npx tsx scripts/final-art-process.ts --sheets   # 一覧だけ
 *
 * 切りぬき: 白い（または うすい 灰色の）背景の 絵なので、ふちから つながった「背景に ちかい 色」を 消す。
 *   背景との 色の ちがい d が 小さい ほど 透明に（ふわふわの 毛・光の にじみ・足もとの 影は 半とうめいに のこる）、
 *   のこった 色は 背景の 色を 引いて もどす（白い ふちどりが 出ない）。体の 中の 白（目・おなか・ブラウス）は ふちと つながらないので 消えない。
 * まえの 絵は .final-art/before/ に のこす（くらべる 一覧に つかう）。
 * run17 の 生の 絵（.run17-art/raw/characters/）も あたらしい 絵に おきかえる（あとで art-process.py を うごかしても もどらない）。
 */
import { copyFileSync, existsSync, mkdirSync, readdirSync, renameSync, rmSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
/** --motion: PLAN「Update Dec 20 Emma motion」の あたらしい ポーズ（.motion-art/raw/characters）。run17 の 生の 絵は さわらない */
const MOTION = process.argv.includes("--motion");
const RAW = path.join(ROOT, MOTION ? ".motion-art" : ".final-art", "raw", "characters");
/** --only <正規表現>: その 絵だけ */
const ONLY = process.argv.includes("--only") ? new RegExp(process.argv[process.argv.indexOf("--only") + 1]) : null;
const BEFORE = path.join(ROOT, ".final-art", "before");
const OUT = path.join(ROOT, "public", "art", "characters");
const SHEETS = path.join(ROOT, "docs", "final", "art");
const RUN17_RAW = path.join(ROOT, ".run17-art", "raw", "characters");
const RUN17_CUT = path.join(ROOT, ".run17-art", "cut", "characters");
const RUN17_REJECTS = path.join(ROOT, ".run17-art", "rejects");
const HUMANS = new Set(["haru", "riko", "kiko", "emma"]);

export interface Img { w: number; h: number; px: Buffer } // RGBA

export async function load(file: string): Promise<Img> {
  const { data, info } = await sharp(file).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  return { w: info.width, h: info.height, px: data };
}

/** ふちの ピクセルの 中央値 = 背景の 色 */
function borderColor(im: Img): [number, number, number] {
  const ch: number[][] = [[], [], []];
  const add = (x: number, y: number) => { const i = (y * im.w + x) * 4; for (let c = 0; c < 3; c++) ch[c].push(im.px[i + c]); };
  for (let x = 0; x < im.w; x += 2) { add(x, 0); add(x, im.h - 1); }
  for (let y = 0; y < im.h; y += 2) { add(0, y); add(im.w - 1, y); }
  return ch.map((v) => v.sort((a, b) => a - b)[v.length >> 1]) as [number, number, number];
}

/** 正方形の 最大／最小フィルター（2値・r ピクセル・たて よこ 別々に） */
function morph(m: Uint8Array, w: number, h: number, r: number, dilate: boolean): Uint8Array {
  const hit = dilate ? 1 : 0;
  const tmp = new Uint8Array(m.length), out = new Uint8Array(m.length);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    let v = 1 - hit;
    for (let k = Math.max(0, x - r); k <= Math.min(w - 1, x + r); k++) if (m[y * w + k] === hit) { v = hit; break; }
    tmp[y * w + x] = v;
  }
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    let v = 1 - hit;
    for (let k = Math.max(0, y - r); k <= Math.min(h - 1, y + r); k++) if (tmp[k * w + x] === hit) { v = hit; break; }
    out[y * w + x] = v;
  }
  return out;
}
/** クロージング（ふくらませて から ちぢめる＝ほそい すきまを とじる） */
const close = (m: Uint8Array, w: number, h: number, r: number) => morph(morph(m, w, h, r, true), w, h, r, false);

type Pt = readonly [number, number];
/**
 * 改善ループ 121: 白い 背景と おなじ 色の もの（本の ページ・ブラウス）が 背景と いっしょに きえる 絵は、消さない ところを 生の 絵の px で かく。
 * emma-book は 本の ページと むねの ブラウスが とうめいに なり、太陽が ういて いた。
 */
const PROTECT: Readonly<Record<string, readonly (readonly Pt[])[]>> = {
  "emma-book": [[[425, 366], [430, 363], [527, 361], [548, 357], [642, 349], [666, 505], [551, 526], [442, 526]], [[424, 300], [480, 300], [500, 366], [430, 366]]],
  // 改善ループ 126: しろい ボード・しろい カード（すけて いた）
  "emma-writing": [[[558, 362], [716, 376], [666, 562], [507, 541]]],
  "emma-picture_card": [[[524, 267], [725, 292], [700, 546], [501, 535]]],
};
const inside = (poly: readonly Pt[], x: number, y: number) => {
  let hit = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i], [xj, yj] = poly[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) hit = !hit;
  }
  return hit;
};
/** 生の 絵の ファイル名から 切りぬく（エマ先生: 消さない ところ ＋ 足や うでの あいだの 白も 消す） */
export async function cutoutFile(file: string): Promise<Img> {
  const key = path.basename(file, ".jpg").replace(/-(blink|m-[a-z]+)$/, "");
  return cutout(await load(file), 8, 52, { protect: PROTECT[key], gaps: key.startsWith("emma-") });
}

/** 背景を 消す（ふちから つながった ところ だけ。gaps: 体に かこまれた 背景の 白＝足の あいだ・うでと こしの あいだ も） */
export function cutout(im: Img, lo = 8, hi = 52, opt: { protect?: readonly (readonly Pt[])[]; gaps?: boolean } = {}): Img {
  const bg = borderColor(im);
  const n = im.w * im.h;
  const d = new Uint8Array(n);
  for (let p = 0; p < n; p++) {
    const i = p * 4;
    d[p] = Math.max(Math.abs(im.px[i] - bg[0]), Math.abs(im.px[i + 1] - bg[1]), Math.abs(im.px[i + 2] - bg[2]));
  }
  // 足もとの 影（背景より くらい・色みが ない・あかるい）。おなかの クリーム色（色み 40 くらい）は ふくまない
  const shadowLike = (p: number) => {
    const i = p * 4, r = im.px[i], g = im.px[i + 1], b = im.px[i + 2];
    return r <= bg[0] + 2 && g <= bg[1] + 2 && b <= bg[2] + 2 && Math.max(r, g, b) - Math.min(r, g, b) < 30 && Math.min(r, g, b) > 120;
  };
  const cand = new Uint8Array(n);
  for (let p = 0; p < n; p++) cand[p] = d[p] < hi || shadowLike(p) ? 1 : 0;
  const keep = new Uint8Array(n);
  for (const poly of opt.protect ?? []) for (let p = 0; p < n; p++) if (inside(poly, p % im.w, (p / im.w) | 0)) { keep[p] = 1; cand[p] = 0; }
  // 体の すきまを 4px とじる（光る 星の まんなかの 白に 背景が もれこまない ように）
  const obj = close(Uint8Array.from(cand, (v) => 1 - v), im.w, im.h, 4);
  // ふちから「とじた 体」の そとを つたって つながる ところ
  const region = new Uint8Array(n);
  const stack: number[] = [];
  const push = (p: number) => { if (!region[p] && cand[p] && !obj[p]) { region[p] = 1; stack.push(p); } };
  for (let x = 0; x < im.w; x++) { push(x); push((im.h - 1) * im.w + x); }
  for (let y = 0; y < im.h; y++) { push(y * im.w); push(y * im.w + im.w - 1); }
  while (stack.length) {
    const p = stack.pop()!;
    const x = p % im.w, y = (p / im.w) | 0;
    if (x > 0) push(p - 1);
    if (x < im.w - 1) push(p + 1);
    if (y > 0) push(p - im.w);
    if (y < im.h - 1) push(p + im.w);
  }
  // 体に かこまれた 背景: 背景と ほとんど おなじ 白（ちがい 10 いか）が 60 px いじょう つづく かたまり。ブラウス・歯・目は これより くらいか 小さい。
  // ふちの まざった 色も けす ように 4 px だけ ひろげる
  const gap = new Uint8Array(n);
  if (opt.gaps) {
    const seenGap = new Uint8Array(n);
    for (let s = 0; s < n; s++) {
      if (seenGap[s] || region[s] || keep[s] || d[s] > 10) continue;
      const st = [s], got: number[] = [];
      seenGap[s] = 1;
      while (st.length) {
        const p = st.pop()!; got.push(p);
        const x = p % im.w;
        for (const q of [x > 0 ? p - 1 : -1, x < im.w - 1 ? p + 1 : -1, p - im.w, p + im.w]) if (q >= 0 && q < n && !seenGap[q] && !region[q] && !keep[q] && d[q] <= 10) { seenGap[q] = 1; st.push(q); }
      }
      if (got.length < 60) continue;
      let edge = got;
      for (const p of got) gap[p] = 1;
      for (let r = 0; r < 4; r++) {
        const next: number[] = [];
        for (const p of edge) for (const q of [p - 1, p + 1, p - im.w, p + im.w]) if (q >= 0 && q < n && !gap[q] && !region[q] && !keep[q] && d[q] < hi * 3) { gap[q] = 1; next.push(q); }
        edge = next;
      }
      console.log(`   かこまれた 背景を けした: ${got.length} px @${s % im.w},${(s / im.w) | 0}`);
    }
  }
  const out = Buffer.from(im.px);
  for (let p = 0; p < n; p++) {
    if (gap[p]) region[p] = 1;
    if (!region[p]) continue;
    const i = p * 4;
    // 足もとの 影は けす（run17 の 絵にも 影は ない＝どの 画面の 色でも よごれに 見えない）
    if (shadowLike(p)) { out[i + 3] = 0; continue; }
    const a = Math.max(0, Math.min(1, (d[p] - lo) / (hi - lo)));
    const s = a * a * (3 - 2 * a); // なめらかに
    if (s < 0.04) { out[i + 3] = 0; continue; }
    for (let c = 0; c < 3; c++) out[i + c] = Math.max(0, Math.min(255, Math.round(bg[c] + (im.px[i + c] - bg[c]) / s)));
    out[i + 3] = Math.round(s * 255);
  }
  // 体に かこまれた 小さな あな（光る 星の まんなかの 白など）は もとに もどす。
  // ふちから 透明（a < 20）を つたって とどかない かたまりで、面積が 絵の 0.06% より 小さい もの だけ（うでと 体の すきまは のこる）
  const seen = new Uint8Array(n);
  const flood = (start: number, mark: number) => {
    const st = [start]; const got: number[] = [];
    seen[start] = mark;
    while (st.length) {
      const p = st.pop()!; got.push(p);
      const x = p % im.w, y = (p / im.w) | 0;
      for (const q of [x > 0 ? p - 1 : -1, x < im.w - 1 ? p + 1 : -1, y > 0 ? p - im.w : -1, y < im.h - 1 ? p + im.w : -1]) {
        if (q >= 0 && !seen[q] && out[q * 4 + 3] < 20) { seen[q] = mark; st.push(q); }
      }
    }
    return got;
  };
  const border = [...Array(im.w).keys()].flatMap((x) => [x, (im.h - 1) * im.w + x]).concat([...Array(im.h).keys()].flatMap((y) => [y * im.w, y * im.w + im.w - 1]));
  for (const p of border) if (!seen[p] && out[p * 4 + 3] < 20) flood(p, 1);
  let restored = 0;
  for (let p = 0; p < n; p++) {
    if (seen[p] || out[p * 4 + 3] >= 20) continue;
    const hole = flood(p, 2);
    if (hole.length > n * 0.0006 || hole.some((q) => gap[q])) continue;
    for (const q of hole) { for (let c = 0; c < 4; c++) out[q * 4 + c] = im.px[q * 4 + c]; out[q * 4 + 3] = 255; }
    restored += hole.length;
  }
  if (restored) console.log(`   かこまれた あなを もどした: ${restored} px`);
  return { w: im.w, h: im.h, px: out };
}

/** うすい もや（a ≤ 24）を 無視した 外わく */
function bbox(im: Img, th = 24) {
  let x0 = im.w, y0 = im.h, x1 = -1, y1 = -1;
  for (let y = 0; y < im.h; y++) for (let x = 0; x < im.w; x++) {
    if (im.px[(y * im.w + x) * 4 + 3] > th) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
  }
  return { x0, y0, w: x1 - x0 + 1, h: y1 - y0 + 1 };
}

/** 頭の てっぺん（art-process.py の head_top と おなじ: つながった 不透明の はばが 高さの 11% を こえる 最初の 行） */
function headTop(im: Img, box: { x0: number; y0: number; w: number; h: number }): number {
  const need = 0.11 * box.h;
  for (let y = 0; y < box.h; y++) {
    let run = 0, best = 0;
    for (let x = 0; x < box.w; x++) {
      if (im.px[((y + box.y0) * im.w + x + box.x0) * 4 + 3] > 128) { run++; if (run > best) best = run; } else run = 0;
    }
    if (best >= need) return y;
  }
  return 0;
}

/** art-process.py の place と おなじ: 余白を 切り、cw×ch に おさめて 下を そろえ 横まんなか */
export async function place(im: Img, cw: number, ch: number, boxW: number, boxH: number, bottom: number, body?: number): Promise<sharp.Sharp> {
  const b = bbox(im);
  let s = Math.min((cw * boxW) / b.w, (ch * boxH) / b.h);
  if (body !== undefined) s = Math.min(s, (ch * body) / Math.max(1, b.h - headTop(im, b)));
  const w = Math.max(1, Math.round(b.w * s)), h = Math.max(1, Math.round(b.h * s));
  const piece = await sharp(im.px, { raw: { width: im.w, height: im.h, channels: 4 } })
    .extract({ left: b.x0, top: b.y0, width: b.w, height: b.h })
    .resize(w, h, { kernel: "lanczos3" })
    .png()
    .toBuffer();
  return sharp({ create: { width: cw, height: ch, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
    .composite([{ input: piece, left: Math.floor((cw - w) / 2), top: Math.round(ch * (1 - bottom)) - h }]);
}

async function processAll(): Promise<string[]> {
  // -blink（目を とじた 絵）は scripts/emma-blink-patch.ts が 目の まわりだけ つかう
  // 改善ループ 117: -m-<shape>（口）は scripts/emma-mouth-patch.ts・mouthcard-（フォニックスの 口の カード）は scripts/mouth-card-process.ts
  const files = readdirSync(RAW).filter((f) => f.endsWith(".jpg") && !/\.c\d\.jpg$/.test(f) && !f.endsWith("-blink.jpg") && !/-m-[a-z]+\.jpg$/.test(f) && !f.startsWith("mouthcard-") && !f.startsWith("mc3d-")).sort(); // 改善ループ 126: mc3d- も 口の カード
  mkdirSync(BEFORE, { recursive: true });
  const done: string[] = [];
  for (const f of files) {
    const key = f.replace(/\.jpg$/, "");
    const who = key.split("-")[0];
    const dst = path.join(OUT, `${key}.webp`);
    if (existsSync(dst) && !existsSync(path.join(BEFORE, `${key}.webp`))) copyFileSync(dst, path.join(BEFORE, `${key}.webp`));
    if (ONLY && !ONLY.test(key)) continue;
    const cut = await cutoutFile(path.join(RAW, f));
    const canvas = HUMANS.has(who)
      ? await place(cut, 470, 800, 0.98, 0.97, 0.024, 0.88)
      : await place(cut, 512, 512, 0.94, 0.94, 0.02);
    // ほぼ 透明は 0 に（art-process.py の clean_alpha）
    const { data, info } = await canvas.raw().toBuffer({ resolveWithObject: true });
    for (let i = 3; i < data.length; i += 4) if (data[i] < 10) data[i] = 0;
    await sharp(data, { raw: { width: info.width, height: info.height, channels: 4 } }).webp({ quality: 82, alphaQuality: 90, effort: 6 }).toFile(dst);
    done.push(key);
    console.log(`✔ ${key}.webp`);
    // run17 の 生の 絵も おきかえる（まえの 絵は rejects へ・切りぬきの キャッシュは けす）
    if (MOTION) continue;
    const old = path.join(RUN17_RAW, f);
    if (existsSync(old)) {
      mkdirSync(RUN17_REJECTS, { recursive: true });
      const keep = path.join(RUN17_REJECTS, `${key}.before-final6.jpg`);
      if (!existsSync(keep)) renameSync(old, keep);
    }
    copyFileSync(path.join(RAW, f), old);
    rmSync(path.join(RUN17_CUT, `${key}.png`), { force: true });
  }
  return done;
}

/** 一覧: こい 緑の タイルに 絵を ならべる（切りぬきの ふちも 見える）。rows は [見出し, ファイル][] の 行 */
async function sheet(rows: { label: string; files: string[] }[], dst: string, cell: [number, number]) {
  const [cw, chh] = cell;
  const cols = Math.max(...rows.map((r) => r.files.length));
  const lh = 26;
  const W = cols * cw, H = rows.length * (chh + lh);
  const comps: sharp.OverlayOptions[] = [];
  const labels: string[] = [];
  for (const [r, row] of rows.entries()) {
    const y = r * (chh + lh);
    labels.push(`<text x="8" y="${y + 19}" font-family="Segoe UI, Arial" font-size="16" font-weight="700" fill="#f2cf6a">${row.label}</text>`);
    for (const [c, f] of row.files.entries()) {
      if (!existsSync(f)) continue;
      const tile = await sharp({ create: { width: cw - 6, height: chh - 6, channels: 4, background: c % 2 ? "#3a2f5c" : "#1e4a42" } })
        .composite([{ input: await sharp(f).resize(cw - 14, chh - 14, { fit: "inside" }).png().toBuffer(), gravity: "center" }])
        .png().toBuffer();
      comps.push({ input: tile, left: c * cw + 3, top: y + lh + 3 });
      labels.push(`<text x="${c * cw + 8}" y="${y + lh + chh - 10}" font-family="Segoe UI, Arial" font-size="13" fill="#fff">${path.basename(f, ".webp")}</text>`);
    }
  }
  comps.push({ input: Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">${labels.join("")}</svg>`), left: 0, top: 0 });
  mkdirSync(path.dirname(dst), { recursive: true });
  await sharp({ create: { width: W, height: H, channels: 3, background: "#10221f" } }).composite(comps).jpeg({ quality: 84 }).toFile(dst);
  console.log(`一覧: ${path.relative(ROOT, dst)}`);
}

async function sheets() {
  const moods = ["happy", "excited", "worried", "sleepy", "cheer"];
  await sheet([
    { label: "まえ（run17）: ひよこに 見えた ビリモ", files: moods.map((m) => path.join(BEFORE, `birimo-${m}.webp`)) },
    { label: "あと（FINAL 6）: まんまるの ビリモ", files: moods.map((m) => path.join(OUT, `birimo-${m}.webp`)) },
  ], path.join(SHEETS, "birimo-before-after.jpg"), [200, 200]);
  await sheet([
    { label: "エマせんせいの nod: まえ（サムズアップ） → あと（うなずく）", files: [path.join(BEFORE, "emma-nod.webp"), path.join(OUT, "emma-nod.webp"), path.join(OUT, "emma-idle.webp"), path.join(OUT, "emma-clap.webp")] },
  ], path.join(SHEETS, "emma-nod-before-after.jpg"), [200, 340]);
  const all = readdirSync(OUT).filter((f) => f.endsWith(".webp")).sort().map((f) => path.join(OUT, f));
  await sheet([
    { label: "人物（public/art/characters）", files: all.filter((f) => !path.basename(f).startsWith("birimo")).slice(0, 10) },
    { label: "", files: all.filter((f) => !path.basename(f).startsWith("birimo")).slice(10) },
    { label: "ビリモ", files: all.filter((f) => path.basename(f).startsWith("birimo")) },
  ], path.join(SHEETS, "characters-all.jpg"), [150, 240]);
}

async function main() {
  if (!process.argv.includes("--sheets")) await processAll();
  if (MOTION) return;
  await sheets();
}

// scripts/emma-blink-patch.ts が load・cutout・place を つかう（import した ときは うごかない）
if (/final-art-process\.ts$/.test(process.argv[1] ?? "")) main().catch((e) => { console.error(e); process.exit(1); });
