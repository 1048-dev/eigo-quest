import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { getLesson, itemsOfLesson } from "@/lib/curriculum";
import { letterTip, magicEReading, makeQuestion, seededRng } from "@/lib/curriculum/questions";
import { fixDateReading } from "../scripts/content-kana-sweep";

const phonicsItems = (n: number) => itemsOfLesson(getLesson(n)!).filter((i) => i.kind === "PHONICS");

describe("FINAL 3: フォニックスの「さいしょ／さいごの おと」", () => {
  it("x の 回（L26）は おわりの x を きく", () => {
    for (const it of phonicsItems(26)) {
      const q = makeQuestion(it, "phonics_sound", itemsOfLesson(getLesson(26)!), seededRng(3), 0);
      expect(q.promptJa).toBe("さいごの おとは どれ？");
      expect(q.answer).toBe("x");
      expect(q.choices?.map((c) => c.id)).toContain("x");
      expect(q.explanationJa).toContain("おわるよ");
    }
  });

  it("ふつうの 回は いままでどおり さいしょの おと", () => {
    const it0 = phonicsItems(2)[0];
    const q = makeQuestion(it0, "phonics_sound", itemsOfLesson(getLesson(2)!), seededRng(3), 0);
    expect(q.promptJa).toBe("さいしょの おとは どれ？");
    expect(q.answer).toBe(it0.text[0]);
  });

  it("まとめの 回の 解説は その 文字を ならった 回の コツ", () => {
    const bed = phonicsItems(20).find((i) => i.text === "bed")!;
    expect(letterTip(bed, "b")).toMatch(/^b は /);
    // その回の コツが その 文字の ことなら、その 文字の ぶんだけ（改善ループ 28: まえは s の 問題に a の コツも ついた）
    const sun = phonicsItems(1).find((i) => i.text === "sun")!;
    expect(letterTip(sun, "s")).toBe("s は ヘビの「スー」。");
    const ant = phonicsItems(1).find((i) => i.text === "ant")!;
    expect(letterTip(ant, "a")).toMatch(/^a は /);
  });

  it("k は「c と k は …」の コツを つかう（L141 kitten）", () => {
    const kitten = phonicsItems(141).find((i) => i.text === "kitten")!;
    expect(letterTip(kitten, "k")).toMatch(/^c と k は /);
  });
});

describe("FINAL 3（ワールド6〜10）: マジック e の クイズ", () => {
  it("u_e は ことばで「ユー」か「ウー」（rule・June は ウー、cute・use は ユー）", () => {
    expect(magicEReading("rule", "u")).toContain("ながい「ウー」");
    expect(magicEReading("June", "u")).toContain("ながい「ウー」");
    expect(magicEReading("flute", "u")).toContain("ながい「ウー」");
    expect(magicEReading("cute", "u")).toContain("なまえの「ユー」");
    expect(magicEReading("cubes", "u")).toContain("なまえの「ユー」");
    expect(magicEReading("use", "u")).toContain("なまえの「ユー」");
    expect(magicEReading("cake", "a")).toContain("なまえの「エイ」");
  });

  it("もんだいは「a i u e o」と いわない（こたえが a_e の ことも ある）", () => {
    for (const it of phonicsItems(151)) {
      const q = makeQuestion(it, "phonics_sound", itemsOfLesson(getLesson(151)!), seededRng(3), 0);
      expect(q.promptJa).not.toContain("a i u e o");
    }
  });
});

