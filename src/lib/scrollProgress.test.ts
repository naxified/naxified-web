import { describe, expect, it } from "vitest";
import {
  layerStack,
  riseOffset,
  marqueeRate,
  scrollDrift,
  layerProgressFor,
  activeSection,
  readingLine,
  documentProgress,
  trackPosition,
  checkAt,
  tabProgress,
  cursorAt,
  coverAmount,
  easeToward,
  bookPage,
  bookProgressFor,
  arrival,
  columnLag,
  deskClock,
  deskStep,
  deskStroke,
  stepPhase,
  bandOpacity,
  collapseProgress,
  growScale,
  landingProgress,
  lerp,
  litWindow,
  lineProgress,
  lineScroll,
  litWord,
  missionStory,
  oneWayStack,
  pileOffset,
  pinProgress,
  readProgress,
  reelProgress,
  reelProgressFor,
  screenOpacity,
  stackAmount,
  stagePosition,
  stageProgressFor,
  stickyProgress,
  storyProgress,
  tabAtScroll,
} from "./scrollProgress";

describe("pinProgress", () => {
  it("runs from 0 at the top of the block to 1 at its end", () => {
    expect(pinProgress(0, 1700, 900)).toBe(0);
    expect(pinProgress(-400, 1700, 900)).toBe(0.5);
    expect(pinProgress(-800, 1700, 900)).toBe(1);
  });

  it("stays within 0 and 1 before and after the block", () => {
    expect(pinProgress(300, 1700, 900)).toBe(0);
    expect(pinProgress(-5000, 1700, 900)).toBe(1);
  });

  it("does not divide by zero when the block is no taller than the viewport", () => {
    expect(pinProgress(-10, 900, 900)).toBe(1);
  });
});

describe("litWord", () => {
  it("lights the first word before any scroll", () => {
    expect(litWord(0, 31)).toBe(0);
  });

  it("reaches the last word at nine tenths and holds it", () => {
    expect(litWord(0.9, 31)).toBe(30);
    expect(litWord(1, 31)).toBe(30);
  });

  it("moves through the words in order", () => {
    expect(litWord(0.45, 31)).toBe(15);
  });

  it("handles an empty statement", () => {
    expect(litWord(0.5, 0)).toBe(0);
  });
});

describe("stagePosition", () => {
  it("holds the first project for a moment, then runs to the last", () => {
    expect(stagePosition(0, 5)).toBe(0);
    expect(stagePosition(0.05, 5)).toBe(0);
    expect(stagePosition(0.5, 5)).toBeCloseTo(2);
    expect(stagePosition(0.95, 5)).toBe(4);
  });
});

describe("screenOpacity", () => {
  it("is full at the screen's turn and gone two thirds of a turn away", () => {
    expect(screenOpacity(2, 2)).toBe(1);
    expect(screenOpacity(2.5, 2)).toBeCloseTo(0.25);
    expect(screenOpacity(3, 2)).toBe(0);
  });
});

describe("bandOpacity", () => {
  it("is bright in the middle band", () => {
    expect(bandOpacity(0.2)).toBe(1);
    expect(bandOpacity(0.4)).toBe(1);
    expect(bandOpacity(0.6)).toBe(1);
  });

  it("fades towards the top and bottom but never disappears", () => {
    expect(bandOpacity(0.12)).toBeCloseTo(0.56);
    expect(bandOpacity(0)).toBe(0.12);
    expect(bandOpacity(0.68)).toBeCloseTo(0.58);
    expect(bandOpacity(1)).toBeCloseTo(0.16);
  });
});

describe("stackAmount", () => {
  it("keeps the cards in one pile while the track is low in the viewport", () => {
    expect(stackAmount(900, 900)).toBe(1);
    expect(stackAmount(720, 900)).toBe(1);
  });

  it("spreads them into the row once the track has risen to 45%", () => {
    expect(stackAmount(405, 900)).toBe(0);
    expect(stackAmount(-200, 900)).toBe(0);
  });

  it("is half spread halfway", () => {
    expect(stackAmount(562.5, 900)).toBeCloseTo(0.5);
  });
});

