/**
 * run19 P7（強勢・間の しるし・学校の ラベル）・P8（フォニックスの ボタン・下の メニュー）・P9（5・6年の ながれ）の 再発ふせぎ。
 */
import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { LESSONS, getLesson } from "@/lib/curriculum";
import { buildLessonFlow, quizSize, type LessonStep } from "@/lib/curriculum/questions";
import { findStressMarkup, hasStressMarkup, stressMarkupToJa, stripStressMarkup } from "@/lib/curriculum/stressMarkup";
import { phonicsWordClass } from "@/lib/curriculum/phonicsButtons";
import { buildPassage, PASSAGE_FIRST_LESSON } from "@/lib/curriculum/passage";
import { buildTeacherTimeline, withoutStressMarkup } from "@/lib/teacher/timeline";
import { buildRecapScript } from "@/lib/recap/script";
import { cleanForSpeech } from "@/lib/speech/voice";
import { offlineLesson } from "@/lib/offline";
import { hidesBottomNav } from "@/components/game/BottomNav";
import { LessonPlayer, type LoadedLesson } from "@/components/lesson/LessonPlayer";
import { Flashcards, PassageReading, TprDrill } from "@/components/lesson/LessonSteps";
import { lessonStressFields } from "../scripts/lib/stressFields";
import { passageProblems, stressProblems } from "../scripts/lib/dataCheck";

const ROOT = path.resolve(__dirname, "..");

describe("run19 P7: 強勢・間の しるし", () => {
  it("しるしを 見つけて ふつうの 英語に する（読み上げ・英語の 字幕・黒板）", () => {
    expect(stripStressMarkup("toGETHer ‖")).toBe("Together…"); // 文の はじめは 大文字
    expect(stripStressMarkup("Say it toGETHer ‖")).toBe("Say it together…");
    expect(stripStressMarkup("before I FINish ‖")).toBe("before I finish…");
    expect(stripStressMarkup("Sound time! EL-e-phant. kan-ga-ROO.")).toBe("Sound time! Elephant. Kangaroo.");
    expect(stripStressMarkup("We beLIEVE that. We STRONGly believe.")).toBe("We believe that. We strongly believe.");
    expect(stripStressMarkup("Lemon. LEM-un. Seven. SEV-un.")).toBe("Lemon. Seven.");
    expect(stripStressMarkup("Karaoke, carry-OH-key. Next.")).toBe("Karaoke. Next.");
    expect(stripStressMarkup("Visit o-ki-NA-wa and MEX-i-co.")).toBe("Visit Okinawa and Mexico.");
    expect(stripStressMarkup("moreOver, ‖")).toBe("Moreover,…");
    // ことば まるごとの 大文字・りゃくご・ふつうの ハイフンは しるしでは ない
    for (const ok of ["I want the RED cape.", "OK! TV and USB, two TVs.", "T-shirt, ice-cream, forty-five", "com-pu-ter", "iPad"]) {
      expect(hasStressMarkup(ok)).toBe(false);
      expect(stripStressMarkup(ok)).toBe(ok);
    }
  });

  it("日本語の せつめいでは つよい ところを「」で 見せる", () => {
    expect(stressMarkupToJa("toGETHer ‖（いっしょに）")).toBe("together…（to・「geth」・er／いっしょに）");
    expect(stressMarkupToJa("ba-NA-na は まんなかが つよい")).toBe("banana（ba・「na」・na） は まんなかが つよい");
    expect(stressMarkupToJa("volunteer は vol-un-TEER。")).toBe("volunteer は vol・un・「teer」。");
    expect(stressMarkupToJa("ひと休み（‖）。")).toBe("ひと休み。");
    expect(findStressMarkup(stressMarkupToJa("EL-e-phant、kan-ga-ROO"))).toEqual([]);
  });

  it("レッスンの データ（黒板・字幕・読み上げ・こつ・まとめ）に しるしが ない（L1〜1200）", () => {
    const bad: string[] = [];
    for (const l of LESSONS) for (const f of lessonStressFields(l)) if (hasStressMarkup(f.value)) bad.push(`L${l.lessonNo} ${f.path}: ${f.value.slice(0, 60)}`);
    expect(bad).toEqual([]);
  });

  it("QA の 例（L1189 toGETHer ‖・L1152 beLIEVE）: 作った 先生の 授業・まとめ動画にも ない", () => {
    for (const n of [516, 583, 818, 992, 1068, 1152, 1157, 1189]) expect(stressProblems(getLesson(n)!).problems).toEqual([]);
    const tl = buildTeacherTimeline(getLesson(1189)!);
    const board = tl.segments.flatMap((s) => s.slide.items);
    expect(board.join(" ").toLowerCase()).toContain("together…");
    expect(board.join(" ")).not.toMatch(/‖|GETH/);
    expect(JSON.stringify(buildRecapScript(getLesson(1152)!))).not.toMatch(/beLIEVE/);
  });

  it("ガード: しるしの ある 台本でも 黒板・字幕・声には 出ない", () => {
    const seg = withoutStressMarkup({ kind: "phonics", lang: "en", say: "ToGETHer ‖", subtitleEn: "ToGETHer ‖", subtitleJa: "toGETHer、ひと休み", slide: { title: "Sounds", items: ["toGETHer ‖"] } });
    expect(seg.say).toBe("Together…");
    expect(seg.slide?.items).toEqual(["Together…"]);
    expect(seg.subtitleJa).toBe("together（to・「geth」・er）、ひと休み");
    expect(cleanForSpeech("We beLIEVE that. EL-e-phant!")).toBe("We believe that. Elephant!");
  });

  it("レッスンの 見出しに 学校の ラベル（高校上級・中2・小1）を 出さない（改善ループ 124: ステージも 出さない。2 行に 切れて いた）", () => {
    for (const n of [1, 480, 1200]) {
      const data = offlineLesson(n) as LoadedLesson;
      const html = renderToStaticMarkup(<LessonPlayer data={data} offline={false} initial={{ step: 1 }} />);
      expect(html).toContain(`Lesson ${n}`);
      expect(html).not.toMatch(/ステージ\d/);
      expect(html).not.toContain(data.lesson.school.grade);
      expect(html).not.toMatch(/高校|中学|小学\d/);
    }
  });
});