describe("FINAL 3（ワールド6〜10）: 子どもに みせる 文", () => {
  /** L151〜300 の 文字（school.grade は もともと 小1 などを みせる ので のぞく） */
  const texts: { L: number; path: string; s: string }[] = [];
  const walk = (v: unknown, p: string, L: number) => {
    if (typeof v === "string") { if (p !== "school.grade") texts.push({ L, path: p, s: v }); }
    else if (Array.isArray(v)) v.forEach((x, i) => walk(x, `${p}[${i}]`, L));
    else if (v && typeof v === "object") for (const [k, x] of Object.entries(v)) walk(x, p ? `${p}.${k}` : k, L);
  };
  for (let w = 6; w <= 10; w++) {
    const data = JSON.parse(readFileSync(path.join("content/curriculum/worlds", `world-${String(w).padStart(2, "0")}.json`), "utf8")) as { lessons: Record<string, unknown>[] };
    for (const l of data.lessons) walk(l, "", l.lessonNo as number);
  }

  it("漢字が ない（1・2年生）", () => {
    expect(texts.filter((t) => /[一-鿿々]/u.test(t.s)).map((t) => `L${t.L} ${t.path}`)).toEqual([]);
  });

  it("「4ねんせい」「Grade 6」などの 学年を いわない（L201〜 は 2年生。grade の ことば L270 は 2ねんせい）", () => {
    const bad = texts.filter((t) => /[3-6]\s?ねんせい|Grade [3-6]|(third|fourth|fifth|sixth)[- ]grade/i.test(t.s));
    expect(bad.map((t) => `L${t.L} ${t.path}: ${t.s.slice(0, 40)}`)).toEqual([]);
  });

  it("ひづけは とくべつな よみ（5がつ いつか）", () => {
    expect(fixDateReading("たんじょうびは 5がつ 5にち。")).toBe("たんじょうびは 5がつ いつか。");
    expect(fixDateReading("2がつ 29にち")).toBe("2がつ 29にち");
    expect(texts.filter((t) => /がつ\s?(10|[1-9]|14|20|24)にち/.test(t.s)).map((t) => `L${t.L} ${t.path}`)).toEqual([]);
  });

  it("eco bag（和製英語）を つかわない", () => {
    expect(texts.filter((t) => /eco bag/i.test(t.s)).map((t) => `L${t.L} ${t.path}`)).toEqual([]);
  });
});

describe("FINAL 3（ワールド11〜15）: 子どもに みせる 文", () => {
  const texts: { L: number; path: string; s: string }[] = [];
  const walk = (v: unknown, p: string, L: number) => {
    if (typeof v === "string") { if (p !== "school.grade") texts.push({ L, path: p, s: v }); }
    else if (Array.isArray(v)) v.forEach((x, i) => walk(x, `${p}[${i}]`, L));
    else if (v && typeof v === "object") for (const [k, x] of Object.entries(v)) walk(x, p ? `${p}.${k}` : k, L);
  };
  for (let w = 11; w <= 15; w++) {
    const data = JSON.parse(readFileSync(path.join("content/curriculum/worlds", `world-${String(w).padStart(2, "0")}.json`), "utf8")) as { lessons: Record<string, unknown>[] };
    for (const l of data.lessons) walk(l, "", l.lessonNo as number);
  }
  const grade2 = texts.filter((t) => t.L <= 400);

  it("L301〜400（2年生）に 漢字が ない", () => {
    expect(grade2.filter((t) => /[一-鿿々]/u.test(t.s)).map((t) => `L${t.L} ${t.path}`)).toEqual([]);
  });

  it("子どもを 6年生・そつぎょう まぢか に しない（小6・Grade 6 show・しゅうがくりょこう）", () => {
    const bad = texts.filter((t) => /小6|6ねんせい|Grade 6|sixth grade|しゅうがくりょこう|graduation album/i.test(t.s));
    expect(bad.map((t) => `L${t.L} ${t.path}: ${t.s.slice(0, 40)}`)).toEqual([]);
  });

  it("3年生の 子に むずかしい 漢字を みせない（L401〜450 の 字幕・かいわ・タイトル など）", () => {
    const hard = /報告|実況|運動会|説明|発表|短縮形|複合語|子音|母音|観察|牧場|料理|屋台|弁当|命令文/;
    const childPaths = /^(titleJa|teacher\.segments\[\d+\]\.(say|subtitleJa)|conversation\.|recap\.|vocab\[\d+\]\.ja|phonics\.tipJa)/;
    const bad = texts.filter((t) => t.L > 400 && childPaths.test(t.path) && hard.test(t.s));
    expect(bad.map((t) => `L${t.L} ${t.path}: ${t.s.slice(0, 40)}`)).toEqual([]);
  });
});