describe("pileOffset", () => {
  it("leaves the top card where it is", () => {
    expect(pileOffset(0)).toEqual({ dy: -0, scale: 1, dim: 0, hidden: false });
  });

  it("lifts and shrinks each card behind it, up to four deep", () => {
    expect(pileOffset(2)).toEqual({ dy: -36, scale: 0.9, dim: 0.28, hidden: false });
    expect(pileOffset(6)).toEqual({ dy: -72, scale: 0.8, dim: 0.56, hidden: true });
  });
});

describe("oneWayStack", () => {
  it("follows the scroll while the pile opens", () => {
    expect(oneWayStack(0.6, false, 400, 900)).toEqual({ amount: 0.6, opened: false });
  });

  it("stays in the row after it has opened, even scrolling back up", () => {
    const opened = oneWayStack(0, false, 150, 900);
    expect(opened).toEqual({ amount: 0, opened: true });
    expect(oneWayStack(0.8, opened.opened, 700, 900)).toEqual({ amount: 0, opened: true });
  });

  it("piles up again once the track has left the viewport at the bottom", () => {
    expect(oneWayStack(1, true, 950, 900)).toEqual({ amount: 1, opened: false });
  });
});

describe("litWindow", () => {
  it("lights three words at a time", () => {
    expect(litWindow(5, 31)).toEqual({ from: 5, to: 7 });
  });

  it("stays inside the statement at its end", () => {
    expect(litWindow(30, 31)).toEqual({ from: 28, to: 30 });
    expect(litWindow(0, 2)).toEqual({ from: 0, to: 1 });
  });
});

describe("tabAtScroll", () => {
  it("gives each service an equal share of the pin", () => {
    expect(tabAtScroll(0, 1800, 5)).toBe(0);
    expect(tabAtScroll(359, 1800, 5)).toBe(0);
    expect(tabAtScroll(360, 1800, 5)).toBe(1);
    expect(tabAtScroll(1500, 1800, 5)).toBe(4);
  });

  it("stays on the first and last service outside the pin", () => {
    expect(tabAtScroll(-300, 1800, 5)).toBe(0);
    expect(tabAtScroll(5000, 1800, 5)).toBe(4);
  });

  it("handles an empty list or no pin", () => {
    expect(tabAtScroll(100, 1800, 0)).toBe(0);
    expect(tabAtScroll(100, 0, 5)).toBe(0);
  });
});

describe("collapseProgress", () => {
  it("is open until the group's bottom rises past the start", () => {
    expect(collapseProgress(800, 560, 180)).toBe(0);
    expect(collapseProgress(560, 560, 180)).toBe(0);
  });

  it("is a card once the bottom reaches the dock", () => {
    expect(collapseProgress(180, 560, 180)).toBe(1);
    expect(collapseProgress(-400, 560, 180)).toBe(1);
  });

  it("collapses in step with the scroll", () => {
    expect(collapseProgress(370, 560, 180)).toBeCloseTo(0.5);
  });

  it("does not divide by zero", () => {
    expect(collapseProgress(100, 180, 180)).toBe(1);
    expect(collapseProgress(300, 180, 180)).toBe(0);
  });
});

describe("landingProgress", () => {
  it("eases the cards from the dock into the diagram", () => {
    expect(landingProgress(900, 760, 260)).toBe(0);
    expect(landingProgress(510, 760, 260)).toBeCloseTo(0.5);
    expect(landingProgress(200, 760, 260)).toBe(1);
  });
});

describe("lerp", () => {
  it("moves a point part of the way", () => {
    expect(lerp(100, 300, 0.25)).toBe(150);
    expect(lerp(100, 300, 1)).toBe(300);
  });
});

describe("stickyProgress", () => {
  it("is 0 until the block sticks and 1 after its travel", () => {
    expect(stickyProgress(400, 96, 500)).toBe(0);
    expect(stickyProgress(96, 96, 500)).toBe(0);
    expect(stickyProgress(-154, 96, 500)).toBe(0.5);
    expect(stickyProgress(-900, 96, 500)).toBe(1);
  });
});

