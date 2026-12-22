import type { GlassStage } from "@/lib/three/glass/glassStage";
import type { MeshReply } from "@/lib/three/glass/meshWorker";

// Loads the Services menu's glass objects and keeps them for the rest of the visit: one canvas and one graphics
// context, moved into the menu each time it opens, so only the first opening pays for making them. Nothing is
// downloaded before a mouse comes near the header, and nothing at all on a phone.

export type GlassScene = {
  stage: GlassStage;
  // resolves once the object can be drawn; the others are made after it, in the background
  object: (index: number) => Promise<void>;
};

const COUNT = 6;
let scene: Promise<GlassScene> | null = null;
let givenUp = false;

// Only for a mouse or trackpad (client: only on PC).
export const canShowGlass = () => !givenUp && window.matchMedia("(hover: hover) and (pointer: fine)").matches;

async function create(): Promise<GlassScene> {
  const { createGlassStage } = await import("@/lib/three/glass/glassStage");
  const stage = createGlassStage();
  if (!stage) throw new Error("no graphics card to draw with");

  const worker = new Worker(new URL("../../../lib/three/glass/meshWorker.ts", import.meta.url), { type: "module" });
  const jobs = new Map<number, { done: Promise<void>; resolve: () => void; reject: (error: Error) => void }>();
  let left = COUNT;
  let warmed: Promise<void> | null = null;

  const object = (index: number) => {
    let job = jobs.get(index);
    if (!job) {
      let resolve = () => {};
      let reject: (error: Error) => void = () => {};
      const done = new Promise<void>((yes, no) => {
        resolve = yes;
        reject = no;
      });
      job = { done, resolve, reject };
      jobs.set(index, job);
      worker.postMessage(index);
    }
    return job.done;
  };
  worker.onmessage = async ({ data }: MessageEvent<MeshReply>) => {
    stage.add(data.index, data.meshes);
    if (--left === 0) worker.terminate();
    if (!warmed) {
      warmed = stage.warm();
      for (let i = 0; i < COUNT; i++) void object(i).catch(() => {});
    }
    await warmed;
    jobs.get(data.index)?.resolve();
  };
  worker.onerror = () => {
    for (const { reject } of jobs.values()) reject(new Error("the glass shapes could not be made"));
  };
  return { stage, object };
}

export function loadGlassScene(): Promise<GlassScene> {
  scene ??= create();
  return scene;
}

// It could not be made, or this computer draws it too slowly: the photos stay for the rest of the visit.
export function giveUpGlassScene() {
  givenUp = true;
  scene?.then(({ stage }) => stage.dispose()).catch(() => {});
  scene = null;
}

// Downloads the scene's code as the mouse comes over the header, so it is there by the time the menu opens. A failure
// is the menu's to handle: it shows the photos.
export function warmGlassScene() {
  if (canShowGlass()) loadGlassScene().catch(() => {});
}