describe("FINAL 3（ワールド11〜15）: クイズの 解説", () => {
  it("サイトワードは「よめるように」では なく きいて まねする（2年生）", () => {
    for (const n of [321, 351, 354]) {
      for (const it of itemsOfLesson(getLesson(n)!).filter((i) => i.kind === "PHONICS")) {
        const q = makeQuestion(it, "phonics_sound", itemsOfLesson(getLesson(n)!), seededRng(5), 0);
        expect(q.explanationJa).not.toContain("よめるように");
      }
    }
  });

  it("ing・y の 解説に 母音・子音・はく の ことばを つかわない", async () => {
    const { ING_WHY, Y3_WHY } = await import("@/lib/curriculum/w15Phonics");
    const all = [ING_WHY.double("run"), ING_WHY["drop-e"]("make"), ...Object.values(Y3_WHY)].join(" ");
    expect(all).not.toMatch(/母音|子音|はく/);
    expect(ING_WHY.double("run")).toContain("n を 2つに");
  });
});

describe("FINAL 3（ワールド16〜20）: 3年生の ことば・クイズの 解説・にて いる 絵", () => {
  const texts: { L: number; path: string; s: string }[] = [];
  const walk = (v: unknown, p: string, L: number) => {
    if (typeof v === "string") { if (p !== "school.grade") texts.push({ L, path: p, s: v }); }
    else if (Array.isArray(v)) v.forEach((x, i) => walk(x, `${p}[${i}]`, L));
    else if (v && typeof v === "object") for (const [k, x] of Object.entries(v)) walk(x, p ? `${p}.${k}` : k, L);
  };
  for (let w = 16; w <= 20; w++) {
    const data = JSON.parse(readFileSync(path.join("content/curriculum/worlds", `world-${w}.json`), "utf8")) as { lessons: Record<string, unknown>[] };
    for (const l of data.lessons) walk(l, "", l.lessonNo as number);
  }

  it("こどもの 欄に 1・2年 いがいの むずかしい 漢字・文法の ことばを みせない（L451〜600）", () => {
    const hard = /遺跡|工房|港町|宇宙|博物館|過去形|進行形|比較級|最上級|3単現|子音|母音|重ね|発表|説明|観察|報告/;
    const childPaths = /^(titleJa|teacher\.segments\[\d+\]\.(say|subtitleJa)|conversation\.(lines|rolePlay|sceneJa|aiTask\.goalJa)|recap\.|vocab\[\d+\]\.ja|phonics\.tipJa)/;
    const bad = texts.filter((t) => childPaths.test(t.path) && hard.test(t.s));
    expect(bad.map((t) => `L${t.L} ${t.path}: ${t.s.slice(0, 40)}`)).toEqual([]);
  });

  it("L491: つきは ちきゅうの まわりを まわる", () => {
    expect(texts.filter((t) => t.L === 491 && /around your sun/i.test(t.s))).toEqual([]);
  });

  it("-ed・er・est・かさねる の 解説に 母音・子音・重ねる・過去形 を つかわない", async () => {
    const { ED_WHY } = await import("@/lib/curriculum/w16Phonics");
    const { COMPARE_WHY } = await import("@/lib/curriculum/w18Phonics");
    const { TOOL_WHY } = await import("@/lib/curriculum/w19Phonics");
    const all = [
      ED_WHY.double("stop"), ED_WHY["y-i"]("cry"), ED_WHY.plain("walk"),
      COMPARE_WHY.double({ base: "big", answer: "bigger", suffix: "er" } as never),
      TOOL_WHY.double({ base: "scan", word: "scanner" } as never),
    ].join(" ");
    expect(all).not.toMatch(/母音|子音|重ね|過去形/);
    expect(ED_WHY.double("stop")).toContain("p を 2つに");
  });

  it("にて いる 絵（🌳／🌲 など）は おなじ 絵 として いっしょに 出さない", async () => {
    const { emojiKey, meaningClash } = await import("@/lib/curriculum/choiceMeaning");
    expect(emojiKey("🌳")).toBe(emojiKey("🌲"));
    expect(emojiKey("🧑‍🍳")).toBe(emojiKey("🍳"));
    expect(emojiKey("🌳")).not.toBe(emojiKey("🌿"));
    expect(meaningClash("🌳", "🌲")).not.toBeNull();
  });
});