describe("run19 P8: フォニックスの ボタン・下の メニュー", () => {
  /** スマホ（2れつ）の ボタン 1つの 中の はば（px）。390px の 画面で 約 133px */
  const BUTTON_INNER = 133;
  const SIZE: Record<string, number> = { "text-3xl": 30, "text-2xl": 24, "text-xl": 20, "text-lg": 18, "text-base": 16 };
  const width = (w: string) => {
    const cls = phonicsWordClass(w);
    const px = SIZE[cls.split(" ")[0]];
    const track = Number(/tracking-\[\.?(\d+)em\]/.exec(cls)?.[1] ?? 0) / 100;
    return w.length * px * (0.66 + track);
  };

  it("「thought」など ながい ことばも ボタンに 入る（字間 .3em を やめた）", () => {
    expect(phonicsWordClass("thought")).not.toContain(".3em");
    expect(width("thought")).toBeLessThanOrEqual(BUTTON_INNER);
    expect(phonicsWordClass("cat")).toContain("text-3xl");
    // ぜんぶの レッスンの ことば（1語・12もじ まで）が 入る。入らない ときも おりかえす（はみ出さない）
    const over = LESSONS.flatMap((l) => l.phonics.words).filter((w) => !/\s/.test(w) && w.length <= 12 && width(w) > BUTTON_INNER);
    expect(over).toEqual([]);
    expect(phonicsWordClass("internationalization")).toContain("[overflow-wrap:anywhere]");
  });

  it("レッスン・テストの とちゅうは 下の メニューを かくし、上に「◀ マップ」を おく", () => {
    expect(hidesBottomNav("/lesson/12")).toBe(true);
    expect(hidesBottomNav("/test/mini-1-5")).toBe(true);
    for (const p of ["/map", "/arena", "/dashboard", "/lesson", "/yearly", "/recap/1"]) expect(hidesBottomNav(p)).toBe(false);
    const html = renderToStaticMarkup(<LessonPlayer data={offlineLesson(30) as LoadedLesson} offline={false} initial={{ step: 2 }} />);
    expect(html).toContain("◀ マップ");
    expect(readFileSync(path.join(ROOT, "src/components/test/TestRunner.tsx"), "utf8")).toContain("◀ マップ");
    // ほかの 画面: いちばん 下の ボタンが メニュー（＋ iPhone の ホームバー）に かくれない
    // 改善ループ 13: よこむきの スマホで メニューが ひくく なる ので、余白は globals.css の .nav-pad（ふつうは 7rem）
    expect(readFileSync(path.join(ROOT, "src/app/layout.tsx"), "utf8")).toMatch(/<body className=\{`[^`]*\bnav-pad\b/);
    expect(readFileSync(path.join(ROOT, "src/app/globals.css"), "utf8")).toMatch(/\.nav-pad \{ padding-bottom: calc\(7rem \+ env\(safe-area-inset-bottom\)\); \}/);
  });
});

