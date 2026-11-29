/**
 * run12 決定 1: 教材は アメリカ英語 だけ。
 * イギリスの つづり（colour・centre・theatre・favourite・apologise …）・イギリスの ことば（queue・rubbish・biscuit・pavement …）・
 * 「イギリスでは〜／In the UK, people say ～」の ような くらべっこが、教材（content/ の JSON と src/lib/curriculum の 表）に
 * もどって きたら 失敗する。
 * ことばの リストは 英語チェックの ルール（scripts/lib/englishRules.ts の UK_SPELLINGS・UK_WORDS）を そのまま つかう。
 * ルールの リスト そのもの（scripts/）は しらべない。
 */
import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { UK_SPELLINGS, UK_WORDS } from "../scripts/lib/englishRules";
import { LESSONS } from "../src/lib/curriculum";

const ROOT = path.join(__dirname, "..");
const CONTENT = path.join(ROOT, "content");
const CURRICULUM_SRC = path.join(ROOT, "src", "lib", "curriculum");
const filesOf = (dir: string, ext: RegExp): string[] =>
  readdirSync(dir, { withFileTypes: true }).flatMap((d) => (d.isDirectory() ? filesOf(path.join(dir, d.name), ext) : ext.test(d.name) ? [path.join(dir, d.name)] : []));

/** JSON の 文字列を ぜんぶ（場所つき） */
const stringsOf = (v: unknown, at: string, out: [string, string][] = []): [string, string][] => {
  if (typeof v === "string") out.push([at, v]);
  else if (Array.isArray(v)) v.forEach((x, i) => stringsOf(x, `${at}[${i}]`, out));
  else if (v && typeof v === "object") for (const [k, x] of Object.entries(v)) stringsOf(x, `${at}.${k}`, out);
  return out;
};

/** イギリスの つづり（UK_SPELLINGS ＋ -our の ことば） */
const UK_SPELLING_RE = new RegExp(
  `\\b(${Object.keys(UK_SPELLINGS).join("|")}|(colou?r|favou?r|flavou?r|honou?r|humou?r|neighbou?r|behaviou?r|harbou?r|labou?r|rumou?r|savou?r|armou?r|vapou?r|odou?r|glamou?r|parlou?r|endeavou?r|splendou?r)(?<=our)(s|ed|ing|ite|ites|ful|able|hood|ly)?)\\b`,
  "i",
);
/** イギリスの ことば（英語チェックで warn の もの。info は sweets・toilet の ように アメリカでも つかうので のぞく） */
const UK_WORD_RES = UK_WORDS.filter((r) => r.level !== "info").map((r) => r.re);
/** イギリスと アメリカの くらべっこ */
const COMPARE_RE = /\bIn the UK\b|\bthe UK\b|\bBritish\b|\bUK and (the )?US\b|イギリス(英語|では|の つづり|の ことば|と アメリカ|式)/;
/** 名前として つかう ことば。犬の Biscuit（W35・W38 の おはなし）は 名前なので イギリスの ことばと しない（大文字の Biscuit だけ） */
const NAMES = /\bBiscuit\b/g;

/** words = false の ときは つづりと くらべっこ だけ（プログラムの ことばの 表では football の ような アメリカでも つかう ことばが あるため） */
const hitsOf = (text: string, words = true): string[] => {
  const t = text.replace(NAMES, "");
  const out: string[] = [];
  const s = t.match(UK_SPELLING_RE);
  if (s) out.push(`UK spelling "${s[0]}"`);
  if (words) {
    for (const re of UK_WORD_RES) {
      const m = t.match(re);
      if (m) out.push(`UK word "${m[0]}"`);
    }
  }
  const c = t.match(COMPARE_RE);
  if (c) out.push(`UK/US comparison "${c[0]}"`);
  return out;
};

describe("run12 決定 1: 教材は アメリカ英語 だけ", () => {
  const jsonFiles = filesOf(CONTENT, /\.json$/);
  const tsFiles = filesOf(CURRICULUM_SRC, /\.tsx?$/);

  it("しらべる ファイルと ルールが ある（空振りして いない）", () => {
    expect(jsonFiles.length).toBeGreaterThan(40);
    expect(tsFiles.length).toBeGreaterThan(40);
    expect(Object.keys(UK_SPELLINGS).length).toBeGreaterThan(50);
    expect(UK_WORD_RES.length).toBeGreaterThan(20);
  });

  it("みつける しくみが はたらく（イギリスの つづり・ことば・くらべっこ）", () => {
    for (const t of ["My favourite colour is blue.", "Go to the theatre in the centre.", "Please apologise.", "Wait in the queue.", "Put it in the rubbish.", "In the UK, people say lift.", "イギリスでは lift と いうよ。", "Have a biscuit."]) {
      expect(hitsOf(t), t).not.toEqual([]);
    }
    for (const t of ["My favorite color is blue.", "Go to the theater in the center.", "Please apologize.", "Wait in line.", "Our tour starts in an hour.", "Toast from England!", "Do you like sweets?", "Take the elevator to the fourth floor."]) {
      expect(hitsOf(t), t).toEqual([]);
    }
    expect(hitsOf("Biscuit runs away with the sock.")).toEqual([]); // 犬の 名前
    expect(hitsOf("football", false)).toEqual([]);
    expect(hitsOf("In the UK, colour", false)).toHaveLength(2);
  });

  it("content/ の 教材に イギリスの つづり・ことば・くらべっこが ない", () => {
    const bad: string[] = [];
    for (const f of jsonFiles) {
      for (const [at, s] of stringsOf(JSON.parse(readFileSync(f, "utf8")), path.relative(CONTENT, f))) {
        for (const h of hitsOf(s)) bad.push(`${at}: ${h}`);
      }
    }
    expect(bad).toEqual([]);
  });

  it("src/lib/curriculum の 表（フォニックスの 問題・せつめい）にも イギリスの つづり・くらべっこが ない", () => {
    const bad: string[] = [];
    for (const f of tsFiles) {
      readFileSync(f, "utf8").split(/\r?\n/).forEach((line, i) => {
        for (const h of hitsOf(line, false)) bad.push(`${path.relative(ROOT, f)}:${i + 1} ${h}`);
      });
    }
    expect(bad).toEqual([]);
  });

  it("L1011〜1018 は アメリカ英語だけの レッスン（イギリスと アメリカの くらべっこ では ない）", () => {
    const lessons = LESSONS.filter((l) => l.lessonNo >= 1011 && l.lessonNo <= 1018);
    expect(lessons.map((l) => l.lessonNo)).toEqual([1011, 1012, 1013, 1014, 1015, 1016, 1017, 1018]);
    for (const l of lessons) {
      expect(l.phonics.rule, `L${l.lessonNo}`).not.toBe("uk-us");
      expect(JSON.stringify(l), `L${l.lessonNo}`).not.toMatch(/\bUK\b|イギリス/);
    }
    expect(lessons.find((l) => l.lessonNo === 1013)!.title).toBe("Which Floor?");
  });
});
