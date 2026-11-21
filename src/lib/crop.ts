// Placing a piece of a screenshot on a stage that shows the screenshot's top `viewHeight` px at full width:
// where the piece sits (in % of the stage) and how the whole picture lines up inside it (in % of the piece),
// so the piece shows exactly that part of the picture at the stage's scale.

export type PxRect = { x: number; y: number; w: number; h: number };

const pct = (n: number) => `${Number(n.toFixed(3))}%`;

export function boxOnStage(rect: PxRect, pictureWidth: number, viewHeight: number) {
  return {
    left: pct((rect.x / pictureWidth) * 100),
    top: pct((rect.y / viewHeight) * 100),
    width: pct((rect.w / pictureWidth) * 100),
    height: pct((rect.h / viewHeight) * 100),
  };
}

export function cropInBox(rect: PxRect, pictureWidth: number) {
  return {
    width: pct((pictureWidth / rect.w) * 100),
    left: pct((-rect.x / rect.w) * 100),
    top: pct((-rect.y / rect.h) * 100),
  };
}
