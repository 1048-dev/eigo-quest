/**
 * 改善ループ 19: よわい 電波（3G）の スマホで、エマ先生の ほんものの 声（mp3）が どれだけ とどくか。
 * L1〜L1098 は ほんものの 声が そろった ので、こんどは「とどく まで の 時間」と「とちゅうで 機械の 声に もどらないか」。
 *
 *   npx next build && npx tsx scripts/loop19-slownet.ts [--net slow3g,fast3g] [--secs 75] [--lesson 1]
 *
 * 1 回ごとに: あたらしい 子（ログイン）→ マップ（3秒）→ レッスンを ひらく → 「はじめる」→ --secs 秒 きく。
 *   はかる もの: 1つめの mp3 まで の 時間・その 前の ブラウザの 声・きいた あいだの mp3 と ブラウザの 声の 数・
 *   セグメントの あいだの「むおん」の いちばん ながい もの・/tts/index.txt の 大きさ（ネットワークで うけとった バイト）。
 * ネットワークは CDP の Network.emulateNetworkConditions（Chrome の「Slow 3G」「Fast 3G」と おなじ 数）。
 */
import { PrismaClient } from "@prisma/client";
import { chromium } from "./lib/browserLaunch";
import { hashSecret } from "@/lib/auth/password";
import { FAKE_MEDIA, callLog } from "./lib/e2eRobot";
import { argOf, ensureServer } from "./lib/checkServer";

const NETS: Record<string, { latency: number; downloadThroughput: number; uploadThroughput: number }> = {
  slow3g: { latency: 400 * 5, downloadThroughput: ((500 * 1000) / 8) * 0.8, uploadThroughput: ((500 * 1000) / 8) * 0.8 },
  fast3g: { latency: 150 * 3.75, downloadThroughput: ((1.6 * 1000 * 1000) / 8) * 0.9, uploadThroughput: ((750 * 1000) / 8) * 0.9 },
  wifi: { latency: 20, downloadThroughput: (20 * 1000 * 1000) / 8, uploadThroughput: (10 * 1000 * 1000) / 8 },
};
const nets = (argOf("net") ?? "fast3g,slow3g").split(",").filter((n) => NETS[n]);
const SECS = Number(argOf("secs", "75"));
const LESSON = Number(argOf("lesson", "1"));
const day = (off: number) => new Date(Date.now() + off * 86_400_000).toLocaleDateString("sv-SE", { timeZone: "Asia/Tokyo" });
const PLAYS = "(() => { const p = HTMLMediaElement.prototype.play; window.__plays = []; HTMLMediaElement.prototype.play = function () { window.__plays.push({ src: String(this.src), t: performance.now() }); const el = this; if (!el.__eqEnd) { el.__eqEnd = 1; el.addEventListener('ended', () => window.__plays.push({ src: 'END', t: performance.now() })); el.addEventListener('playing', () => window.__plays.push({ src: 'SOUND ' + String(el.src), t: performance.now() })); } return p.apply(this, arguments); }; const s = window.speechSynthesis; if (s) { const sp = s.speak.bind(s); window.__speak = []; s.speak = function (u) { window.__speak.push({ text: String(u.text).slice(0, 40), t: performance.now() }); return sp(u); }; } })()";