describe("growScale", () => {
  it("runs from the start scale to full size", () => {
    expect(growScale(0, 0.6)).toBe(0.6);
    expect(growScale(1, 0.6)).toBe(1);
    expect(growScale(2, 0.6)).toBe(1);
  });
  it("eases out: most of the growth comes early", () => {
    expect(growScale(0.5, 0.6)).toBeCloseTo(0.6 + 0.4 * 0.875);
  });
});

describe("storyProgress", () => {
  it("starts a lead before the block pins and ends when its bottom meets the viewport's", () => {
    // block 3000 tall, viewport 1000, lead 0.6: from top 600 to top -2000
    expect(storyProgress(800, 3000, 1000, 0.6)).toBe(0);
    expect(storyProgress(600, 3000, 1000, 0.6)).toBe(0);
    expect(storyProgress(-700, 3000, 1000, 0.6)).toBeCloseTo(0.5);
    expect(storyProgress(-2000, 3000, 1000, 0.6)).toBe(1);
    expect(storyProgress(-2600, 3000, 1000, 0.6)).toBe(1);
  });
});

describe("missionStory", () => {
  it("brings the pieces together over the first stretch, easing in and out", () => {
    expect(missionStory(0).assembled).toBe(0);
    expect(missionStory(0.175).assembled).toBeCloseTo(0.5);
    expect(missionStory(0.05).assembled).toBeLessThan(0.15);
    expect(missionStory(0.35).assembled).toBe(1);
    expect(missionStory(0.9).assembled).toBe(1);
  });

  it("shows the mission first, then the vision in its place", () => {
    expect(missionStory(0.3).vision).toBe(false);
    expect(missionStory(0.59).vision).toBe(false);
    expect(missionStory(0.6).vision).toBe(true);
    expect(missionStory(1).vision).toBe(true);
  });
});

describe("readProgress", () => {
  it("lights the statement while it crosses the middle of the screen", () => {
    // viewport 1000, statement 300 tall: from top 850 to top 100
    expect(readProgress(900, 300, 1000)).toBe(0);
    expect(readProgress(850, 300, 1000)).toBe(0);
    expect(readProgress(475, 300, 1000)).toBeCloseTo(0.5);
    expect(readProgress(100, 300, 1000)).toBe(1);
    expect(readProgress(-500, 300, 1000)).toBe(1);
  });
});

describe("lineScroll", () => {
  it("fills the line while it rises from 85% to 45% of the viewport", () => {
    expect(lineScroll(900, 2, 1000)).toBe(0);
    expect(lineScroll(650, 0, 1000)).toBeCloseTo(0.5);
    expect(lineScroll(450, 0, 1000)).toBe(1);
  });
});

describe("lineProgress", () => {
  it("lights nothing before the line starts", () => {
    expect(lineProgress(0, 4)).toEqual({ fill: 0, lit: 0 });
  });

  it("lights each promise as the light reaches its point", () => {
    expect(lineProgress(0.01, 4).lit).toBe(1);
    expect(lineProgress(0.34, 4).lit).toBe(2);
    expect(lineProgress(0.7, 4).lit).toBe(3);
    expect(lineProgress(1, 4)).toEqual({ fill: 1, lit: 4 });
  });
});

describe("reelProgress", () => {
  it("brings the screens in first, with the first project in front", () => {
    expect(reelProgress(0, 8)).toEqual({ enter: 0, position: 0 });
    expect(reelProgress(0.06, 8).enter).toBeCloseTo(0.875);
    expect(reelProgress(0.12, 8)).toEqual({ enter: 1, position: 0 });
  });

  it("then moves through the projects, holding the last one at the end", () => {
    expect(reelProgress(0.51, 8).position).toBeCloseTo(3.5);
    expect(reelProgress(0.9, 8).position).toBe(7);
    expect(reelProgress(1, 8).position).toBe(7);
  });
});

