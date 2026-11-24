import { describe, expect, it } from "vitest";
import { ASSISTANT_CHATS } from "@/content/services/autoAssistant";
import { CHAT_TIMING, beamPath, chatFrame, chatSchedule, chatScroll, typingTime, wordsOf } from "./assistantChat";

const TURNS = [
  { from: "customer" as const, text: "Hi there, open Saturday?" },
  { from: "assistant" as const, text: "Yes we are open.", looks: ["hours", "tone"] },
];

describe("chatSchedule", () => {
  const plan = chatSchedule(TURNS);

  it("types the customer's message, sends it, then thinks with one look-up after another", () => {
    const typed = typingTime(TURNS[0]!.text);
    expect(typed).toBe(Math.max(CHAT_TIMING.typeMin, TURNS[0]!.text.length * CHAT_TIMING.char));
    expect(plan.turns[0]).toEqual({ start: 700, shown: 700 + typed + 320, lookups: [], end: 700 + typed + 320, tags: 700 + typed + 320 });
    const think = plan.turns[0]!.shown + CHAT_TIMING.afterCustomer;
    expect(plan.turns[1]!.start).toBe(think);
    expect(plan.turns[1]!.lookups).toEqual([think + 450, think + 450 + 720]);
    expect(plan.turns[1]!.shown).toBe(think + 450 + 2 * 720 + 250);
    expect(plan.turns[1]!.end).toBe(plan.turns[1]!.shown + 4 * CHAT_TIMING.word);
  });

  it("pops the outcome after the last tags, then the saved line, then rests", () => {
    expect(plan.outcome).toBe(plan.turns[1]!.tags + CHAT_TIMING.outcome);
    expect(plan.saved).toBe(plan.outcome + CHAT_TIMING.outcomePop + CHAT_TIMING.saved);
    expect(plan.total).toBe(plan.end + CHAT_TIMING.rest);
  });

  it("keeps a long message from typing for ever", () => {
    expect(typingTime("x".repeat(500))).toBe(CHAT_TIMING.typeMax);
  });

  it("plays every example conversation in under half a minute", () => {
    for (const chat of ASSISTANT_CHATS) expect(chatSchedule(chat.turns).total).toBeLessThan(30_000);
  });
});

describe("chatFrame", () => {
  const plan = chatSchedule(TURNS);
  const at = (t: number) => chatFrame(TURNS, plan, t);

  it("starts empty", () => {
    const frame = at(0);
    expect(frame.phase).toBe("idle");
    expect(frame.turns.every((turn) => !turn.shown)).toBe(true);
    expect(frame.composer).toBeNull();
  });

  it("types the message into the box, then sends it", () => {
    const half = plan.turns[0]!.start + typingTime(TURNS[0]!.text) / 2;
    expect(at(half)).toMatchObject({ phase: "typing", composer: { turn: 0, chars: Math.floor(TURNS[0]!.text.length / 2), ready: false } });
    expect(at(plan.turns[0]!.shown - 10).composer).toMatchObject({ chars: TURNS[0]!.text.length, ready: true });
    expect(at(plan.turns[0]!.shown).turns[0]!.shown).toBe(true);
    expect(at(plan.turns[0]!.shown).composer).toBeNull();
  });

  it("lights the look-ups one at a time with a beam travelling to the chat", () => {
    const [first, second] = plan.turns[1]!.lookups as [number, number];
    expect(at(first - 1)).toMatchObject({ phase: "thinking", beam: null });
    expect(at(first + 360).turns[1]).toMatchObject({ thinking: true, lit: 1 });
    expect(at(first + 360).beam).toEqual({ turn: 1, index: 0, progress: 0.5 });
    expect(at(second + 10).turns[1]!.lit).toBe(2);
  });

  it("writes the answer word by word, then its tags, then is done", () => {
    const { shown, end, tags } = plan.turns[1]!;
    expect(at(shown + CHAT_TIMING.word * 1.5)).toMatchObject({ phase: "answering" });
    expect(at(shown + CHAT_TIMING.word * 1.5).turns[1]!.words).toBe(1.5);
    expect(at(end).turns[1]).toMatchObject({ words: wordsOf(TURNS[1]!.text).length, tags: false, thinking: false });
    expect(at(tags)).toMatchObject({ phase: "done" });
    expect(at(tags).turns[1]!.tags).toBe(true);
  });

  it("pops the outcome in, then the saved line", () => {
    expect(at(plan.outcome).outcome).toBe(0);
    expect(at(plan.outcome + CHAT_TIMING.outcomePop / 2).outcome).toBe(0.5);
    expect(at(plan.saved - 1).saved).toBe(false);
    expect(at(plan.saved)).toMatchObject({ outcome: 1, saved: true });
  });
});

describe("beamPath", () => {
  it("leaves the brain level and arrives level in the chat", () => {
    expect(beamPath({ x: 100, y: 200 }, { x: 500, y: 120.04 })).toBe("M100 200 C300 200 300 120 500 120");
  });

  it("keeps a little curve when the two are close", () => {
    expect(beamPath({ x: 0, y: 0 }, { x: 10, y: 40 })).toBe("M0 0 C24 0 -14 40 10 40");
  });
});

describe("chatScroll", () => {
  it("stays at the top until the newest message reaches the bottom of the window", () => {
    expect(chatScroll(200, 420)).toBe(0);
    expect(chatScroll(402, 420)).toBe(0);
  });

  it("then scrolls so the newest message sits just above the bottom", () => {
    expect(chatScroll(600.4, 420)).toBe(198);
  });
});
