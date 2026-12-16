/**
 * run19 P3・P4: ことば・うごきの 絵文字（ワールド 1〜40 は 1つずつ みなおした）と「絵を えらぶ 問題」の きまり。
 */
import { describe, expect, it } from "vitest";
import { LESSONS, getLesson, itemsInRange, itemsOfLesson } from "@/lib/curriculum";
import { EMOJI_REVIEWED_THROUGH, canPicture, isNewEmoji, isPictureEmoji, lessonEmojiProblems } from "@/lib/curriculum/emoji";
import { buildLessonFlow, buildTestQuestions, makeQuestion, seededRng, typesFor, type Question } from "@/lib/curriculum/questions";
import { ASSESSMENTS } from "@/lib/curriculum";
import type { LessonDef } from "@/lib/domain/types";

const reviewed = LESSONS.filter((l) => l.lessonNo <= EMOJI_REVIEWED_THROUGH);
const vocab = (n: number, en: string) => getLesson(n)!.vocab.find((v) => v.en === en)!;
const tpr = (n: number, en: string) => getLesson(n)!.tpr.find((t) => t.en === en)!;

function flowQuestions(l: LessonDef, seed: number): Question[] {
  return buildLessonFlow(l, seed).flatMap((s) => (s.kind === "quiz" ? s.questions : s.kind === "speed_listening" ? s.rounds.flatMap((r) => r.questions) : []));
}