describe("FINAL 3: ワールド21〜25（L601〜750・4年生）", () => {
  it("クイズの 解説に ぼいん・しいん・英語・接頭辞・以外 を つかわない（seed 12 こ）", async () => {
    const { buildLessonFlow } = await import("@/lib/curriculum/questions");
    const bad = new Set<string>();
    for (let n = 601; n <= 750; n++) {
      const lesson = getLesson(n)!;
      for (let s = 0; s < 12; s++) {
        for (const step of buildLessonFlow(lesson, n * 100 + s)) {
          if (step.kind !== "quiz") continue;
          for (const q of step.questions) if (/ぼいん|しいん|母音|子音|英語|接頭辞|以外/.test(q.explanationJa ?? "")) bad.add(`L${n}: ${q.explanationJa}`);
        }
      }
    }
    expect([...bad]).toEqual([]);
  });

  it("解説の テンプレート（ment・y・person）", async () => {
    const { mentWhy, yAdjWhy } = await import("@/lib/curriculum/w23Phonics");
    const { personWhy } = await import("@/lib/curriculum/w22Phonics");
    // base が ない ment の ことば でも おちない（ほかの わなの 文も つくる ため）
    expect(() => mentWhy({ base: null, answer: "moment", meaning: "しゅんかん", trap: "weak-ment" } as never)).not.toThrow();
    expect(mentWhy({ base: "ship", baseMeaning: "おくる", answer: "shipment", meaning: "はっそう", trap: "no-double" } as never)).toContain("おわりの p は かさねずに");
    const star = yAdjWhy({ base: "star", baseMeaning: "ほし", answer: "starry", meaning: "ほしが いっぱいの", trap: "double" } as never);
    expect(star).toContain("さいごの r を かさねて");
    expect(star).not.toContain("みじかい");
    // レッスンの コツ（write は e で おわって いるから r だけ）と おなじ
    expect(personWhy({ kind: "er", base: "write", answer: "writer", baseMeaning: "かく", meaning: "さっか" } as never)).toContain("r だけ");
    expect(personWhy({ kind: "or", base: "create", answer: "creator", baseMeaning: "つくる", meaning: "つくりて" } as never)).toContain("e は とってから");
  });

  it("L626 emoji・L627 face は 絵で えらばない（えらびが ぜんぶ かおの 絵に なる）", () => {
    for (const [n, en] of [[626, "emoji"], [627, "face"]] as const) {
      expect(getLesson(n)!.vocab.find((v) => v.en === en)?.abstract).toBe(true);
    }
  });

  it("🦸 と 🦹 は にて いる 絵", async () => {
    const { emojiKey } = await import("@/lib/curriculum/choiceMeaning");
    expect(emojiKey("🦸")).toBe(emojiKey("🦹"));
  });

  it("かいわの チェック: でんわの「This is Kiko.」は 3人称では ない・「Me too! / Really?」は 2つの 目標", async () => {
    const { selfIntro } = await import("@/lib/conversation/simulate");
    const { targetVariants } = await import("@/lib/conversation/engine");
    expect("Hi! This is Kiko. May I speak to Riko?".replace(selfIntro("Kiko"), "")).not.toMatch(/\bKiko\b/);
    expect("Hi, it's Kiko!".replace(selfIntro("Kiko"), "")).not.toMatch(/\bKiko\b/);
    expect("Kiko is here.".replace(selfIntro("Kiko"), "")).toMatch(/\bKiko\b/);
    expect(targetVariants("Me too! / Really?")).toEqual(["Me too!", "Really?"]);
    expect(targetVariants("behind / next to / between the box")).toEqual(["behind the box", "next to the box", "between the box"]);
  });

  it("L696: 4年生の こどもが「10ねん まえに みた」とは いわない", () => {
    expect(JSON.stringify(getLesson(696))).not.toMatch(/ten years ago|10ねん まえ/);
  });
});

