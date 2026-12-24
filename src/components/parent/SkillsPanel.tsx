"use client";
/**
 * 改善ループ 6: 「おうちの方」ページの 中で お子さまの 6つの力を 見る（レーダー・数字・おぼえた たんごの 推移・わすれかけの ことば）。
 * まえは その子を「えらんで」子どもの /dashboard を ひらいて いたので、見ただけで 端末で あそぶ 子が かわり、
 * つぎに あそんだ きょうだいの 記録が まざる おそれが あった。
 */
import { useEffect, useState } from "react";
import { FormMessage } from "@/components/account/Form";
import { MasteryRadar, TrendLine } from "@/components/dashboard/MasteryRadar";
import { apiGet } from "@/lib/api/client";
import { ParentOverviewResponseSchema, type ChildSkills } from "@/lib/api/contracts";
import { SKILLS, type Skill } from "@/lib/domain/types";
import { UNASKED_NOTE_JA } from "@/lib/report/recallNote";
import type { Guard } from "./ChildCard";

const LABEL: Record<Skill, string> = { SCHOOL_TEST: "学校テスト", PHONICS: "フォニックス", LISTENING: "リスニング", SPEAKING: "発音", VOCABULARY: "語彙", WRITING: "筆記・スペル" };

export function SkillsPanel({ childId, guard }: { childId: string; guard: Guard }) {
  const [skills, setSkills] = useState<ChildSkills | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let alive = true;
    void apiGet(`/api/parent/overview?skills=${encodeURIComponent(childId)}`, ParentOverviewResponseSchema).then((r) => {
      if (!alive || !guard(r)) return;
      if (r.ok && r.data.skills) setSkills(r.data.skills);
      else setError(r.error ?? "読み込めませんでした。時間をおいてもう一度お試しください。");
    });
    return () => { alive = false; };
  }, [childId, guard]);

  if (error) return <div className="mt-2"><FormMessage error={error} /></div>;
  if (!skills) return <p className="mt-2 text-center text-xs text-[var(--ink-2)]" role="status">読み込み中…</p>;
  const untried = new Set(skills.untried);
  return (
    <div className="mt-2 rounded-xl border border-[var(--sky)]/40 bg-black/25 p-3" data-testid="skills-panel">
      <p className="text-center text-xs text-[var(--ink-2)]">習ったことを、いま思い出せる度合いです。新しいことばが増えると、一時的に下がります。復習すると、また上がります。{UNASKED_NOTE_JA}</p>
      <MasteryRadar axes={SKILLS.map((s) => ({ key: s, label: LABEL[s], value: skills.scores[s] }))} />
      <dl className="grid grid-cols-3 gap-x-2 gap-y-1 text-center text-xs">
        {/* 改善ループ 128: まだ 1回も 出題されて いない 力は「0%」で なく「まだ」（1・2年の 筆記は ずっと 0% に 見えて いた） */}
        {SKILLS.map((s) => <div key={s}><dt className="text-[var(--ink-2)]">{LABEL[s]}</dt><dd className="font-black tabular-nums" data-testid={`parent-skill-${s}`}>{untried.has(s) ? <span className="text-[var(--ink-2)]">まだ</span> : `${skills.scores[s]}%`}</dd></div>)}
      </dl>
      {untried.size > 0 && <p className="mt-1 text-center text-xs text-[var(--ink-2)]" data-testid="parent-skill-untried">「まだ」は、まだ その力の問題が出ていない項目です。</p>}
      <h4 className="mt-3 text-sm font-black">おぼえた たんごの推移{skills.wordHistory.length > 0 && <span className="ml-1 text-xs text-[var(--ok)]">いま {skills.wordHistory.at(-1)!.total}こ</span>}</h4>
      <TrendLine points={skills.wordHistory.map((h) => ({ date: h.date, value: h.total }))} max={Math.max(1, skills.wordHistory.at(-1)?.total ?? 1)} unit="こ" label="おぼえた たんごの推移" />
      {skills.weakest.length > 0 && (
        <p className="mt-2 text-xs"><span className="font-black">忘れかけている表現：</span><span lang="en">{skills.weakest.join(" / ")}</span></p>
      )}
    </div>
  );
}