describe("run19 P9: 5・6年の レッスンの ながれ", () => {
  const flows = new Map<number, LessonStep[]>();
  const flow = (n: number) => flows.get(n) ?? flows.set(n, buildLessonFlow(getLesson(n)!)).get(n)!;

  it("1〜4年は いままでどおり（よもう なし・クイズ 8問）、5・6年は「きいて よもう」と クイズ 10問", () => {
    for (const n of [1, 200, 480, 800]) {
      expect(flow(n).some((s) => s.kind === "passage")).toBe(false);
      expect(quizSize(n)).toBe(8);
    }
    let withPassage = 0;
    for (let n = PASSAGE_FIRST_LESSON; n <= 1200; n++) {
      const f = flow(n);
      const i = f.findIndex((s) => s.kind === "passage");
      if (i >= 0) {
        withPassage++;
        expect(f[i - 1].kind).toBe("school_expressions");
        expect(passageProblems(f[i] as Extract<LessonStep, { kind: "passage" }>, `L${n}`)).toEqual([]);
      }
      const quiz = f.find((s) => s.kind === "quiz") as Extract<LessonStep, { kind: "quiz" }>;
      expect(quiz.questions.length).toBe(10);
    }
    expect(withPassage).toBeGreaterThanOrEqual(380); // 400 回の ほとんど（かいわの 行が たりない 回だけ なし）
  }, 120_000);

  it("5・6年の クイズは 絵を えらぶ 問題が はんぶん いか（1〜4年より すくない）", () => {
    const share = (from: number, to: number) => {
      let pic = 0;
      let all = 0;
      for (let n = from; n <= to; n += 7) {
        const quiz = flow(n).find((s) => s.kind === "quiz") as Extract<LessonStep, { kind: "quiz" }>;
        pic += quiz.questions.filter((q) => q.type === "listen_choose").length;
        all += quiz.questions.length;
      }
      return pic / all;
    };
    const older = share(801, 1200);
    expect(older).toBeLessThanOrEqual(0.5);
    expect(older).toBeLessThan(share(401, 800));
  }, 120_000);

  it("「きいて よもう」は もう ある かいわの 行だけ・おなじ レッスンなら いつも おなじ・しつもん 3つ", () => {
    const l = getLesson(874)!;
    const a = buildPassage(l, (n) => getLesson(n)?.conversation?.sceneJa);
    const b = buildPassage(l, (n) => getLesson(n)?.conversation?.sceneJa);
    expect(a).toEqual(b);
    expect(a!.mode).toBe("read");
    expect(a!.questions.map((q) => q.id)).toEqual(["p1", "p2", "p3"]);
    for (const line of a!.lines) expect(l.conversation!.lines.some((x) => x.en === line.en && x.ja === line.ja)).toBe(true);
    expect(buildPassage(getLesson(800)!)).toBeNull();
    expect(buildPassage(getLesson(801)!)?.mode).toBe("listen");
  });

  it("画面: 文章（listen は さいしょ かくす）→ しつもん → おわり・5・6年の カードと TPR", () => {
    const p = buildPassage(getLesson(801)!, (n) => getLesson(n)?.conversation?.sceneJa)!;
    const hidden = renderToStaticMarkup(<PassageReading mode={p.mode} lines={p.lines} questions={p.questions} onDone={() => {}} />);
    expect(hidden).toContain("▶ ぜんぶ きく");
    expect(hidden).not.toContain(p.lines[0].en.replace(/'/g, "&#x27;"));
    const shown = renderToStaticMarkup(<PassageReading mode={p.mode} lines={p.lines} questions={p.questions} onDone={() => {}} initial={{ shown: true }} />);
    for (const line of p.lines) expect(shown).toContain(line.speakerJa);
    const q1 = renderToStaticMarkup(<PassageReading mode={p.mode} lines={p.lines} questions={p.questions} onDone={() => {}} initial={{ phase: "questions", index: 0 }} />);
    expect(q1).toContain("この 文を いったのは だれ？");
    const data = offlineLesson(1000) as LoadedLesson;
    const card = data.items.find((i) => i.kind === "WORD")!;
    expect(renderToStaticMarkup(<Flashcards items={[card]} onDone={() => {}} older />)).toContain(card.text);
    const cmd = data.items.filter((i) => i.kind === "COMMAND");
    const tpr = renderToStaticMarkup(<TprDrill items={cmd} actions={{}} onDone={() => {}} older initial={{ round: cmd.length }} />);
    expect(tpr).toContain("Nice moves!");
    // ながれの ステップの 表示（STEP_LABEL「よもう」）
    expect(renderToStaticMarkup(<LessonPlayer data={offlineLesson(1001) as LoadedLesson} offline={false} initial={{ step: 0 }} />)).toContain("よもう");
  });
});