describe("FINAL 3: ワールド26〜30（L751〜900・4〜5年生）の クイズの 解説", () => {
  /** L751〜900 の クイズ（seed 8 こ）: 問題の 文（〔〕）・こたえ・解説 */
  async function quizzes() {
    const { buildLessonFlow } = await import("@/lib/curriculum/questions");
    const out: { n: number; display: string; answer: string; why: string }[] = [];
    for (let n = 751; n <= 900; n++) {
      const lesson = getLesson(n)!;
      for (let s = 0; s < 8; s++) {
        for (const step of buildLessonFlow(lesson, n * 100 + s)) {
          if (step.kind !== "quiz") continue;
          for (const q of step.questions) {
            const answer = (q.choices ?? []).find((c) => c.id === q.answer)?.label ?? String(q.answer);
            out.push({ n, display: q.display ?? "", answer, why: q.explanationJa ?? "" });
          }
        }
      }
    }
    return out;
  }

  it("しつもんの 文は ? で おわる・ぼいん／しいん・自律・late の なかま などを つかわない", async () => {
    const bad = new Set<string>();
    const ask = /^(Can|Could|Do|Does|Did|Are|Is|What|Who|Where|When|Why|How|Which|Would|Will)\b[^.?!（]*\.（/;
    for (const q of await quizzes()) {
      if (ask.test(q.display)) bad.add(`L${q.n} 〔${q.display}〕`);
      if (/ぼいん|しいん|母音|子音|自律|late の なかま|はこばれた|英語の ひと|（full・diss|un＋n|exciteed|stomach・ache|とう・じゅう/.test(q.why)) bad.add(`L${q.n}: ${q.why}`);
    }
    expect([...bad]).toEqual([]);
  }, 60_000);

  it("文を えらぶ 解説は こたえに ある しるし（. ? !）だけ いう", async () => {
    const { endMarksJa } = await import("@/lib/curriculum/questions");
    expect(endMarksJa("Welcome to the Rainbow Bridge!")).toBe("びっくりマーク（!）");
    expect(endMarksJa("Why are the colors so pale? ― Not many friends visit now.")).toBe("クエスチョンマーク（?） や ピリオド（.）");
    expect(endMarksJa("Ms. Emma is here.")).toBe("ピリオド（.）");
    expect(endMarksJa("Your friend, Kiko")).toBe("");
    for (const q of await quizzes()) {
      if (!q.why.includes("ぶんの はじめは おおもじ")) continue;
      if (!q.answer.includes("!")) expect(q.why).not.toContain("びっくりマーク");
      if (!q.answer.includes("?")) expect(q.why).not.toContain("クエスチョンマーク");
    }
  }, 60_000);

  it("解説の テンプレート（つよく いう ことば・-ed・ache・for・dis／ful・un＋n・ninja・judo・tsunami）", async () => {
    const { stressOf, stressWhy, edIngOf, edIngWhy } = await import("@/lib/curriculum/w26Phonics");
    const { chKOf, chKWhy, forSinceOf } = await import("@/lib/curriculum/w27Phonics");
    const { partsOf, partsWhy, loanOf, loanWhy } = await import("@/lib/curriculum/w28Phonics");
    expect(stressWhy(stressOf("We practice on MONDAY")!)).toContain("「Monday の ところ");
    const excited = edIngWhy(edIngOf("excited")!);
    expect(excited).toContain("excitted");
    expect(excited).not.toContain("exciteed");
    expect(edIngWhy(edIngOf("tired")!)).toContain("（tireed では ない）");
    expect(chKWhy(chKOf("ache")!)).not.toContain("ギリシャ語");
    expect(chKWhy(chKOf("chorus")!)).not.toContain("・ache");
    expect(forSinceOf("for six months")!.meaning).toBe("6かげつかん ずっと");
    expect(forSinceOf("for three days")!.meaning).toBe("みっかかん ずっと"); // loop158: 3にち → みっか
    expect(forSinceOf("since April")!.meaning).toContain("から");
    const helpful = partsWhy(partsOf("helpful")!);
    expect(helpful).toContain("ful の l は 1つ");
    expect(helpful).not.toContain("dis");
    const disappear = partsWhy(partsOf("disappear")!);
    expect(disappear).toContain("dis の s は 1つ");
    expect(disappear).not.toContain("ful");
    const un = partsWhy(partsOf("unnatural")!);
    expect(un).toContain("un ＋ natural");
    expect(un).not.toContain("ness");
    expect(partsWhy(partsOf("beautiful")!)).toContain("beauty → beauti");
    const ninja = loanWhy(loanOf("ninja")!);
    expect(ninja).toContain("zya・jya では なく ja");
    expect(loanWhy(loanOf("judo")!)).toContain("じゅう・どう");
    const tsunami = loanOf("tsunami")!;
    expect(tsunami.meaning).not.toContain("（");
    expect(loanWhy(tsunami)).toContain("おおきな なみ");
    expect(loanWhy(tsunami)).toContain("英語を はなす ひと");
  });

  it("つよめる ことばの れいは その回の 文から（really・so・do で きめうち しない）", async () => {
    const { emphasisOf, emphasisWhy } = await import("@/lib/curriculum/w29Phonics");
    expect(emphasisWhy(emphasisOf("I always keep my promises")!)).toContain("（always など）");
  });
});