describe("run19 P4: 絵文字の きまり", () => {
  it("Unicode 14 いこうの 絵文字を 見つける（QA の 例）・ふるい 絵文字は とおす", () => {
    for (const e of ["🩷", "🪽", "🫧", "🛝", "🪪", "🫴", "🫶", "🫳", "🫣", "🫡", "🫰", "🫙", "🪼", "🪺", "🫥", "🫨", "🫃", "🫢", "🟰", "🛞", "🛟", "🪭", "🫗", "🩶", "🫸", "🫷", "🫲", "🫱", "🪮", "🪈", "🐦‍🔥", "🍋‍🟩"]) {
      expect(isNewEmoji(e), e).toBe(true);
    }
    for (const e of ["👋", "🧑‍🤝‍🧑", "😮‍💨", "🪢", "🪥", "🦭", "🧮", "🪙", "🪑", "🩰", "🪶", "📇", "🔘", "1️⃣1️⃣"]) expect(isNewEmoji(e), e).toBe(false);
  });

  it("ただの 文字（11）・国旗は 絵に ならない。キーキャップは 絵", () => {
    expect(isPictureEmoji("11")).toBe(false);
    expect(isPictureEmoji("❝")).toBe(false);
    expect(isPictureEmoji("1️⃣1️⃣")).toBe(true);
    expect(isPictureEmoji("🔟")).toBe(true);
    expect(canPicture({ emoji: "🇬🇧" })).toBe(false);
    expect(canPicture({ emoji: "🍎", abstract: true })).toBe(false);
    expect(canPicture({ emoji: "🍎" })).toBe(true);
  });

  it(`L1〜${EMOJI_REVIEWED_THROUGH}: Unicode 14+・文字・国旗・レッスンの 中で おなじ 絵 が ない`, () => {
    expect(reviewed).toHaveLength(EMOJI_REVIEWED_THROUGH);
    expect(reviewed.flatMap(lessonEmojiProblems)).toEqual([]);
  });

  it("わざと 入れた まちがいを 見つける", () => {
    const l = structuredClone(getLesson(131)!);
    l.vocab = l.vocab.map((v) => ({ ...v, emoji: "📅", abstract: false }));
    l.tpr[0].emoji = "🫴";
    l.vocab.push({ en: "eleven", ja: "11", emoji: "11" });
    const p = lessonEmojiProblems(l).join("\n");
    expect(p).toMatch(/おなじ 絵「📅」/);
    expect(p).toMatch(/Unicode 14/);
    expect(p).toMatch(/絵文字で ない「11」/);
  });

  it("QA の 例が なおって いる", () => {
    expect(vocab(1, "hi").emoji).not.toBe("🙌");
    expect(vocab(1, "name").emoji).not.toBe("📛");
    expect(vocab(98, "glue").emoji).not.toBe("🧴");
    expect(vocab(142, "glue stick").emoji).not.toBe("🧴");
    expect(vocab(143, "stapler").emoji).not.toBe("📎");
    expect(vocab(141, "eraser").emoji).not.toBe("⬜");
    expect(vocab(139, "London").emoji).not.toMatch(/[\u{1F1E6}-\u{1F1FF}]/u);
    expect(tpr(4, "Stretch.").emoji).not.toBe("🙆");
    expect(tpr(68, "Shake your head.").emoji).not.toBe("🙅");
    expect(tpr(50, "Look on the table.").emoji).not.toBe("🔝");
    expect(tpr(71, "Count with me.").emoji).not.toBe("🔢");
    for (const en of ["eleven", "twelve", "thirteen", "fourteen", "fifteen"]) expect(isPictureEmoji(vocab(71, en).emoji), en).toBe(true);
    for (const en of ["sixteen", "seventeen", "eighteen", "nineteen", "twenty"]) expect(isPictureEmoji(vocab(72, en).emoji), en).toBe(true);
    for (const en of ["tomorrow", "goodbye", "see you"]) expect(vocab(2, en).abstract, en).toBe(true);
  });

  it("ワールド 6〜10（L151〜300）の QA の 例が なおって いる", () => {
    // L165 tour / map が おなじ 🗺️ → tour は 絵で えらばない
    expect(vocab(165, "tour").abstract).toBe(true);
    expect(canPicture(vocab(165, "map"))).toBe(true);
    // 国旗は つかわない（L251・253・254・269）
    for (const [n, en] of [[251, "Italy"], [251, "Egypt"], [253, "Australia"], [253, "Germany"], [254, "Canada"], [269, "France"]] as const) {
      expect(vocab(n, en).emoji, en).not.toMatch(/[\u{1F1E6}-\u{1F1FF}]/u);
      expect(vocab(n, en).abstract, en).toBe(true);
    }
    // ちがう 絵（QA の 例: 🗼 とうだい・🧴 ボトル／プラスチック・🏁 スタート・✝️ t・🛝 ブランコ・🙆 ストレッチ・🙅 くびを ふる・🎐 うちわ）
    expect(vocab(210, "lighthouse").emoji).not.toBe("🗼");
    expect(vocab(295, "bottle").emoji === "🧴" ? vocab(295, "bottle").abstract : true).toBe(true);
    expect(canPicture(vocab(274, "plastic"))).toBe(false);
    expect(tpr(243, "Start the race.").emoji).not.toBe("🏁");
    expect(tpr(152, "Make a small t with your arms.").emoji).not.toBe("✝️");
    expect(tpr(162, "Swing on the swing.").emoji).not.toBe("🛝");
    expect(tpr(166, "Wake up and stretch.").emoji).not.toBe("🙆");
    expect(tpr(208, "Shake your head.").emoji).not.toBe("🙅");
    expect(tpr(223, "Wave a fan.").emoji).not.toBe("🎐");
    // 曜日は かずの キーキャップで なく、絵で えらばない（L192〜194・207・264）
    for (const [n, en] of [[192, "Monday"], [192, "Tuesday"], [193, "Wednesday"], [193, "Thursday"], [194, "Friday"], [207, "Thursday"], [264, "Sunday"]] as const) {
      expect(vocab(n, en).abstract, `L${n} ${en}`).toBe(true);
    }
    // 30 は とけいで なく キーキャップ
    expect(vocab(246, "thirty").emoji).toBe("3️⃣0️⃣");
  });

  it("ワールド 11〜15（L301〜450）の QA の 例が なおって いる", () => {
    // L363 sea / wave・L434 tug-of-war / rope・L448 drawing / color が おなじ 絵 → 1つは 絵で えらばない
    expect(vocab(363, "sea").abstract).toBe(true);
    expect(canPicture(vocab(363, "wave"))).toBe(true);
    expect(vocab(434, "tug-of-war").abstract).toBe(true);
    expect(canPicture(vocab(434, "rope"))).toBe(true);
    expect(vocab(448, "drawing").emoji).not.toBe(vocab(448, "color").emoji);
    // ちがう 絵（🗼 とうだい・🧴 のり／すいとう・🧻 タオル／ナプキン・🦯 ぼう・🏁 スタート・🖐️ 6ぽん・🙆 ストレッチ・🙅 くびを ふる・📛 バッジ）
    expect(vocab(365, "lighthouse").emoji).not.toBe("🗼");
    expect(vocab(380, "lighthouse keeper").emoji).not.toBe("🗼");
    expect(vocab(305, "glue").emoji).not.toBe("🧴");
    expect(canPicture(vocab(433, "water bottle"))).toBe(false);
    expect(vocab(371, "towel").emoji).not.toBe("🧻");
    expect(vocab(410, "napkin").emoji).not.toBe("🧻");
    expect(vocab(429, "stick").emoji).not.toBe("🦯");
    expect(canPicture(vocab(381, "badge"))).toBe(false);
    expect(tpr(303, "Start running.").emoji).not.toBe("🏁");
    expect(tpr(354, "Hold up six fingers.").emoji).toBe("6️⃣");
    expect(tpr(341, "Wake up and stretch.").emoji).not.toBe("🙆");
    expect(tpr(368, "Shake your head.").emoji).not.toBe("🙅");
    expect(vocab(397, "thousand").emoji).toBe("1️⃣0️⃣0️⃣0️⃣");
    // 絵に できない ことば（QA の 例: kind・あじ・曜日）
    for (const [n, en] of [[323, "kind"], [409, "spicy"], [409, "bitter"], [417, "Sunday"], [352, "December"], [439, "same"]] as const) {
      expect(vocab(n, en).abstract, `L${n} ${en}`).toBe(true);
    }
  });

  it("ワールド 16〜20（L451〜600）の QA の 例が なおって いる", () => {
    // L561 invention / light bulb が おなじ 💡 → invention は 絵で えらばない
    expect(vocab(561, "invention").abstract).toBe(true);
    expect(canPicture(vocab(561, "light bulb"))).toBe(true);
    // ちがう 絵（🎱 ビンゴ・🎡 かざぐるま・📯 ふえ・🧢 ペットボトルの ふた・♨️ オーブン・🧽 けしゴム・🧴 のり・🏁 かけっこ・🍡 マシュマロ・🧻 てを ふく）
    expect(canPicture(vocab(506, "bingo"))).toBe(false);
    expect(vocab(506, "bingo").emoji).not.toBe("🎱");
    expect(vocab(550, "pinwheel").emoji).not.toBe("🎡");
    expect(vocab(554, "whistle").emoji).not.toBe("📯");
    expect(tpr(554, "Blow the whistle!").emoji).not.toBe("📯");
    expect(vocab(564, "bottle cap").emoji).not.toBe("🧢");
    expect(vocab(552, "oven").emoji).not.toBe("♨️");
    expect(vocab(534, "eraser").emoji).not.toBe("🧽");
    expect(vocab(545, "glue").emoji).not.toBe("🧴");
    expect(vocab(522, "race").emoji).not.toBe("🏁");
    expect(vocab(456, "marshmallow").emoji).not.toBe("🍡");
    expect(tpr(452, "Dry your hands.").emoji).not.toBe("🧻");
    expect(vocab(457, "stamp").emoji).not.toBe("🏷️");
    expect(vocab(550, "stick").emoji).toBe("🪵");
    // QA の ポーズ: 🙆 ストレッチ／うなずく・🙅 くびを ふる・🙌 ハイタッチ・🔢 かぞえる
    expect(tpr(468, "Stretch your arms.").emoji).not.toBe("🙆");
    expect(tpr(528, "Nod your head.").emoji).toBe("↕️");
    expect(tpr(473, "Shake your head.").emoji).toBe("↔️");
    expect(tpr(465, "Give me a high five.").emoji).toBe("✋");
    expect(tpr(492, "Count the planets.").emoji).not.toBe("🔢");
    // Unicode 14+（🪭・🪪・🪺・🟰・🫶）
    expect(tpr(471, "Fan yourself.").emoji).not.toBe("🪭");
    expect(tpr(515, "Hold up your record card.").emoji).toBe("📇");
    expect(vocab(523, "nest").abstract).toBe(true);
    expect(vocab(533, "same").emoji).toBe("👯");
    expect(tpr(537, "Make a heart with your hands.").emoji).toBe("💗");
    // 絵に できない ことば
    for (const [n, en] of [[452, "yesterday"], [486, "tomorrow"], [496, "someday"], [499, "because"], [519, "season"], [572, "Saturday"], [591, "kind"], [597, "proud"]] as const) {
      expect(vocab(n, en).abstract, `L${n} ${en}`).toBe(true);
    }
  });

  it("ワールド 21〜25（L601〜750）の QA の 例が なおって いる", () => {
    // L664 measure / ruler が おなじ 📏 → measure は 絵で えらばない
    expect(vocab(664, "measure").abstract).toBe(true);
    expect(canPicture(vocab(664, "ruler"))).toBe(true);
    // L682 stem / sprout が おなじ 🌱・root が 🥕（にんじん）→ stem・root は 絵で えらばない
    expect(vocab(682, "stem").abstract).toBe(true);
    expect(canPicture(vocab(682, "sprout"))).toBe(true);
    expect(vocab(682, "root").abstract).toBe(true);
    // ちがう 絵（🍂 きつね・♨️ ホットプレート／ゆげ・🧴 かみを あらう・🧻 てを ふく・🧢 かかりの ひと・🎯 ビンゴ・🔢 ダイヤル／かぞえる）
    expect(vocab(639, "fox").emoji).toBe("🦊");
    expect(vocab(662, "hot plate").emoji).not.toBe("♨️");
    expect(vocab(671, "steam").emoji).not.toBe("♨️");
    expect(tpr(671, "Turn into steam and float up!").emoji).not.toBe("♨️");
    expect(tpr(617, "Pretend to wash your hair.").emoji).not.toBe("🧴");
    expect(tpr(678, "Wipe your muddy hands.").emoji).not.toBe("🧻");
    expect(vocab(701, "staff").abstract).toBe(true);
    expect(canPicture(vocab(700, "bingo"))).toBe(false);
    expect(tpr(602, "Dial the number.").emoji).not.toBe("🔢");
    expect(tpr(656, "Count to three on your fingers.").emoji).toBe("3️⃣");
    expect(vocab(615, "stamp").emoji).not.toBe("🏷️");
    expect(tpr(601, "Climb the stairs.").emoji).toBe("⬆️");
    // QA の ポーズ: 🙆 ストレッチ・🙅 くびを ふる・🙂／😌 うなずく・🙌 ハイタッチ
    expect(tpr(641, "Wake up and stretch.").emoji).toBe("🙌");
    expect(tpr(639, "Shake your head if you don't.").emoji).toBe("↔️");
    expect(tpr(613, "Nod your head.").emoji).toBe("↕️");
    expect(tpr(728, "Give your friend a high five.").emoji).toBe("✋");
    // Unicode 14+（🪪・🫳・🫣・🫴・🛟・🟰・🪺・🪽・🐦‍⬛・🫰・🫥）
    expect(vocab(640, "card").emoji).toBe("📇");
    expect(vocab(652, "save").emoji).not.toBe("🛟");
    expect(vocab(686, "same").emoji).toBe("👯");
    expect(vocab(744, "crow").emoji).toBe("🐦");
    expect(vocab(741, "wings").emoji).not.toBe("🪽");
    expect(vocab(748, "disappear").emoji).not.toBe("🫥");
    for (const n of [657, 733, 744]) expect(vocab(n, "nest").abstract, `L${n} nest`).toBe(true);
    // 絵に できない ことば
    for (const [n, en] of [[601, "message"], [605, "Saturday"], [623, "soon"], [637, "kind"], [653, "sadly"], [699, "twice"], [715, "finally"], [729, "probably"]] as const) {
      expect(vocab(n, en).abstract, `L${n} ${en}`).toBe(true);
    }
  });

  it("ワールド 26〜30（L751〜900）の QA の 例が なおって いる", () => {
    // ちがう 絵: 🗼 とうだい・🕊️ つる／カモメ・♨️ ゆげ・🎯 けんだま・🌀 こま・🧑‍✈️ うんてんしゅ・📮 とうこう・⛩️ もん
    for (const n of [839, 841]) expect(vocab(n, "lighthouse").emoji, `L${n}`).not.toBe("🗼");
    expect(vocab(827, "paper crane").emoji).not.toBe("🕊️");
    expect(tpr(811, "Spread your arms like a crane.").emoji).not.toBe("🕊️");
    expect(vocab(847, "seagull").emoji).toBe("🐦");
    expect(vocab(809, "steam").emoji).not.toBe("♨️");
    expect(canPicture(vocab(781, "spring"))).toBe(true); // おんせんの むらの「おんせん」は ♨️ で よい
    expect(canPicture(vocab(830, "kendama"))).toBe(false);
    expect(canPicture(vocab(864, "top"))).toBe(false);
    expect(vocab(873, "driver").abstract).toBe(true);
    expect(vocab(888, "post").abstract).toBe(true);
    expect(vocab(764, "gate").emoji).toBe("🚪");
    // QA の ポーズ・ゆび: 🙆 ストレッチ／うなずく・🙅 くびを ふる・🖐️ ハイタッチ／9ほん・🔢 かぞえる
    expect(tpr(756, "Stretch your arms up high.").emoji).toBe("🙌");
    expect(tpr(846, "Nod if you agree.").emoji).toBe("↕️");
    expect(tpr(768, "Shake your head. Not me!").emoji).toBe("↔️");
    expect(tpr(807, "Cross your arms if it's false.").emoji).toBe("🙅"); // バツの ポーズは ただしい
    expect(tpr(755, "Give your friend a high five.").emoji).toBe("✋");
    expect(tpr(807, "Show me nine fingers.").emoji).toBe("9️⃣");
    expect(tpr(790, "Count the hands.").emoji).toBe("🧮");
    expect(tpr(780, "Look! Stop! Come here! Go!").emoji).toBe("👀");
    // Unicode 14+（🫶・🪽・🫨・🫄・🟰・🪺・🫢・🫡・🛞・🛝）
    expect(tpr(759, "Put your hand on your heart.").emoji).toBe("💗");
    expect(vocab(772, "wing").emoji).toBe("🪶");
    expect(vocab(773, "shake").emoji).not.toBe("🫨");
    expect(vocab(783, "stomach").abstract).toBe(true);
    for (const [n, en] of [[812, "same"], [846, "the same"]] as const) expect(vocab(n, en).emoji, `L${n}`).toBe("👯");
    expect(vocab(828, "nest").abstract).toBe(true);
    expect(tpr(841, "Salute like a captain.").emoji).not.toBe("🫡");
    expect(tpr(882, "Draw a bag with wheels.").emoji).toBe("🧳");
    expect(tpr(893, "Slide down like Birimo.").emoji).not.toBe("🛝");
    // おなじ 絵: doctor／nurse 🧑‍⚕️
    expect(vocab(877, "doctor").emoji).toBe("🧑‍⚕️");
    expect(vocab(877, "nurse").abstract).toBe(true);
    // 絵に できない ことば
    for (const [n, en] of [[757, "exciting"], [765, "solution"], [794, "Wednesday"], [821, "season"], [829, "never"], [861, "fact"], [871, "future"], [890, "technology"]] as const) {
      expect(vocab(n, en).abstract, `L${n} ${en}`).toBe(true);
    }
  });

  it("ワールド 31〜35（L901〜1050）の QA の 例が なおって いる", () => {
    // QA の L933: oasis／date palm の おなじ 🌴
    expect(canPicture(vocab(933, "oasis"))).toBe(false);
    expect(canPicture(vocab(933, "date palm"))).toBe(true);
    expect(tpr(933, "Pick a sweet date from the tree.").emoji).not.toBe("🌴");
    // ちがう 絵: 🗼 やぐら／かんせいとう・🦯 つえ・🪀 こま・♨️ ゆげ・🧴 ボトル／のり・🔒 シートベルト・🧻 ナプキン・🛗 エスカレーター・🕊️ とぶ
    expect(vocab(906, "tower").abstract).toBe(true);
    expect(vocab(991, "control tower").abstract).toBe(true);
    expect(vocab(902, "walking stick").emoji).not.toBe("🦯");
    expect(tpr(902, "Walk with a walking stick.").emoji).not.toBe("🦯");
    expect(vocab(904, "spinning top").abstract).toBe(true);
    expect(vocab(961, "steam").emoji).not.toBe("♨️");
    expect(canPicture(vocab(964, "hot spring"))).toBe(true); // おんせんは ♨️ で よい
    for (const [n, en] of [[954, "liter"], [1018, "glue stick"], [1042, "reusable bottle"]] as const) {
      expect(vocab(n, en).emoji, `L${n} ${en}`).not.toBe("🧴");
      expect(vocab(n, en).abstract, `L${n} ${en}`).toBe(true);
    }
    expect(vocab(996, "seat belt").emoji).not.toBe("🔒");
    expect(tpr(996, "Fasten your seat belt! Click!").emoji).not.toBe("🔒");
    expect(tpr(1012, "Put your napkin on your lap!").emoji).not.toBe("🧻");
    expect(tpr(998, "Ride the escalator. Hold the handrail!").emoji).not.toBe("🛗");
    expect(tpr(1020, "Spread your arms like wings and fly!").emoji).toBe("🦅");
    expect(vocab(997, "customs").emoji).toBe("🛃");
    // QA の ポーズ・ゆび: 🙆 ストレッチ／くびを ふる・🙅 くびを ふる・🙌 ハイタッチ・🖐️ 4ほん・🔢 かぞえる・🙂 うなずく
    expect(tpr(1023, "Stretch your arms up high and relax!").emoji).toBe("🙌");
    expect(tpr(1002, "Shake your head and say, “Not at all!”").emoji).toBe("↔️");
    for (const [n, en] of [[979, "Shake your head. Not now!"], [1008, "Shake your head. It's still broken."], [1042, "Shake your head and say, “No straw, thank you!”"]] as const) {
      expect(tpr(n, en).emoji, `L${n}`).toBe("↔️");
    }
    expect(tpr(970, "Cross your arms for false.").emoji).toBe("🙅"); // バツの ポーズは ただしい
    expect(tpr(922, "Support your friend with a high five.").emoji).toBe("✋");
    expect(tpr(1010, "Give a big high five. Problem solved!").emoji).toBe("✋");
    expect(tpr(1014, "Hold up four fingers for four children!").emoji).toBe("4️⃣");
    for (const [n, en] of [[928, "Count your words on your fingers."], [1030, "Count your ideas. First, second, finally!"], [1039, "Count the votes: one, two, three!"]] as const) {
      expect(tpr(n, en).emoji, `L${n}`).toBe("🧮");
    }
    expect(tpr(1022, "Nod and say, “I see your point.”").emoji).toBe("↕️");
    for (const n of [930, 960, 990, 1020, 1050]) expect(tpr(n, "Look! Stop! Come here! Go!").emoji, `L${n}`).toBe("👀");
    // Unicode 14+（🪽・🫨・🫸・🫧・🫲・🫱・🪮・🛝・🪺・🪪）
    expect(vocab(991, "wing").emoji).toBe("🪶");
    expect(vocab(966, "earthquake").emoji).not.toBe("🫨");
    expect(vocab(977, "push").emoji).not.toBe("🫸");
    expect(tpr(963, "Watch it bubble up! Whoosh!").emoji).not.toBe("🫧");
    expect(tpr(1025, "Hold out one hand. On the one hand!").emoji).toBe("✋");
    expect(tpr(1025, "Now the other hand. On the other hand!").emoji).toBe("🤚");
    expect(tpr(1032, "Brush the dog's fur.").emoji).not.toBe("🪮");
    expect(vocab(1038, "playground").emoji).not.toBe("🛝");
    expect(tpr(1038, "Draw a slide on the other side.").emoji).not.toBe("🛝");
    expect(vocab(1043, "cage").emoji).not.toBe("🪺");
    expect(vocab(1049, "dome").emoji).not.toBe("🫧");
    expect(tpr(922, "Hold up your respect card.").emoji).toBe("📇");
    // おなじ 絵: camel／caravan 🐪・tree／forest 🌳・homework／bookshelf 📚
    expect(vocab(936, "caravan").abstract).toBe(true);
    expect(vocab(1043, "forest").emoji).toBe("🌲");
    // 絵に できない ことば
    for (const [n, en] of [[905, "past"], [919, "electricity"], [934, "climate"], [962, "layer"], [970, "disaster"], [1003, "entrance"], [1022, "fact"], [1031, "rights"], [1043, "freedom"], [1048, "debate"]] as const) {
      expect(vocab(n, en).abstract, `L${n} ${en}`).toBe(true);
    }
  });

  it("ワールド 36〜40（L1051〜1200）の QA の 例が なおって いる", () => {
    // おなじ 絵: giant squid／vampire squid 🦑・moon／crescent moon・sunrise／dawn・knitting／yarn・letter／envelope
    expect(canPicture(vocab(1055, "giant squid"))).toBe(true);
    expect(canPicture(vocab(1055, "vampire squid"))).toBe(false);
    expect(canPicture(vocab(1083, "moon"))).toBe(false);
    expect(canPicture(vocab(1126, "dawn"))).toBe(false);
    expect(vocab(1118, "yarn").emoji).toBe("🧶");
    expect(canPicture(vocab(1118, "knitting"))).toBe(false);
    expect(canPicture(vocab(1137, "envelope"))).toBe(false);
    // ちがう 絵: 🧴 ボトル／プラスチック・🏁 ちょうせん／おわり・🎡 ルーレット・📯 クラクション・🙌 ハイタッチ・🙆／🙅・🖐️ 6ぽん・🔢 かぞえる
    for (const [n, en] of [[1077, "plastic"], [1148, "plastic"], [1158, "water bottle"]] as const) {
      expect(vocab(n, en).emoji, `L${n} ${en}`).not.toBe("🧴");
      expect(vocab(n, en).abstract, `L${n} ${en}`).toBe(true);
    }
    expect(tpr(1077, "Hold up your own water bottle.").emoji).toBe("✋");
    expect(tpr(1158, "Drink from your bottle!").emoji).not.toBe("🧴");
    for (const [n, en] of [[1065, "challenge"], [1099, "happy ending"], [1197, "ending"], [1196, "wheel"]] as const) {
      expect(vocab(n, en).abstract, `L${n} ${en}`).toBe(true);
    }
    expect(tpr(1196, "Spin the topic wheel!").emoji).not.toBe("🎡");
    expect(tpr(1144, "Honk the horn! Beep beep!").emoji).not.toBe("📯");
    for (const [n, en] of [[1159, "High-five your teammate!"], [1191, "Give your friend a high five!"]] as const) {
      expect(tpr(n, en).emoji, `L${n}`).toBe("✋");
    }
    for (const [n, en] of [[1165, "Nod if you agree!"], [1184, "Nod and answer!"], [1071, "Nod and say, “Thank you for asking!”"], [1120, "Nod, nod, nod!"]] as const) {
      expect(tpr(n, en).emoji, `L${n}`).toBe("↕️");
    }
    expect(vocab(1120, "nod").emoji).not.toBe("🙆");
    expect(tpr(1173, "Stretch up tall!").emoji).toBe("🙌");
    expect(tpr(1129, "Shake your head politely and smile!").emoji).toBe("↔️");
    expect(tpr(1154, "Shake your head politely!").emoji).toBe("↔️");
    expect(tpr(1175, "Hold up six fingers!").emoji).toBe("6️⃣");
    for (const [n, en] of [[1078, "Count the words on your fingers."], [1149, "Count on your fingers!"], [1187, "Count to three in three languages!"]] as const) {
      expect(tpr(n, en).emoji, `L${n}`).toBe("🧮");
    }
    expect(tpr(1095, "Count your wishes on three fingers!").emoji).toBe("3️⃣");
    expect(vocab(1149, "clipboard").emoji).toBe("📋");
    expect(vocab(1141, "globe").emoji).toBe("🌍");
    expect(vocab(1172, "forest").emoji).toBe("🌲");
    expect(vocab(1125, "poster").emoji).toBe("🪧");
    for (const n of [1080, 1110, 1140, 1170, 1200]) expect(tpr(n, "Look! Stop! Come here! Go!").emoji, `L${n}`).toBe("👀");
    // Unicode 14+（🫧・🪼・🪺・🫨・🪽・🫥・🛝・🫢・🪈・🫶・🟰・🫙）
    expect(vocab(1051, "submarine").emoji).not.toBe("🫧");
    expect(vocab(1054, "soft body").emoji).not.toBe("🪼");
    expect(vocab(1055, "pearl").emoji).not.toBe("🫧");
    expect(vocab(1085, "nest").emoji).toBe("🐣");
    expect(tpr(1091, "Flap your big golden wings slowly.").emoji).toBe("🪶");
    expect(vocab(1093, "invisible").emoji).not.toBe("🫥");
    expect(tpr(1099, "Slide down the story hill!").emoji).toBe("🤸");
    expect(vocab(1116, "flute").emoji).not.toBe("🪈");
    expect(tpr(1190, "Play the flute!").emoji).not.toBe("🪈");
    expect(vocab(1155, "tie").emoji).not.toBe("🟰");
    expect(vocab(1191, "jar").emoji).not.toBe("🫙");
    expect(tpr(1156, "Share with your friend!").emoji).not.toBe("🫶");
    // ただの 記号は 絵で えらばない（❝ は 絵文字で ない）
    expect(isPictureEmoji(vocab(1134, "quotation marks").emoji)).toBe(true);
    for (const [n, en] of [[1051, "porthole"], [1069, "ending"], [1121, "fork in the path"], [1175, "look back"], [1189, "decade"]] as const) {
      expect(vocab(n, en).abstract, `L${n} ${en}`).toBe(true);
    }
    // 絵に できない ことば
    for (const [n, en] of [[1056, "curious"], [1059, "reliable"], [1084, "legend"], [1123, "regret"], [1153, "evidence"], [1154, "rebuttal"], [1165, "agreement"], [1188, "future"], [1195, "truth"], [1198, "understanding"]] as const) {
      expect(vocab(n, en).abstract, `L${n} ${en}`).toBe(true);
    }
  });
});