async function main() {
  const server = await ensureServer(3724, "loop19n");
  const db = new PrismaClient({ datasources: { db: { url: server.db! } } });
  const browser = await chromium.launch({ args: ["--autoplay-policy=no-user-gesture-required"] });
  const out: string[] = [];
  let bad = 0;
  try {
    const email = `loop19n-${Date.now()}@example.com`;
    const password = "loop19n-pass-1234";
    const parent = await db.parent.create({ data: { email, passwordHash: await hashSecret(password), pinHash: await hashSecret("2468"), settings: {} } });
    for (const net of nets) {
      const child = await db.user.create({ data: { parentId: parent.id, nickname: "ハナ", schoolGrade: 1, friendCode: `VN-${Date.now() % 100000}`, coins: 0 } });
      if (LESSON > 1) {
        await db.lessonProgress.createMany({ data: Array.from({ length: LESSON - 1 }, (_, i) => ({ userId: child.id, lessonNo: i + 1, status: "COMPLETED" as const, completedAt: new Date(Date.now() - 36 * 3600_000), completedOn: day(-1), quizScore: 1, speedListeningBest: 1 })) });
      }
      const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, locale: "ja-JP", timezoneId: "Asia/Tokyo" });
      await ctx.addInitScript({ content: FAKE_MEDIA });
      await ctx.addInitScript({ content: PLAYS });
      const page = await ctx.newPage();
      let indexBytes = 0;
      let mp3Bytes = 0;
      let mp3n = 0;
      const cdp = await ctx.newCDPSession(page);
      await cdp.send("Network.enable");
      const urls = new Map<string, string>();
      /** index.txt と mp3 の はじめ・おわり（CDP の 単調時計・秒）。「はじめる」を おした 時刻も おなじ 時計で（clickAt） */
      const timing: { id: string; kind: "index" | "mp3"; start: number; end?: number }[] = [];
      let lastTs = 0;
      cdp.on("Network.requestWillBeSent", (e: { requestId: string; request: { url: string }; timestamp: number }) => {
        urls.set(e.requestId, e.request.url);
        lastTs = Math.max(lastTs, e.timestamp);
        const kind = e.request.url.includes("/tts/index.txt") ? "index" : e.request.url.includes(".mp3") ? "mp3" : null;
        if (kind) timing.push({ id: e.requestId, kind, start: e.timestamp });
      });
      cdp.on("Network.loadingFinished", (e: { requestId: string; encodedDataLength: number; timestamp: number }) => {
        lastTs = Math.max(lastTs, e.timestamp);
        const tm = timing.find((x) => x.id === e.requestId);
        if (tm) tm.end = e.timestamp;
        const u = urls.get(e.requestId) ?? "";
        if (u.includes("/tts/index.txt")) indexBytes += e.encodedDataLength;
        if (u.includes(".mp3")) { mp3Bytes += e.encodedDataLength; mp3n++; }
      });
      try {
        await page.goto(`${server.base}/welcome`, { waitUntil: "domcontentloaded" });
        const post = (u: string, b: unknown) => page.evaluate(async ([a, x]) => (await fetch(a as string, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(x) })).status, [u, b] as const);
        await post("/api/auth/login", { email, password });
        await post(`/api/children/${child.id}/select`, {});
        // ここから よわい 電波（ログインは ふつうに）。キャッシュも なし（はじめて ひらく スマホ）
        await cdp.send("Network.setCacheDisabled", { cacheDisabled: false });
        await cdp.send("Network.emulateNetworkConditions", { offline: false, ...NETS[net] });
        const tMap = Date.now();
        await page.goto(`${server.base}/map`, { waitUntil: "domcontentloaded", timeout: 180_000 });
        await page.getByText(/きょうの クエスト/).first().waitFor({ timeout: 180_000 }).catch(() => undefined);
        const mapSec = (Date.now() - tMap) / 1000;
        await page.waitForTimeout(3000);
        const tLesson = Date.now();
        // 子どもと おなじ: マップの リンクを おす（ページを よみなおさない ので、さきに よみはじめた 目じるしが のこる）
        const viaLink = await page.locator(`a[href="/lesson/${LESSON}"]`).first().click({ timeout: 30_000 }).then(() => true, () => false);
        if (!viaLink) await page.goto(`${server.base}/lesson/${LESSON}`, { waitUntil: "domcontentloaded", timeout: 180_000 });
        await page.getByTestId("teacher-start").waitFor({ timeout: 180_000 });
        const lessonSec = (Date.now() - tLesson) / 1000;
        // おす 直前に 小さい よみこみを 1つ して、CDP の 時計で「おした 時刻」を とる（t0 は その あと。ループ 19 の はじめは
        // t0 を この よみこみの 前に とって いて、3G の 待ち〈1.5〜4秒〉が「はじめる → 声」に まざって いた）
        await page.evaluate("fetch('/api/health').catch(() => 0)");
        await page.waitForTimeout(300);
        const clickAt = lastTs;
        const t0 = (await page.evaluate("performance.now()")) as number;
        await page.getByTestId("teacher-start").click();
        await page.waitForTimeout(SECS * 1000);
        const plays = ((await page.evaluate("window.__plays")) as { src: string; t: number }[]).filter((p) => p.t >= t0);
        const speak = ((await page.evaluate("window.__speak || []")) as { text: string; t: number }[]).filter((s) => s.t >= t0);
        const mp3 = plays.filter((p) => p.src.includes(".mp3") && !p.src.startsWith("SOUND "));
        const first = mp3[0];
        // play() を よんでから ほんとうに 音が でる（playing）まで: セグメントごとの「だまる 時間」
        const sounds = plays.filter((p) => p.src.startsWith("SOUND ") && p.src.includes(".mp3"));
        const waits = mp3.map((p) => { const s = sounds.find((x) => x.t >= p.t); return s ? s.t - p.t : NaN; }).filter((x) => Number.isFinite(x));
        const firstSound = sounds[0];
        const robotBefore = speak.filter((s) => !first || s.t < first.t);
        const robotAfter = speak.filter((s) => first && s.t > first.t);
        // むおん: mp3 が おわって（END）から つぎの mp3 / 声 まで（先生の「まち」も ふくむ ので 目安）
        let gap = 0;
        const events = [...plays.map((p) => ({ t: p.t, k: p.src === "END" ? "end" : "play" })), ...speak.map((s) => ({ t: s.t, k: "play" }))].sort((a, b) => a.t - b.t);
        for (let i = 0; i < events.length - 1; i++) if (events[i].k === "end" && events[i + 1].k === "play") gap = Math.max(gap, events[i + 1].t - events[i].t);
        const ok = !!first && robotBefore.length === 0 && robotAfter.length === 0;
        if (!ok) bad++;
        const line = `${ok ? "✔" : "✖"} ${net}: マップ ${mapSec.toFixed(1)}秒・レッスン ${lessonSec.toFixed(1)}秒・1つめの mp3 まで ${first ? Math.round(first.t - t0) : "なし"} ms（音が でるまで ${firstSound ? Math.round(firstSound.t - t0) : "なし"} ms）・play→音 さいだい ${waits.length ? Math.round(Math.max(...waits)) : "-"} ms・${SECS}秒で mp3 ${mp3.length} かい・ブラウザの 声 まえ ${robotBefore.length}／あと ${robotAfter.length}${robotBefore.length + robotAfter.length ? `（${[...robotBefore, ...robotAfter].slice(0, 3).map((s) => s.text).join(" / ")}）` : ""}・いちばん ながい あいだ ${Math.round(gap)} ms・index.txt ${Math.round(indexBytes / 1024)} KB・mp3 ${mp3n} こ ${Math.round(mp3Bytes / 1024)} KB`;
        console.log(line);
        const rel = (t?: number) => (t === undefined ? "…" : (t - clickAt).toFixed(1));
        const tl = `   ${viaLink ? "リンクで" : "goto で"} レッスンへ・「はじめる」を 0 秒 と して: ` + timing.filter((x) => x.kind === "index" || x.end === undefined || x.end > clickAt - 30).slice(0, 8).map((x) => `${x.kind} ${rel(x.start)}→${rel(x.end)}`).join(" / ");
        console.log(tl);
        out.push(line, tl);
        await page.screenshot({ path: `.tmp/loop19/slownet-${net}.png` }).catch(() => undefined);
      } catch (e) {
        bad++;
        console.log(`✖ ${net}: ${callLog(e)}`);
      }
      await ctx.close();
    }
  } finally {
    await browser.close();
    await db.$disconnect();
    await server.stop();
  }
  console.log(`CHECK-SUMMARY: loop19-slownet ${nets.length - bad}/${nets.length}`);
  process.exit(bad ? 1 : 0);
}

main().catch((e) => { console.error(e); process.exit(1); });