describe("FINAL 3: ワールド31〜35（L901〜1050・5〜6年生）の クイズ", () => {
  it("問い・えらび・解説に 文法の ことば（動詞・名詞・形容詞・母音）と 学年 いじょうの 漢字（詞・紀・晶）が ない（seed 8 こ）", async () => {
    const { buildLessonFlow } = await import("@/lib/curriculum/questions");
    const bad = new Set<string>();
    for (let n = 901; n <= 1050; n++) {
      const lesson = getLesson(n)!;
      for (let s = 0; s < 8; s++) {
        for (const step of buildLessonFlow(lesson, n * 100 + s)) {
          if (step.kind !== "quiz") continue;
          for (const q of step.questions) {
            const texts = [q.promptJa, q.display, q.explanationJa, ...(q.choices ?? []).map((c) => c.label)];
            for (const t of texts) if (typeof t === "string" && /詞|母音|子音|紀|晶|ぼいん|しいん/.test(t)) bad.add(`L${n}: ${t}`);
          }
        }
      }
    }
    expect([...bad]).toEqual([]);
  }, 120_000);

  it("解説の テンプレート（tion・forward・ease・suggest・-ity）", async () => {
    const { familyOf, familyWhy } = await import("@/lib/curriculum/w31Phonics");
    const { directionOf, directionDisplay, dataOf, dataWhy } = await import("@/lib/curriculum/w32Phonics");
    const { doubleOf, doubleWhy } = await import("@/lib/curriculum/w34Phonics");
    const { ityOf, ityWhy } = await import("@/lib/curriculum/w35Phonics");
    // invent ＋ ion なのに「tion を つける」と いわない
    const inv = familyWhy(familyOf("invention")!);
    expect(inv).toContain("おわりを tion の かたちに");
    expect(inv).not.toContain("tion を つける");
    // forward は fore ＋ ward では ない（e が ない）
    expect(directionDisplay(directionOf("forward")!)).not.toContain("fore");
    // increase は in ＋ crease（in の あとに ease では ない）
    expect(dataWhy(dataOf("increase")!)).not.toContain("in（なかへ）");
    // suggest の gg は 2つの おと
    expect(doubleWhy(doubleOf("suggest")!)).toContain("2つの おと");
    expect(doubleWhy(doubleOf("luggage")!)).toContain("おとは 1つぶん");
    // かたちが かわらない ことば（real）に「ble は bil」の 1行を つけない
    expect(ityWhy(ityOf("reality")!)).not.toContain("ble は bil");
    expect(ityWhy(ityOf("ability")!)).toContain("ble は bil");
  });
});