describe("deskClock", () => {
  // 8 steps of 1000 ms, 500 ms of empty pad first and 2000 ms of finished logo after: a run of 10.5 s
  const clock = (ms: number) => deskClock(ms, 8, 1000, 500, 2000);
  it("rests on the empty pad, then plays a step a second", () => {
    expect(clock(0)).toEqual({ position: 0, cycle: 0 });
    expect(clock(500).position).toBe(0);
    expect(clock(3000).position).toBeCloseTo(2.5);
  });
  it("holds the finished logo, then starts again", () => {
    expect(clock(8500).position).toBe(8);
    expect(clock(10400).position).toBe(8);
    expect(clock(10500)).toEqual({ position: 0, cycle: 1 });
    expect(clock(13500).position).toBeCloseTo(2.5);
  });
});

describe("deskStep", () => {
  it("is the step under way, and keeps the last one at the end", () => {
    expect(deskStep(0, 8)).toBe(0);
    expect(deskStep(2.5, 8)).toBe(2);
    expect(deskStep(8, 8)).toBe(7);
    expect(deskStep(-1, 8)).toBe(0);
  });
});

describe("stepPhase", () => {
  it("is how far through the step under way the story is", () => {
    expect(stepPhase(0, 12)).toBe(0);
    expect(stepPhase(3.25, 12)).toBeCloseTo(0.25);
    expect(stepPhase(11.5, 12)).toBeCloseTo(0.5);
  });
  it("stays at 1 once the last step is done, and at 0 before the first", () => {
    expect(stepPhase(12, 12)).toBe(1);
    expect(stepPhase(-1, 12)).toBe(0);
  });
});

describe("deskStroke", () => {
  it("draws inside its own share of its step", () => {
    expect(deskStroke(1.2, 1, 0.3, 0.7)).toBe(0);
    expect(deskStroke(1.5, 1, 0.3, 0.7)).toBeCloseTo(0.5);
    expect(deskStroke(1.9, 1, 0.3, 0.7)).toBe(1);
  });
  it("is done once its step has passed, and not begun before", () => {
    expect(deskStroke(5, 1, 0, 1)).toBe(1);
    expect(deskStroke(0.5, 1, 0, 1)).toBe(0);
  });
});

describe("arrival", () => {
  it("runs from 95% of the viewport to 45%, easing in and out", () => {
    expect(arrival(950, 1000, 0)).toBe(0);
    expect(arrival(700, 1000, 0)).toBeCloseTo(0.5);
    expect(arrival(450, 1000, 0)).toBe(1);
    expect(arrival(-500, 1000, 0)).toBe(1);
  });
  it("holds a card back by its lag", () => {
    expect(arrival(700, 1000, 0.5)).toBe(0);
    expect(arrival(450, 1000, 0.25)).toBeCloseTo(0.84375);
  });
  it("arrives over a shorter run when given one", () => {
    expect(arrival(800, 1000, 0, 0.3)).toBeCloseTo(0.5);
    expect(arrival(650, 1000, 0, 0.3)).toBe(1);
  });
});

describe("columnLag", () => {
  it("is nothing on the left and a quarter on the far right", () => {
    expect(columnLag(100, 100, 1200)).toBe(0);
    expect(columnLag(700, 100, 1200)).toBeCloseTo(0.125);
    expect(columnLag(1300, 100, 1200)).toBe(0.25);
  });
});

describe("bookPage", () => {
  it("turns a page every quarter, and keeps the last one open", () => {
    expect(bookPage(0, 4)).toBe(0);
    expect(bookPage(0.24, 4)).toBe(0);
    expect(bookPage(0.25, 4)).toBe(1);
    expect(bookPage(0.6, 4)).toBe(2);
    expect(bookPage(1, 4)).toBe(3);
    expect(bookPage(-1, 4)).toBe(0);
  });
});

describe("bookProgressFor", () => {
  it("is the middle of the page's share, and opens that page", () => {
    expect(bookProgressFor(0, 4)).toBe(0.125);
    expect(bookProgressFor(3, 4)).toBe(0.875);
    for (const page of [0, 1, 2, 3]) expect(bookPage(bookProgressFor(page, 4), 4)).toBe(page);
  });
});

