/**
 * 改善ループ 22: レッスンの ステップが 出た とき さいしょに きこえる ことば（カード・めいれい・はつおん・クイズの 1問め）。
 * ループ 20 の prefetchSpeech は「つぎの ことば」だけ とって いて、ステップの 1つめは 出てから とりに いって いた
 * （3G で 先生の じゅぎょうの あとの 1まいめの カードが だまる・scripts/loop22-wordaudio.ts）。
 * LessonPlayer が 1つ まえの ステップの あいだに これを さきに とる。じゅんばんは それぞれの 画面と おなじ。
 */
import type { LearningItemDef } from "@/lib/domain/types";
import type { LessonStep } from "@/lib/curriculum/questions";
import { toPublic } from "@/lib/curriculum/publicQuestion";
import { emmaSaysRounds } from "@/lib/curriculum/variety";

export const STEP_FIRST_WORDS_MAX = 3;

export function stepFirstWords(step: LessonStep | undefined, byIds: (ids: string[] | undefined) => LearningItemDef[], lessonNo: number): string[] {
  if (!step) return [];
  const texts = (items: LearningItemDef[]) => items.map((x) => x.text);
  let out: string[] = [];
  switch (step.kind) {
    case "flashcards": {
      const items = byIds(step.itemIds);
      if (step.game === "find" && (step.findIds ?? []).length > 0) {
        // FindPictures: きく じゅんばんは 奇数ばんめ → 偶数ばんめ
        const finds = (step.findIds ?? []).flatMap((id) => items.filter((i) => i.id === id));
        out = texts([...finds.filter((_, n) => n % 2 === 1), ...finds.filter((_, n) => n % 2 === 0)]);
      } else out = texts(items);
      break;
    }
    case "tpr": {
      const items = byIds(step.itemIds);
      out = step.game === "emma_says"
        ? emmaSaysRounds(items.map((i) => i.id), lessonNo).flatMap((r) => texts(items.filter((i) => i.id === r.id)))
        : texts(items);
      break;
    }
    case "pronunciation":
      out = texts(byIds(step.itemIds));
      break;
    case "quiz":
      // 1問め・2問めだけ（LessonPlayer は 画面が かわる たびに よぶ）
      out = step.questions.slice(0, 2).flatMap((q) => toPublic(q).audioText ?? []);
      break;
    case "school_expressions":
      // 1・2年の「おとで えらぼう」: 1問めの 🔊 1・2・3（ListenPicks）。書く れんしゅうは 音から はじまらない
      out = step.mode === "listen" ? (step.listen?.[0]?.options ?? []).map((o) => o.text) : [];
      break;
    case "phonics":
      // タップで きく ことば（ブレンディング）の はじめの 2つ
      out = step.words.slice(0, 2).map((w, i) => step.spoken?.[i] || w);
      break;
    case "speed_listening":
      out = (step.rounds[0]?.questions ?? []).slice(0, 2).flatMap((q) => toPublic(q).audioText ?? []);
      break;
    default:
      out = [];
  }
  return [...new Set(out)].slice(0, STEP_FIRST_WORDS_MAX);
}
