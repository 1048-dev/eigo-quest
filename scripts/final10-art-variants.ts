/**
 * FINAL 10（PLAN Work list 10）: ひくい 性能の スマホ・よわい 電波むけの 小さい 絵（sharp・Gemini は つかわない）。
 *
 *   npx tsx scripts/final10-art-variants.ts
 *
 * - public/art/monsters/sm/<id>.webp: モンスターの 256×256（図鑑・ガチャ・マップの 小さい 絵。もとは 512×512）
 * - public/art/backgrounds/bg-welcome-tall.webp: スマホ（たて長）の 画面全体の 背景。16:9 の もとの 絵の まんなかを
 *   たて長に 切りだす（拡大しない ので 800 横の 小さい 版より きれいで、かるい。上に くらい 幕が かかる）
 * - src/app/icon.png・apple-icon.png・favicon.ico: ビリモの アイコン
 * - public/icons/app-*.png: ホーム画面の アイコン（改善ループ 25・src/app/manifest.ts）
 * なんど 実行しても おなじ 結果（もとの 絵から 作りなおす）。
 */
import { mkdirSync, readdirSync, statSync, writeFileSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ART = path.resolve("public", "art");

async function main() {
  const monDir = path.join(ART, "monsters");
  const smDir = path.join(monDir, "sm");
  mkdirSync(smDir, { recursive: true });
  let before = 0, after = 0, n = 0;
  for (const f of readdirSync(monDir).filter((x) => x.endsWith(".webp"))) {
    const out = path.join(smDir, f);
    await sharp(path.join(monDir, f)).resize(256, 256, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } }).webp({ quality: 78, alphaQuality: 80, effort: 6 }).toFile(out);
    before += statSync(path.join(monDir, f)).size;
    after += statSync(out).size;
    n++;
  }
  console.log(`モンスター ${n}まい: ${Math.round(before / 1024)} KiB → ${Math.round(after / 1024)} KiB（sm）`);

  const src = path.join(ART, "backgrounds", "bg-welcome.webp");
  const meta = await sharp(src).metadata();
  const h = meta.height!;
  const w = Math.round(h * 0.56); // 9:16 くらい（たて長の スマホ）
  const out = path.join(ART, "backgrounds", "bg-welcome-tall.webp");
  await sharp(src).extract({ left: Math.round((meta.width! - w) / 2), top: 0, width: w, height: h }).webp({ quality: 62, effort: 6 }).toFile(out);
  console.log(`bg-welcome-tall: ${w}×${h}・${Math.round(statSync(out).size / 1024)} KiB（もと ${Math.round(statSync(src).size / 1024)} KiB）`);

  // アイコン（ビリモ）。前は /favicon.ico が なく、毎回 404 の ページ（約 110 KB）を よんで いた
  const birimo = path.join(ART, "characters", "birimo-happy.webp");
  const app = path.resolve("src", "app");
  const square = (size: number, pad: number) => sharp(birimo).resize(size - pad * 2, size - pad * 2, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .extend({ top: pad, bottom: pad, left: pad, right: pad, background: { r: 0, g: 0, b: 0, alpha: 0 } });
  await square(64, 0).png({ compressionLevel: 9 }).toFile(path.join(app, "icon.png"));
  // ホーム画面（iPhone）: 角が 丸く 切られる ので 夜の 色の 下地 ＋ よはく
  await sharp({ create: { width: 180, height: 180, channels: 4, background: "#0d2b2c" } })
    .composite([{ input: await square(180, 18).png().toBuffer() }]).png({ compressionLevel: 9 }).toFile(path.join(app, "apple-icon.png"));
  // 改善ループ 25: Android の ホーム画面（manifest）。maskable は まるや しずくの 形に 切られる ので まんなか 8わりに おさめる
  const icons = path.resolve("public", "icons");
  mkdirSync(icons, { recursive: true });
  for (const [name, size, pad] of [["app-192", 192, 19], ["app-512", 512, 51], ["app-maskable-512", 512, 92]] as const) {
    await sharp({ create: { width: size, height: size, channels: 4, background: "#0d2b2c" } })
      .composite([{ input: await square(size, pad).png().toBuffer() }]).png({ compressionLevel: 9, palette: true, quality: 90 }).toFile(path.join(icons, `${name}.png`));
  }
  // favicon.ico（中身は 32×32 の PNG を 1つ。古い ブラウザ・/favicon.ico を 直接 よむ もの むけ）
  const png32 = await square(32, 0).png({ compressionLevel: 9 }).toBuffer();
  const head = Buffer.alloc(22);
  head.writeUInt16LE(0, 0); head.writeUInt16LE(1, 2); head.writeUInt16LE(1, 4);
  head.writeUInt8(32, 6); head.writeUInt8(32, 7); head.writeUInt8(0, 8); head.writeUInt8(0, 9);
  head.writeUInt16LE(1, 10); head.writeUInt16LE(32, 12); head.writeUInt32LE(png32.length, 14); head.writeUInt32LE(22, 18);
  writeFileSync(path.join(app, "favicon.ico"), Buffer.concat([head, png32]));
  console.log(`アイコン: icon.png・apple-icon.png・favicon.ico（${png32.length + 22} バイト）`);
}

main().catch((e) => { console.error(e); process.exit(1); });
