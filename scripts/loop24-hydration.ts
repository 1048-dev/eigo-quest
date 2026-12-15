/**
 * 改善ループ 24: hydration エラー（React #418・args HTML）の 再現。ループ 7・15・17・24 で 1回ずつ（PC が 重い とき）。
 * ループ 16・17 は JS だけ おくらせた（0/232）。#418 の args は "HTML"（字の ちがい なら "text"）なので「かな ⇄ 漢字」では ない。
 * 見たて: HTML が こまぎれに とどき、hydrate の とちゅうで use(params) などが まつ（suspend）→ やりなおしで ずれる。
 * → 中継（proxy）で HTML を ばらばらの ところで 切り、すこしずつ おくる（よわい 電波・おそい サーバーと おなじ）。
 *
 *   npx tsx scripts/loop24-hydration.ts [--rounds 40] [--paths /lesson/1108,/map] [--gap 60] [--tabs 3]
 */
import { createServer, request as httpRequest } from "node:http";
import { chromium, LAUNCH_OPTS } from "./lib/browserLaunch";
import { argOf, ensureServer } from "./lib/checkServer";
import { FAKE_MEDIA } from "./lib/e2eRobot";

const ROUNDS = Number(argOf("rounds", "40"));
const GAP = Number(argOf("gap", "60"));
const TABS = Number(argOf("tabs", "3"));
const PATHS = argOf("paths", "/lesson/1108,/test/mini-1-5,/recap/1,/login,/map")!.split(",");
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

async function main() {
  Object.assign(process.env, { SITE_ACCESS_PASSWORD: "", BLOB_READ_WRITE_TOKEN: "", ANTHROPIC_API_KEY: "", E2E: "0" });
  const server = await ensureServer(3476, "loop24-hydration");
  const target = new URL(server.base);
  const proxy = createServer((req, res) => {
    const up = httpRequest({ host: target.hostname, port: target.port, path: req.url, method: req.method, headers: { ...req.headers, "accept-encoding": "identity" } }, (r) => {
      const html = (r.headers["content-type"] ?? "").includes("text/html") && req.headers["sec-fetch-dest"] === "document";
      const headers = { ...r.headers };
      if (html) delete headers["content-length"];
      res.writeHead(r.statusCode ?? 502, headers);
      if (!html) { r.pipe(res); return; }
      const parts: Buffer[] = [];
      r.on("data", (b: Buffer) => parts.push(b));
      r.on("end", async () => {
        const all = Buffer.concat(parts);
        // 切る ところ: ランダム ＋ flight（self.__next_f）の <script> の すぐ 前後
        const s = all.toString("latin1");
        const marks = [...s.matchAll(/<script>self\.__next_f/g)].map((m) => m.index!);
        const cuts = [...new Set([...marks, ...Array.from({ length: 4 }, () => Math.floor(Math.random() * all.length))])].sort((a, b) => a - b);
        let at = 0;
        for (const c of [...cuts, all.length]) {
          if (c > at) { res.write(all.subarray(at, c)); at = c; await sleep(Math.random() * GAP); }
        }
        res.end();
      });
    });
    up.on("error", () => { res.writeHead(502); res.end(); });
    req.pipe(up);
  });
  await new Promise<void>((ok) => proxy.listen(0, "127.0.0.1", ok));
  const base = `http://localhost:${(proxy.address() as { port: number }).port}`.replace("localhost", "127.0.0.1");
  const browser = await chromium.launch(LAUNCH_OPTS);
  const hits: Record<string, { loads: number; errors: string[] }> = {};
  try {
    for (const p of PATHS) {
      const r = (hits[p] = { loads: 0, errors: [] as string[] });
      await Promise.all(Array.from({ length: TABS }, async () => {
        const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, locale: "ja-JP" });
        await ctx.addInitScript({ content: FAKE_MEDIA });
        const page = await ctx.newPage();
        const cdp = await ctx.newCDPSession(page);
        await cdp.send("Emulation.setCPUThrottlingRate", { rate: 3 });
        page.on("pageerror", (e) => r.errors.push(e.message.slice(0, 110)));
        for (let i = 0; i < Math.ceil(ROUNDS / TABS); i++) {
          await page.goto(base + p, { waitUntil: "load", timeout: 90_000 }).catch((e: Error) => r.errors.push(`goto: ${e.message.split("\n")[0]}`));
          await page.waitForTimeout(700);
          r.loads++;
        }
        await ctx.close();
      }));
      const n418 = r.errors.filter((e) => /#418|Hydration/.test(e)).length;
      console.log(`  ${p}: #418 ${n418}/${r.loads}${r.errors.length > n418 ? `・ほか ${r.errors.filter((e) => !/#418|Hydration/.test(e))[0]}` : ""}`);
    }
  } finally {
    await browser.close();
    proxy.close(); proxy.closeAllConnections();
    await server.stop();
  }
  const total = Object.values(hits).reduce((a, r) => a + r.loads, 0);
  const bad = Object.values(hits).reduce((a, r) => a + r.errors.filter((e) => /#418|Hydration/.test(e)).length, 0);
  console.log(`CHECK-SUMMARY: #418 ${bad}/${total}`);
}
main().then(() => process.exit(0), (e) => { console.error(e); process.exit(1); });
