/**
 * 改善ループ 28: 本番の JS に あたらしい 問いかた（まんなかの おと・おわりの つづり）が 入って いるか（READ ONLY）。
 *
 *   npx tsx scripts/loop28-prod-questions.ts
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
  const page = await fetch(`${base}/lesson/31`, { headers });
  const srcs = [...new Set([...(await page.text()).matchAll(/\/_next\/static\/chunks\/[^"'\\ ]+?\.js/g)].map((m) => m[0]))];
  const load = async (list: string[]) => (await Promise.all(list.map(async (s) => { const r = await fetch(base + s, { headers }); return r.ok ? r.text() : ""; }))).join("\n");
  const first = await load(srcs);
  // 問題を つくる JS は あとから よむ（ページの HTML には ない）→ webpack の 一覧（番号:"hash"）から
  const lazy = [...new Set([
    ...[...first.matchAll(/\b(\d+):"([0-9a-f]{16})"/g)].map((m) => `/_next/static/chunks/${m[1]}.${m[2]}.js`),
    ...[...first.matchAll(/"(static\/chunks\/\d+-[0-9a-f]{16}\.js)"/g)].map((m) => `/_next/${m[1]}`),
  ])];
  console.log(`あとから よむ JS ${lazy.length} こ`);
  const js = `${first}\n${await load(lazy)}`;
  // ループ 29: おわりの ことば・まとまり、🔊 の おてほん。ループ 30: つよく いう ことば（ワールド26）・🔊 ヒント
  const want = ["まんなかの おとは どれ？", "おわりの つづりは どれ？", "おわりの ことばは どれ？", "おわりの まとまりは どれ？", "watches washes", "この いみに なるのは、どの ことばを つよく いう とき？", "ヒントを きく", /* ループ 34: 絵と 日本語の きまり */ "passport,passport control", "すごくいい", /* ループ 35 */ "emergency kit=", "リハーサル"];
  // minify で 日本語が \uXXXX に なる ことも ある
  const esc = (s: string) => [...s].map((c) => (c.charCodeAt(0) > 126 ? `\\u${c.charCodeAt(0).toString(16).padStart(4, "0")}` : c)).join("");
  const ok = want.filter((w) => js.includes(w) || js.toLowerCase().includes(esc(w)));
  console.log(`/lesson/31 ${page.status}・JS ${srcs.length} こ・${want.map((w) => `${ok.includes(w) ? "✔" : "✖"} ${w}`).join("・")}`);
  console.log(`CHECK-SUMMARY: ${ok.length}/${want.length}`);
  process.exitCode = ok.length === want.length ? 0 : 1;
}
void main();