describe("easeToward", () => {
  it("moves a share of the way each frame and lands on the target", () => {
    expect(easeToward(0, 1, 0.25)).toBe(0.25);
    expect(easeToward(0.5, 0, 0.5)).toBe(0.25);
    expect(easeToward(0.9995, 1, 0.1)).toBe(1);
    expect(easeToward(1, 1, 0.3)).toBe(1);
  });
});

describe("coverAmount", () => {
  it("is nothing while the next card is below, and full once it covers this one", () => {
    expect(coverAmount(100, 400, 600)).toBe(0);
    expect(coverAmount(100, 400, 300)).toBe(0.5);
    expect(coverAmount(100, 400, 116)).toBeCloseTo(0.96);
    expect(coverAmount(100, 400, 50)).toBe(1);
  });
});

describe("cursorAt", () => {
  const path = [
    { at: 1, x: 0, y: 0 },
    { at: 2, x: 100, y: 50 },
    { at: 4, x: 100, y: 250 },
  ];
  it("rests on the first waypoint before it and the last after it", () => {
    expect(cursorAt(0, path)).toEqual({ x: 0, y: 0 });
    expect(cursorAt(9, path)).toEqual({ x: 100, y: 250 });
  });
  it("glides between waypoints, halfway in the middle", () => {
    expect(cursorAt(1.5, path)).toEqual({ x: 50, y: 25 });
    expect(cursorAt(3, path)).toEqual({ x: 100, y: 150 });
    expect(cursorAt(2, path)).toEqual({ x: 100, y: 50 });
  });
  it("eases: slow at the ends of a glide", () => {
    expect(cursorAt(1.1, path).x).toBeLessThan(10);
  });
  it("copes with no waypoints", () => {
    expect(cursorAt(1, [])).toEqual({ x: 0, y: 0 });
  });
});

describe("tabProgress", () => {
  it("runs from 0 to 1 within each tab's share", () => {
    expect(tabProgress(0, 4)).toBe(0);
    expect(tabProgress(0.125, 4)).toBeCloseTo(0.5);
    expect(tabProgress(0.3, 4)).toBeCloseTo(0.2);
    expect(tabProgress(1, 4)).toBe(1);
  });
});

describe("checkAt", () => {
  it("spreads the checks evenly inside their stretch, none at its very ends", () => {
    expect(checkAt(0, 3, 0.5, 0.9)).toBeCloseTo(0.6);
    expect(checkAt(2, 3, 0.5, 0.9)).toBeCloseTo(0.8);
    expect(checkAt(0, 1, 0, 1)).toBeCloseTo(0.5);
  });
});

describe("trackPosition", () => {
  it("rests on each panel, then slides to the next", () => {
    expect(trackPosition(0, 4)).toBe(0);
    expect(trackPosition(0.05, 4)).toBe(0);
    expect(trackPosition(1 / 6, 4)).toBeCloseTo(0.5);
    expect(trackPosition(1 / 3, 4)).toBeCloseTo(1);
    expect(trackPosition(1, 4)).toBe(3);
  });
  it("copes with a single panel", () => {
    expect(trackPosition(0.7, 1)).toBe(0);
  });
});

describe("layerStack", () => {
  it("shows the empty plot first, then lays the layers one by one from the base", () => {
    expect(layerStack(0, 3)).toEqual({ laid: 0, open: 0, within: 0, built: false });
    expect(layerStack(0.05, 3).laid).toBe(0);
    expect(layerStack(0.07, 3)).toMatchObject({ laid: 1, open: 0 });
    expect(layerStack(0.4, 3)).toMatchObject({ laid: 2, open: 1 });
    expect(layerStack(0.7, 3)).toMatchObject({ laid: 3, open: 2, built: false });
  });
  it("counts the stack as built a little into the last layer's share, and stays built", () => {
    expect(layerStack(0.06 + 0.94 * ((2 + 0.36) / 3), 3).built).toBe(true);
    expect(layerStack(1, 3)).toEqual({ laid: 3, open: 2, within: 1, built: true });
    expect(layerStack(1.4, 3).built).toBe(true);
  });
  it("tells how far through the open layer's share the page is", () => {
    expect(layerStack(0.06 + 0.94 / 6, 3).within).toBeCloseTo(0.5);
  });
  it("copes with no layers", () => {
    expect(layerStack(0.5, 0)).toEqual({ laid: 0, open: 0, within: 0, built: false });
  });
});

