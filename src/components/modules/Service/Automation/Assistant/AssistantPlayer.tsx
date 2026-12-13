"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { ASSISTANT_CHATS } from "@/content/services/autoAssistant";
import { beamPath, chatFrame, chatSchedule, chatScroll } from "@/lib/assistantChat";
import { cycle, tabForKey } from "@/lib/cycle";

type AssistantPlayerProps = {
  // one per conversation, in order: its id, its server-rendered tab face and chat window; and the brain beside them
  ids: string[];
  tabs: ReactNode[];
  brain: ReactNode;
  panels: ReactNode[];
};

const PLANS = ASSISTANT_CHATS.map((chat) => chatSchedule(chat.turns));
// the beams run only where the brain stands beside the chat (the CSS stacks them below this)
const SIDE_BY_SIDE = "(min-width: 1100px)";

const toggle = (el: Element, name: string, on: boolean) => {
  if (el.classList.contains(name) !== on) el.classList.toggle(name, on);
};

// The live chat's tabs and its clock. All the chat windows are in the page; the CSS shows the chosen one (.on). Once
// on screen the chosen conversation plays (chatFrame says what shows when; this only writes it: classes on each
// message, the words in (--n), the text typed in the box, the brain's lit items and the beam), and when it has
// rested the next one plays. Picking a tab plays that conversation from the start and stops there. It pauses off
// screen and with the pause button. With reduced motion nothing plays and every conversation shows whole.
export function AssistantPlayer({ ids, tabs, brain, panels }: AssistantPlayerProps) {
  const [current, setCurrent] = useState(0);
  const [picked, setPicked] = useState(false);
  const [paused, setPaused] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  // what the clock reads: kept in a ref so the loop is not restarted on every change
  const clock = useRef({ current: 0, picked: false, paused: false, elapsed: 0, restart: () => {} });
  const count = ids.length;

  useEffect(() => {
    const box = root.current;
    if (!box || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const stage = box.querySelector<HTMLElement>(".aa-stage")!;
    const windows = [...box.querySelectorAll<HTMLElement>(".aa-pn")];
    const known = [...box.querySelectorAll<HTMLElement>(".aa-brain [data-know]")];
    const acts = [...box.querySelectorAll<HTMLElement>(".aa-brain [data-act]")];
    const channels = [...box.querySelectorAll<HTMLElement>(".aa-brain [data-ch]")];
    const beam = box.querySelector<SVGSVGElement>(".aa-beams")!;
    const beamPaths = [...beam.querySelectorAll<SVGPathElement>("path")];
    const beamEnd = beam.querySelector<SVGCircleElement>("circle")!;
    const tabBars = [...box.querySelectorAll<HTMLElement>(".aa-tab .bar")];
    const wide = window.matchMedia(SIDE_BY_SIDE);
    let beamKey = "";
    // each conversation's own parts, found once: draw runs every frame while the chat plays
    const parts = windows.map((pane) => ({
      view: pane.querySelector<HTMLElement>(".aa-view")!,
      rows: [...pane.querySelectorAll<HTMLElement>(".aa-msgs > li")].map((row) => ({ row, chips: [...row.querySelectorAll<HTMLElement>(".src > em")] })),
      saved: pane.querySelector<HTMLElement>(".sv")!,
      typed: pane.querySelector<HTMLElement>("[data-composer]")!,
      field: pane.querySelector<HTMLElement>(".aa-box")!,
    }));

    const draw = (index: number, t: number) => {
      const chat = ASSISTANT_CHATS[index]!;
      const plan = PLANS[index]!;
      const pane = windows[index]!;
      const frame = chatFrame(chat.turns, plan, Math.min(t, plan.end));
      pane.dataset.phase = frame.phase;
      const own = parts[index]!;
      const view = own.view;
      const rows = own.rows.map((entry) => entry.row);
      const looked = new Set<string>();
      const done = new Set<string>();
      rows.forEach((row, turn) => {
        const state = frame.turns[turn]!;
        const said = chat.turns[turn]!;
        toggle(row, "in", state.shown);
        if (said.from !== "assistant") return;
        toggle(row, "think", state.thinking);
        toggle(row, "tags", state.tags);
        const words = String(state.words);
        if (row.style.getPropertyValue("--n") !== words) row.style.setProperty("--n", words);
        own.rows[turn]!.chips.forEach((chip, at) => toggle(chip, "on", at < state.lit));
        said.looks.slice(0, state.lit).forEach((look) => looked.add(look));
        if (state.tags) said.does.forEach((act) => done.add(act));
      });
      // the chat scrolls like a real one: the newest message, or the thinking bubble, stays in view
      const latest = frame.turns.reduce((found, state, turn) => (state.shown || state.thinking ? turn : found), -1);
      const scrollKey = `${index}:${latest}:${frame.turns[latest]?.shown ?? false}:${frame.outcome > 0}`;
      if (view.dataset.at !== scrollKey) {
        view.dataset.at = scrollKey;
        const row = rows[latest];
        const saved = own.saved;
        const bottom =
          frame.outcome > 0
            ? saved.offsetTop + saved.offsetHeight
            : row
              ? row.offsetTop + (frame.turns[latest]!.shown ? row.offsetHeight : (row.querySelector<HTMLElement>(".th")?.offsetHeight ?? 0))
              : 0;
        view.style.setProperty("--sy", String(chatScroll(bottom, view.clientHeight)));
      }
      const now = frame.beam ? (chat.turns[frame.beam.turn] as { looks?: string[] }).looks?.[frame.beam.index] : undefined;
      for (const item of known) {
        toggle(item, "lit", item.dataset.know === now);
        toggle(item, "seen", looked.has(item.dataset.know!));
      }
      for (const item of acts) toggle(item, "lit", done.has(item.dataset.act!));
      for (const item of channels) toggle(item, "on", item.dataset.ch === chat.channel);

      const { typed, field } = own;
      const text = frame.composer ? chat.turns[frame.composer.turn]!.text.slice(0, frame.composer.chars) : "";
      if (typed.textContent !== text) {
        typed.textContent = text;
        // a long message keeps its newest words in view
        toggle(field, "long", typed.offsetWidth > (typed.parentElement?.clientWidth ?? 0));
      }
      toggle(field, "typing", Boolean(frame.composer));
      toggle(field, "ready", Boolean(frame.composer?.ready));
      toggle(pane, "out", frame.outcome > 0);
      toggle(pane, "saved", frame.saved);
      toggle(box, "thinking", frame.phase === "thinking");

      // the beam: measured once per look-up, from the item in the brain to the thinking bubble
      const key = frame.beam && now && wide.matches ? `${index}:${frame.beam.turn}:${frame.beam.index}` : "";
      if (key !== beamKey) {
        beamKey = key;
        const chip = known.find((item) => item.dataset.know === now);
        const bubble = rows[frame.beam?.turn ?? -1]?.querySelector<HTMLElement>(".th");
        if (key && chip && bubble) {
          const base = stage.getBoundingClientRect();
          const from = (chip.querySelector(".port") ?? chip).getBoundingClientRect();
          const to = bubble.getBoundingClientRect();
          const start = { x: from.right - base.left, y: from.top + from.height / 2 - base.top };
          const end = { x: to.left - base.left, y: to.top + Math.min(22, to.height / 2) - base.top };
          const d = beamPath(start, end);
          beamPaths.forEach((path) => path.setAttribute("d", d));
          beamEnd.setAttribute("cx", end.x.toFixed(1));
          beamEnd.setAttribute("cy", end.y.toFixed(1));
        }
      }
      toggle(beam, "on", Boolean(key));
      beam.style.setProperty("--b", (frame.beam?.progress ?? 1).toFixed(3));
      tabBars.forEach((bar, at) => bar.style.setProperty("--p", at === index ? Math.min(1, t / plan.total).toFixed(4) : "0"));
    };

    box.classList.add("live");
    const state = clock.current;
    draw(state.current, state.elapsed);

    let frame = 0;
    let last = 0;
    let onScreen = false;
    const tick = (now: number) => {
      frame = 0;
      const step = last ? Math.min(100, now - last) : 0;
      last = now;
      const plan = PLANS[state.current]!;
      state.elapsed += step;
      if (state.elapsed >= plan.total && !state.picked) {
        state.current = cycle(state.current, 1, count);
        state.elapsed = 0;
        setCurrent(state.current);
      }
      draw(state.current, state.elapsed);
      // a picked conversation stops once it has ended
      if (state.picked && state.elapsed >= plan.end) return;
      frame = requestAnimationFrame(tick);
    };
    const run = () => {
      if (!frame && onScreen && !state.paused) {
        last = 0;
        frame = requestAnimationFrame(tick);
      } else if (frame && (!onScreen || state.paused)) {
        cancelAnimationFrame(frame);
        frame = 0;
      }
    };
    state.restart = () => {
      draw(state.current, state.elapsed);
      run();
    };
    const seen = new IntersectionObserver(
      ([entry]) => {
        onScreen = Boolean(entry?.isIntersecting);
        toggle(box, "run", onScreen);
        run();
      },
      { threshold: 0.3 },
    );
    seen.observe(box.querySelector(".aa-pns")!);
    const onResize = () => {
      beamKey = "";
      windows.forEach((pane) => delete pane.querySelector<HTMLElement>(".aa-view")!.dataset.at);
      draw(state.current, state.elapsed);
    };
    window.addEventListener("resize", onResize);

    return () => {
      seen.disconnect();
      window.removeEventListener("resize", onResize);
      cancelAnimationFrame(frame);
      state.restart = () => {};
      box.classList.remove("live", "run");
    };
  }, [count]);

  const choose = (index: number) => {
    setCurrent(index);
    setPicked(true);
    setPaused(false);
    Object.assign(clock.current, { current: index, picked: true, paused: false, elapsed: 0 });
    clock.current.restart();
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const next = tabForKey(current, event.key, count);
    if (next === null) return;
    event.preventDefault();
    choose(next);
    document.getElementById(`aa-tab-${ids[next]}`)?.focus();
  };

  const togglePause = () => {
    const next = !paused;
    setPaused(next);
    clock.current.paused = next;
    // play again from the start once a picked conversation has ended
    const plan = PLANS[clock.current.current]!;
    if (!next && clock.current.picked && clock.current.elapsed >= plan.end) clock.current.elapsed = 0;
    clock.current.restart();
  };

  return (
    <div className="aa-chat" ref={root} data-picked={picked || undefined}>
      <div className="aa-bar">
        <div className="aa-tabs" role="tablist" aria-label="Example conversations" onKeyDown={onKeyDown}>
          {ids.map((id, index) => {
            const on = index === current;
            return (
              <button
                key={id}
                type="button"
                role="tab"
                id={`aa-tab-${id}`}
                className={on ? "aa-tab on" : "aa-tab"}
                aria-selected={on}
                aria-controls={`aa-pn-${id}`}
                tabIndex={on ? 0 : -1}
                onClick={() => choose(index)}
              >
                {tabs[index]}
                <span className="bar" aria-hidden="true" />
              </button>
            );
          })}
        </div>
        <button type="button" className="aa-pause" aria-pressed={paused} onClick={togglePause}>
          <span className="ic" aria-hidden="true" />
          <span className="lb">{paused ? "Play" : "Pause"}</span>
          <span className="sr-only"> the example conversations</span>
        </button>
      </div>
      <div className="aa-stage a7-ai">
        {brain}
        <div className="aa-pns">
          {ids.map((id, index) => (
            <div key={id} id={`aa-pn-${id}`} className={index === current ? "aa-pn on" : "aa-pn"} role="tabpanel" aria-labelledby={`aa-tab-${id}`}>
              {panels[index]}
            </div>
          ))}
        </div>
        <svg className="aa-beams" aria-hidden="true">
          <path className="trail" pathLength={1} />
          <path className="head" pathLength={1} />
          <circle r="5" />
        </svg>
      </div>
    </div>
  );
}