describe("run19 P3: 絵を えらぶ 問題", () => {
  it("絵に できない ことばは 絵を えらぶ 形式に ならない（音を きいて いみを えらぶ）", () => {
    const monday = itemsOfLesson(getLesson(131)!).find((i) => i.text === "Monday")!;
    expect(monday.abstract).toBe(true);
    expect(typesFor(monday, false)).not.toContain("listen_choose");
    const q = makeQuestion(monday, "listen_choose", itemsOfLesson(getLesson(131)!), seededRng(1), 0);
    expect(q.type).toBe("meaning_choose");
    expect(q.audioText).toBe("Monday");
  });

  it("L131・L132 の 曜日・L71〜72 の 数は おなじ 絵が ならばない", () => {
    for (const n of [71, 72, 131, 132, 165, 192, 193, 251, 253, 363, 434, 442, 448, 457, 461, 489, 546, 561, 631, 664, 682, 706, 746, 812, 846, 877, 933, 936, 943, 1043, 1046, 1055, 1063, 1083, 1112, 1113, 1118, 1126, 1137]) {
      const l = getLesson(n);
      if (!l) continue;
      for (const seed of [1, 2, 3, 42]) {
        for (const q of flowQuestions(l, seed).filter((x) => x.type === "listen_choose")) {
          const labels = (q.choices ?? []).map((c) => c.label);
          expect(new Set(labels).size, `L${n} ${labels.join(" ")}`).toBe(labels.length);
        }
      }
    }
  });

  it("レッスン・テストの 絵を えらぶ 問題は 絵に できる ことばだけ・選択肢は ぜんぶ ちがう 絵文字", () => {
    // ぜんぶの 項目を 1かいだけ ひく（L1〜1200 ぜんぶを しらべるので、もんだいごとに さがすと おそい）
    const byId = new Map(itemsInRange(1, 1200).map((i) => [i.id, i]));
    const check = (q: Question, where: string) => {
      if (q.type !== "listen_choose") return;
      const item = byId.get(q.itemId!)!;
      expect(canPicture(item), `${where} ${q.itemId}`).toBe(true);
      const labels = (q.choices ?? []).map((c) => c.label);
      expect(labels.every(isPictureEmoji), `${where} ${labels.join(" ")}`).toBe(true);
      expect(new Set(labels).size, `${where} ${labels.join(" ")}`).toBe(labels.length);
    };
    for (const l of reviewed) for (const seed of [l.lessonNo, 7]) flowQuestions(l, seed).forEach((q) => check(q, `L${l.lessonNo}`));
    for (const a of ASSESSMENTS.filter((x) => x.rangeEnd <= EMOJI_REVIEWED_THROUGH)) {
      for (const seed of [1, 2]) buildTestQuestions(a, { seed }).forEach((q) => check(q, a.id));
      buildTestQuestions(a, { seed: 3, arenaMode: "LISTENING" }).forEach((q) => check(q, `${a.id} LISTENING`));
    }
  }, 120_000);
});
