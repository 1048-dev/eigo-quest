/**
 * run18: 文字なしの レリーフの 絵 ＋ アプリで 重ねる 彫った 文字（ReliefWallArt）を ならべて 見る 一覧を つくる。
 *   npx tsx scripts/run18-relief-preview.ts   → docs/run18/sheets/relief-letters.jpg
 * サーバーは いらない（SVG を その場で つくって Chromium で 写す）。マップの 大きさ（はば 96）と 大きい 版を ならべる。
 */
import { mkdirSync } from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import React, { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { chromium } from "./lib/browserLaunch";
import { ReliefWallArt } from "@/components/scene/CarvedLetters";
import type { ReliefVariant } from "@/lib/art/reliefPanels";

const ROOT = process.cwd();
const OUT = path.join(ROOT, "docs", "run18", "sheets", "relief-letters.jpg");
const SAMPLES: { glyphs: string[]; glow?: boolean }[] = [
  { glyphs: ["E", "F"] }, { glyphs: ["cat"] }, { glyphs: ["sh"], glow: true }, { glyphs: ["have"] },
  { glyphs: ["research"] }, { glyphs: ["however"], glow: true }, { glyphs: ["Q&A"] }, { glyphs: ["bas-ket"] },
];
const VARIANTS: ReliefVariant[] = ["relief-wall-a", "relief-wall-b"];

function cell(variant: ReliefVariant, glyphs: string[], glow: boolean, w: number, scale: number): string {
  const svg = renderToStaticMarkup(
    h("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: `${-w / 2 - 4} ${-w - 4} ${w + 8} ${w + 8}`, width: (w + 8) * scale, height: (w + 8) * scale }, h(ReliefWallArt, { w, variant, glyphs, glow })),
  );
  // サイトの "/art/..." は file:// では 読めない ので public/ の 絶対パスに
  const fixed = svg.replaceAll('href="/art/', `href="${pathToFileURL(path.join(ROOT, "public")).href}/art/`);
  return `<figure>${fixed}<figcaption>${variant.replace("relief-wall-", "")} · ${glyphs.join(" ")}${glow ? " · glow" : ""} · w${w}×${scale}</figcaption></figure>`;
}

async function main() {
  // tsx は tsconfig の jsx: preserve を 古い 変換（React.createElement）で 動かす ので、コンポーネントの ために React を おく
  (globalThis as { React?: typeof React }).React = React;
  const base = pathToFileURL(path.join(ROOT, "public")).href;
  const big = VARIANTS.flatMap((v) => SAMPLES.slice(0, 4).map((s) => cell(v, s.glyphs, !!s.glow, 96, 3)));
  // マップと 同じ はば 96 を、スマホ（430 で マップ 360 → 約 1.2 倍）・タブレット（約 2.4 倍）の 見え方で
  const map = VARIANTS.flatMap((v) => SAMPLES.map((s) => cell(v, s.glyphs, !!s.glow, 96, 1.2)));
  const html = `<!doctype html><html><head><base href="${base}/"><style>
    body{margin:0;padding:16px;background:linear-gradient(#0e2a24,#081814);font-family:sans-serif;color:#f2cf6a}
    h2{font-size:15px;margin:8px 0}
    .row{display:flex;flex-wrap:wrap;gap:10px;margin-bottom:12px}
    figure{margin:0;background:rgba(255,255,255,.04);border-radius:8px;padding:4px}
    figcaption{font-size:11px;text-align:center}
  </style></head><body>
    <h2>大きい 版（はば 96 × 3 倍・タブレットより 大きく）</h2><div class="row">${big.join("")}</div>
    <h2>マップと 同じ 大きさ（はば 96 × 1.2 倍 ≒ スマホ 430）</h2><div class="row">${map.join("")}</div>
  </body></html>`;
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1400, height: 900 }, deviceScaleFactor: 1 });
  // 文字列の html だと <base> の file:// が 読めない ことが ある ので 一時ファイルに 書いて ひらく
  const tmp = path.join(ROOT, ".run18-art", "relief-preview.html");
  mkdirSync(path.dirname(tmp), { recursive: true });
  const { writeFileSync } = await import("node:fs");
  writeFileSync(tmp, html);
  await page.goto(pathToFileURL(tmp).href);
  await page.waitForLoadState("load");
  await page.evaluate(() => Promise.all(Array.from(document.images).map((i) => (i.complete ? null : new Promise((r) => (i.onload = r))))));
  mkdirSync(path.dirname(OUT), { recursive: true });
  await page.screenshot({ path: OUT, fullPage: true, type: "jpeg", quality: 84 });
  await browser.close();
  console.log(`一覧: ${path.relative(ROOT, OUT)}`);
}

main().catch((e) => { console.error(e); process.exit(1); });
