/**
 * 改善ループ 33: 本番の JS に「まちがえた もんだいの れんしゅう」と 保護者ページの「挑戦中の テスト」が 入って いるか（READ ONLY）。
 *
 *   npx tsx scripts/loop33-prod.ts
 *
 * 合い言葉は ひみつファイルから 読み、cookie に するだけ（画面にも ログにも 出さない）。
 */
import { readFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { argOf } from "./lib/checkServer";
import { GATE_COOKIE, signGateCookie } from "../src/lib/siteGate";

async function main() {
  const text = readFileSync(argOf("secrets") ?? path.join(os.homedir(), "Desktop", "eigo-quest-secrets.txt"), "utf8");
  const get = (k: string) => new RegExp(`^${k}=(.*)$`, "m").exec(text)?.[1].trim().replace(/^"(.*)"$/, "$1") ?? "";
  const base = get("APP_BASE_URL").replace(/\/+$/, "");
  if (!/^https:\/\//.test(base) || !get("SITE_ACCESS_PASSWORD")) throw new Error("ひみつファイルに APP_BASE_URL と SITE_ACCESS_PASSWORD が ない");
  const headers = { cookie: `${GATE_COOKIE}=${(await signGateCookie(get("SITE_ACCESS_PASSWORD"))).value}` };
  let ng = 0;
  for (const [url, want] of [["/test/mini-1-5", ["test-practice", "practice-go-on", "practice-retry"]], ["/parent", ["stuck-test"]]] as const) {
    const page = await fetch(base + url, { headers });
    const srcs = [...new Set([...(await page.text()).matchAll(/\/_next\/static\/chunks\/[^"'\\ ]+?\.js/g)].map((m) => m[0]))];
    const js = (await Promise.all(srcs.map(async (s) => { const r = await fetch(base + s, { headers }); return r.ok ? r.text() : ""; }))).join("\n");
    const miss = want.filter((w) => !js.includes(w));
    ng += miss.length;
    console.log(`${miss.length ? "✖" : "✔"} ${url} ${page.status}・JS ${srcs.length} こ${miss.length ? `・ない: ${miss.join("・")}` : ""}`);
  }
  console.log(`CHECK-SUMMARY: loop33-prod NG ${ng}`);
  process.exitCode = ng ? 1 : 0;
}
void main();