describe("layerProgressFor", () => {
  it("takes a tab to the middle of its layer's share, where that layer is open", () => {
    for (const index of [0, 1, 2]) expect(layerStack(layerProgressFor(index, 3), 3)).toMatchObject({ laid: index + 1, open: index });
    expect(layerStack(layerProgressFor(2, 3), 3).built).toBe(true);
  });
});

describe("activeSection", () => {
  it("is the last section whose top has passed the reading line", () => {
    expect(activeSection([200, 900, 1600], 160, false)).toBe(0);
    expect(activeSection([-400, 120, 800], 160, false)).toBe(1);
    expect(activeSection([-1400, -700, 150], 160, false)).toBe(2);
  });

  it("is the last section once the page has reached its end", () => {
    expect(activeSection([-1400, -700, 400], 160, true)).toBe(2);
  });

  it("has nothing to show without sections", () => {
    expect(activeSection([], 160, false)).toBe(-1);
  });
});

describe("documentProgress", () => {
  it("runs from the document's top at the reading line to its bottom in view", () => {
    expect(documentProgress(500, 3000, 160, 900)).toBe(0);
    expect(documentProgress(160, 3000, 160, 900)).toBe(0);
    expect(documentProgress(160 - 1130, 3000, 160, 900)).toBeCloseTo(0.5);
    expect(documentProgress(-3000, 3000, 160, 900)).toBe(1);
  });
});

describe("readingLine", () => {
  it("sits a third of the way down, never above where a contents link lands a section", () => {
    expect(readingLine(1200)).toBe(360);
    expect(readingLine(700)).toBe(260);
  });
});

describe("marqueeRate", () => {
  it("runs the row its own way when scrolling down, faster the quicker the scroll", () => {
    expect(marqueeRate(10, 1)).toEqual({ direction: 1, rate: 2.2 });
    expect(marqueeRate(1000, 1)).toEqual({ direction: 1, rate: 7 });
  });
  it("turns the row round when scrolling up", () => {
    expect(marqueeRate(-10, 1)).toEqual({ direction: -1, rate: -2.2 });
  });
  it("keeps the last way when the page does not move", () => {
    expect(marqueeRate(0, -1)).toEqual({ direction: -1, rate: -1 });
    expect(marqueeRate(0, 1)).toEqual({ direction: 1, rate: 1 });
  });
});

describe("scrollDrift", () => {
  it("starts to the right, sits still in the middle and ends to the left", () => {
    expect(scrollDrift(900, 500, 900, 140)).toBe(140);
    expect(scrollDrift(200, 500, 900, 140)).toBe(0);
    expect(scrollDrift(-500, 500, 900, 140)).toBe(-140);
  });
  it("holds at the ends", () => {
    expect(scrollDrift(2000, 500, 900, 140)).toBe(140);
    expect(scrollDrift(-3000, 500, 900, 140)).toBe(-140);
  });
});

describe("riseOffset", () => {
  it("is whole as the footer's landscape enters and gone at the end of the page", () => {
    expect(riseOffset(900, 600, 900)).toBe(1);
    expect(riseOffset(600, 600, 900)).toBe(0.25);
    expect(riseOffset(300, 600, 900)).toBe(0);
  });
  it("holds at both ends", () => {
    expect(riseOffset(2000, 600, 900)).toBe(1);
    expect(riseOffset(0, 600, 900)).toBe(0);
  });
});

describe("the place of one project in a pinned stage", () => {
  it("puts that project in front", () => {
    for (let i = 0; i < 5; i++) {
      expect(stagePosition(stageProgressFor(i, 5), 5)).toBeCloseTo(i);
      expect(reelProgress(reelProgressFor(i, 5), 5).position).toBeCloseTo(i);
    }
    expect(stagePosition(stageProgressFor(0, 1), 1)).toBe(0);
  });
});
