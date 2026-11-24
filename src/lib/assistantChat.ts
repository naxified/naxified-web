// AI Automation, "Your AI Assistant": when each part of an example conversation plays, in milliseconds from the start
// of the conversation, and what the chat shows at any moment. The customer's message types itself into the chat's
// box and is sent; the assistant thinks, looking things up in the business brain one after another; its answer comes
// in word by word and its tags pop under it; after the last turn the outcome (a booking, or the chat passed to a
// person) pops in, then the line that says where it was saved. The component only writes what `chatFrame` returns.

export const CHAT_TIMING = {
  /** the empty chat before the first message types in */
  lead: 700,
  /** one character typed in the chat's box, and the shortest and longest a message takes to type */
  char: 32,
  typeMin: 700,
  typeMax: 2000,
  /** from the last character to the message sent */
  send: 320,
  /** after a customer's message, before the assistant starts thinking */
  afterCustomer: 450,
  /** the assistant thinking before its first look-up, each look-up, and after the last */
  think: 450,
  lookup: 720,
  afterLookups: 250,
  /** one word of the answer */
  word: 62,
  /** from the last word to the tags under it */
  tags: 220,
  /** after an answer, before the customer types again */
  afterAssistant: 900,
  /** from the last turn to the outcome, how long it takes to pop in, then the saved line */
  outcome: 500,
  outcomePop: 700,
  saved: 450,
  /** the finished conversation rests this long before the next one */
  rest: 4200,
} as const;

export type ChatTiming = { [K in keyof typeof CHAT_TIMING]: number };

export type ChatTurnShape = { from: "customer" | "assistant"; text: string; looks?: readonly unknown[] };

export type TurnTimes = {
  /** the customer starts typing, or the assistant starts thinking */
  start: number;
  /** the message shows: sent by the customer, or the assistant's first word */
  shown: number;
  /** when each look-up starts (assistant only) */
  lookups: number[];
  /** the last word is in (the message's full length) */
  end: number;
  /** the tags pop under the answer (assistant only; equal to `end` for the customer) */
  tags: number;
};

export type ChatSchedule = { turns: TurnTimes[]; outcome: number; saved: number; end: number; total: number };

export const wordsOf = (text: string) => text.split(/\s+/).filter(Boolean);

const clamp = (value: number, low: number, high: number) => Math.min(high, Math.max(low, value));

export function typingTime(text: string, timing: ChatTiming = CHAT_TIMING): number {
  return clamp(text.length * timing.char, timing.typeMin, timing.typeMax);
}

export function chatSchedule(turns: readonly ChatTurnShape[], timing: ChatTiming = CHAT_TIMING): ChatSchedule {
  let at = timing.lead;
  const times: TurnTimes[] = turns.map((turn) => {
    const start = at;
    if (turn.from === "customer") {
      const shown = start + typingTime(turn.text, timing) + timing.send;
      at = shown + timing.afterCustomer;
      return { start, shown, lookups: [], end: shown, tags: shown };
    }
    const count = turn.looks?.length ?? 0;
    const lookups = Array.from({ length: count }, (_, index) => start + timing.think + index * timing.lookup);
    const shown = start + timing.think + count * timing.lookup + timing.afterLookups;
    const end = shown + wordsOf(turn.text).length * timing.word;
    const tags = end + timing.tags;
    at = tags + timing.afterAssistant;
    return { start, shown, lookups, end, tags };
  });
  const last = times[times.length - 1];
  const outcome = (last ? last.tags : timing.lead) + timing.outcome;
  const saved = outcome + timing.outcomePop + timing.saved;
  return { turns: times, outcome, saved, end: saved, total: saved + timing.rest };
}

export type ChatPhase = "idle" | "typing" | "thinking" | "answering" | "waiting" | "done";

export type TurnFrame = {
  /** the message is in the chat */
  shown: boolean;
  /** the assistant is thinking about this answer */
  thinking: boolean;
  /** how many look-ups have lit (assistant) */
  lit: number;
  /** how many words of the answer are in, with the fraction of the next (assistant; the word count once done) */
  words: number;
  /** the tags under the answer are in */
  tags: boolean;
};

export type ChatFrame = {
  turns: TurnFrame[];
  phase: ChatPhase;
  /** the message typing in the chat's box: its turn and how many characters are in, or null */
  composer: { turn: number; chars: number; ready: boolean } | null;
  /** the look-up whose beam is travelling now: its turn, its index, how far it has come (0 to 1) */
  beam: { turn: number; index: number; progress: number } | null;
  /** how far the outcome has popped in (0 to 1), and whether the saved line is in */
  outcome: number;
  saved: boolean;
};

export function chatFrame(turns: readonly ChatTurnShape[], schedule: ChatSchedule, t: number, timing: ChatTiming = CHAT_TIMING): ChatFrame {
  const lastTags = schedule.turns[schedule.turns.length - 1]?.tags ?? 0;
  let phase: ChatPhase = t < (schedule.turns[0]?.start ?? 0) ? "idle" : t >= lastTags ? "done" : "waiting";
  let composer: ChatFrame["composer"] = null;
  let beam: ChatFrame["beam"] = null;
  const frames = schedule.turns.map((times, index): TurnFrame => {
    const turn = turns[index]!;
    const shown = t >= times.shown;
    if (turn.from === "customer") {
      if (t >= times.start && !shown) {
        phase = "typing";
        const typed = (t - times.start) / typingTime(turn.text, timing);
        composer = { turn: index, chars: Math.floor(clamp(typed, 0, 1) * turn.text.length), ready: typed >= 1 };
      }
      return { shown, thinking: false, lit: 0, words: 0, tags: false };
    }
    const thinking = t >= times.start && !shown;
    const lit = times.lookups.filter((at) => t >= at).length;
    if (thinking) {
      phase = "thinking";
      const current = lit - 1;
      const from = times.lookups[current];
      if (from !== undefined) beam = { turn: index, index: current, progress: clamp((t - from) / timing.lookup, 0, 1) };
    }
    const count = wordsOf(turn.text).length;
    const words = shown ? clamp((t - times.shown) / timing.word, 0, count) : 0;
    if (shown && t < times.end) phase = "answering";
    return { shown, thinking, lit, words: words >= count ? count : Math.round(words * 100) / 100, tags: t >= times.tags };
  });
  const outcome = clamp((t - schedule.outcome) / timing.outcomePop, 0, 1);
  return { turns: frames, phase, composer, beam, outcome, saved: t >= schedule.saved };
}

const r1 = (value: number) => Math.round(value * 10) / 10;

// The beam from a look-up in the brain to the assistant's thinking bubble: out of the item's right edge and into the
// bubble's left edge, a smooth S that leaves and arrives level, half the distance across for each handle.
export function beamPath(from: { x: number; y: number }, to: { x: number; y: number }): string {
  const handle = Math.max(24, (to.x - from.x) / 2);
  return `M${r1(from.x)} ${r1(from.y)} C${r1(from.x + handle)} ${r1(from.y)} ${r1(to.x - handle)} ${r1(to.y)} ${r1(to.x)} ${r1(to.y)}`;
}

/** How far the chat scrolls so the newest message, whose bottom is `bottom` within the list, ends `pad` above the
 * bottom of a window `height` tall; never above the first message. */
export function chatScroll(bottom: number, height: number, pad = 18): number {
  return Math.max(0, Math.round(bottom + pad - height));
}