describe("FINAL 3: ワールド36〜40（L1051〜1200・6年生）の クイズ", () => {
  it("問い・えらび・解説に ことばの なまえ（動詞・句動詞・子音・母音・ヘッジ・プロソディ）と 6年 いじょうの 漢字（詞・圏・環・汚・絶・割・訳・扉・系・段）が ない（seed 6 こ）", async () => {
    const { buildLessonFlow } = await import("@/lib/curriculum/questions");
    const bad = new Set<string>();
    for (let n = 1051; n <= 1200; n++) {
      const lesson = getLesson(n)!;
      for (let s = 0; s < 6; s++) {
        for (const step of buildLessonFlow(lesson, n * 100 + s)) {
          if (step.kind !== "quiz") continue;
          for (const q of step.questions) {
            const texts = [q.promptJa, q.display, q.explanationJa, ...(q.choices ?? []).map((c) => c.label)];
            for (const t of texts) if (typeof t === "string" && /詞|母音|子音|圏|環|汚|絶|割|訳|扉|系|段|ヘッジ|プロソディ/.test(t)) bad.add(`L${n}: ${t}`);
          }
        }
      }
    }
    expect([...bad]).toEqual([]);
  }, 120_000);

  it("解説の テンプレート（technology・-ology の o・音の つながり・faucet・appears・about）", async () => {
    const { buildLessonFlow } = await import("@/lib/curriculum/questions");
    const { ologyOf, ologyWhy } = await import("@/lib/curriculum/w36Phonics");
    const { phrasalOf, phrasalWhy } = await import("@/lib/curriculum/w38Phonics");
    const { hedgeOf, hedgeWhy } = await import("@/lib/curriculum/w39Phonics");
    // technology は 学問の なまえでは ない
    const tech = ologyWhy(ologyOf("technology")!);
    expect(tech).not.toContain("学問（-ology） が 入る");
    expect(tech).toContain("学問の なまえでは なく");
    expect(ologyWhy(ologyOf("zoology")!)).toContain("-ology の さいしょの o");
    // calm down・let down・turn to は 音が つながらない。cheer up は つながる
    for (const p of ["calm down", "let down", "turn to"]) expect(phrasalWhy(phrasalOf(p)!), p).toContain("つなげずに");
    expect(phrasalWhy(phrasalOf("cheer up")!)).toContain("つなげて");
    // 音の ことば・つなぎの ことばの 文は アメリカ英語（faucet）
    const texts = JSON.stringify([1087, 1156, 1157].flatMap((n) => [0, 1, 2, 3].flatMap((s) => buildLessonFlow(getLesson(n)!, n * 100 + s).filter((st) => st.kind === "quiz"))));
    expect(texts).not.toMatch(/\btap\b/);
    // The water ＿＿ to be clean は 主語が 1つ → appears
    const ap = hedgeOf("appear")!;
    expect(ap.answer).toBe("appears");
    expect(hedgeWhy(ap)).toContain("appears");
    const it1162 = phonicsItems(1162).find((i) => i.text === "appear");
    expect(it1162).toBeTruthy();
    for (const s of [1, 3, 7]) expect(makeQuestion(it1162!, "phonics_sound", [], seededRng(s), 0).answer).toBe("appears");
    // about の いいすぎの れいに only を つかわない
    expect(hedgeOf("about")!.wrong).not.toContain("only");
    // -ness は ものの なまえを つくる（ようすの ことばでは ない）
    const { partsReviewOf, partsReviewWhy } = await import("@/lib/curriculum/w40Phonics");
    expect(partsReviewWhy(partsReviewOf("kindness")!)).toContain("ものの なまえ");
  });
});
