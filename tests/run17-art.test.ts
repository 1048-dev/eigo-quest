import { existsSync, statSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { ART_BACKGROUNDS, ART_CHARACTERS, ART_MONSTERS, ART_WORLDS } from "@/lib/art/artManifest";
import { backgroundSrc, emmaSrc, hasEmmaArt, monsterSrc, portraitSrc, standingSrc, worldSrc } from "@/lib/art/renderedArt";
import { MONSTERS } from "@/lib/game/monsters";

const pub = (src: string) => path.join(process.cwd(), "public", src);

describe("run17: 3DCG 風の 絵（public/art）", () => {
  it("一覧に ある 絵は ぜんぶ ファイルが ある", () => {
    const srcs = [
      ...["haru", "riko", "kiko"].flatMap((id) => ["idle", "wave", "point", "cheer"].map((p) => standingSrc(id, p))),
      ...["happy", "excited", "worried", "sleepy", "cheer"].map((m) => standingSrc("birimo", undefined, m)),
      ...["rest", "talk", "wave", "point", "nod", "clap", "think", "open_hands", "mime"].map(emmaSrc),
      ...["haru", "riko", "kiko", "emma"].map((id) => portraitSrc(id)),
      ...MONSTERS.map((m) => monsterSrc(m.id)),
      ...["map", "dashboard", "arena", "gacha", "ranking", "lesson", "classroom", "welcome"].flatMap((b) => [backgroundSrc(b), backgroundSrc(b, true)]),
      ...Array.from({ length: 40 }, (_, i) => [worldSrc(i + 1), worldSrc(i + 1, true)]).flat(),
    ];
    for (const s of srcs) {
      expect(s, "絵が 見つからない").toBeTruthy();
      expect(existsSync(pub(s!)), s).toBe(true);
    }
    expect(ART_CHARACTERS.size).toBe(24);
    expect(ART_MONSTERS.size).toBe(100);
    expect(ART_BACKGROUNDS.size).toBe(8);
    expect(ART_WORLDS.size).toBe(40);
    expect(hasEmmaArt()).toBe(true);
  });

  it("ない 絵は undefined（SVG に もどる）・ない ポーズは 基本形", () => {
    expect(monsterSrc("mon-999")).toBeUndefined();
    expect(worldSrc(41)).toBeUndefined();
    expect(backgroundSrc("nowhere")).toBeUndefined();
    expect(portraitSrc("nobody")).toBeUndefined();
    expect(standingSrc("haru", "dance")).toBe("/art/characters/haru-idle.webp");
    expect(standingSrc("birimo", undefined, "angry")).toBe("/art/characters/birimo-happy.webp");
  });

  it("モンスター 100 まいの 合計は 8 MB 未満", () => {
    const all = [...ART_MONSTERS].map((id) => statSync(pub(monsterSrc(id)!)).size);
    expect(all.reduce((a, b) => a + b, 0)).toBeLessThan(8 * 1024 * 1024);
  });
});
