/** 改善ループ 37: 声の パック（2.4 GB）は デプロイの とき だけ 手元に おく。けしても おなじ ものに もどせる。 */
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import { sceneFits } from "@/components/lesson/ConversationStep";
import { LESSONS } from "@/lib/curriculum";
// @ts-expect-error 型の ない mjs（vercel-build.mjs からも つかう）
import { packTts, readPackIndex, restorePacks, slimPacks } from "../scripts/lib/ttsPack.mjs";

describe("かいわの はじめの 画面と 子どもの こたえ", () => {
  const rows = LESSONS.flatMap((l) => (l.conversation?.rolePlay ? [{ no: l.lessonNo, c: l.conversation, rp: l.conversation.rolePlay }] : []));

  it("「ばめん」に はなす あいてで ない 子の 名まえが 入って いたら 出さない", () => {
    expect(sceneFits("レストランで、食べられない ものを つたえる（おみせの 人は ビリモ）", "haru")).toBe(false);
    expect(sceneFits("ゆきの さかで、キコが ビリモに カードを わたす", "kiko")).toBe(false);
    expect(sceneFits("こうえんで はじめて あう ともだち", "haru")).toBe(true);
    expect(sceneFits("キコの たんじょうびパーティー", "kiko")).toBe(true);
    // 出さない レッスンでも、めあては ある
    const hidden = rows.filter((r) => !sceneFits(r.c.sceneJa, r.rp.partner));
    expect(hidden.length).toBeGreaterThan(70);
    expect(hidden.filter((r) => !r.c.aiTask.goalJa.trim()).map((r) => r.no)).toEqual([]);
  });

  it("子どもの「No!」に あいてが「Yes!」と うなずかない（英語では Right!）", () => {
    // No の あとで べつの ことを いった・きいた ところだけ（lunch is fun・it's exciting・Is it sweet?・Can you smell the sea?）
    const OK = new Set([194, 627, 698, 1002, 1052, 1071, 1077, 1142, 1143, 1161, 1196]);
    const bad = rows.flatMap((r) => r.rp.turns.flatMap((t) => t.answers.filter((a) => /^No\b/.test(a.en) && /^Yes\b/.test(a.reply.en)).map((a) => ({ no: r.no, en: `${a.en} → ${a.reply.en}` }))));
    expect(bad.filter((b) => !OK.has(b.no))).toEqual([]);
  });

  it("1年の こたえに「わたし／ぼく」が ない・どの 学年にも「ぼくたち」が ない（どの 子も えらぶ）", () => {
    const answers = rows.flatMap((r) => r.rp.turns.flatMap((t) => t.answers.map((a) => ({ no: r.no, ja: a.ja }))));
    // 「なんぼん たおれた？」の「たお」などに かからない ように、わたし・ぼく だけ
    expect(answers.filter((a) => a.no <= 200 && /わたし|ぼく/.test(a.ja))).toEqual([]);
    expect(answers.filter((a) => /ぼくたち/.test(a.ja))).toEqual([]);
  });
});

describe("声の パックを けして もどす", () => {
  const dirs: string[] = [];
  const opts = { maxBytes: 1000, small: 10, minBytes: 1 };
  const audio = (d: string, n: string) => path.join(d, "public", "tts", "audio", n);
  const packs = (d: string) => readdirSync(path.join(d, "tts-packs")).filter((f) => f.endsWith(".bin")).sort();
  const bytes = (d: string) => packs(d).map((f) => readFileSync(path.join(d, "tts-packs", f)).toString("hex"));
  const make = () => {
    const d = mkdtempSync(path.join(os.tmpdir(), "eq-slim-"));
    dirs.push(d);
    mkdirSync(path.join(d, "public", "tts", "audio"), { recursive: true });
    for (let i = 0; i < 6; i++) writeFileSync(audio(d, `m${i}.mp3`), Buffer.alloc(400, i + 1));
    packTts(d, opts);
    // あとから 足した ものは べつの パック（はじめから つくりなおすと じゅんばんが かわる）
    writeFileSync(audio(d, "a0.mp3"), Buffer.alloc(400, 9));
    packTts(d, opts);
    return d;
  };
  afterEach(() => { for (const d of dirs.splice(0)) rmSync(d, { recursive: true, force: true }); });

  it("もどすと 1 バイトも かわらない・mp3 と index.json は のこる", () => {
    const d = make();
    const before = bytes(d), index = JSON.stringify(readPackIndex(d));
    expect(slimPacks(d)).toMatchObject({ removed: 4, kept: 0 });
    expect(packs(d)).toEqual([]);
    expect(readdirSync(path.join(d, "public", "tts", "audio"))).toHaveLength(7);
    expect(slimPacks(d)).toMatchObject({ removed: 0, kept: 0 }); // 2回 しても 名簿は きえない
    expect(restorePacks(d, { freeBytes: 1e9 })).toEqual({ restored: 4, lost: 0 });
    expect(bytes(d)).toEqual(before);
    expect(packTts(d, opts).made).toBe(0);
    expect(JSON.stringify(readPackIndex(d))).toBe(index);
  });

  it("つくりなおせない パックは けさない", () => {
    const d = make();
    writeFileSync(audio(d, "m0.mp3"), Buffer.alloc(400, 77)); // おなじ 大きさ・ちがう 中身
    expect(slimPacks(d)).toMatchObject({ removed: 3, kept: 1 });
    expect(packs(d)).toHaveLength(1);
  });

  it("けした あとに かわった mp3 は あたらしい パックに", () => {
    const d = make();
    slimPacks(d);
    writeFileSync(audio(d, "m0.mp3"), Buffer.alloc(400, 77));
    expect(restorePacks(d, { freeBytes: 1e9 })).toEqual({ restored: 3, lost: 1 });
    expect(packTts(d, opts)).toMatchObject({ made: 1, files: 7 });
  });

  it("ディスクが たりない ときは 1つも 書かない", () => {
    const d = make();
    slimPacks(d);
    expect(() => restorePacks(d, { freeBytes: 100 })).toThrow(/ディスクが たりない/);
    expect(packs(d)).toEqual([]);
    expect(existsSync(path.join(d, "tts-packs", "index.json"))).toBe(true);
  });
});
