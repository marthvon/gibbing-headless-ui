export type CropArea = { x: number; y: number; width: number; height: number };
export type CropCorner = "nw" | "ne" | "sw" | "se";
export type CropEdge = "n" | "e" | "s" | "w";
export type CropHandle = CropCorner | CropEdge;
export type CropRules = { ratio?: number; min: number; shape: number };
export type CropMessages = { box: string; handle: (corner: CropCorner) => string; value: (crop: CropArea) => string };
export type CropOutput = { type?: string; quality?: number; width?: number; height?: number };

export const CORNERS: readonly CropCorner[] = ["nw", "ne", "sw", "se"];
export const EDGES: readonly CropEdge[] = ["n", "e", "s", "w"];
const CORNER_NAMES: Record<CropCorner, string> = { nw: "Top left", ne: "Top right", sw: "Bottom left", se: "Bottom right" };
const STEPS: Record<string, readonly [number, number] | undefined> = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };

const percent = (n: number) => `${Math.round(n * 100)}%`;
const clamp = (n: number, low: number, high: number) => Math.min(high, Math.max(low, n));
const fine = (n: number) => Math.round(n * 10000) / 10000;
const tidy = (crop: CropArea): CropArea => ({ x: fine(crop.x), y: fine(crop.y), width: fine(crop.width), height: fine(crop.height) });

export function defaultCropMessages(): CropMessages {
  return {
    box: "Crop area. Use the arrow keys to move it.",
    handle: (corner) => `${CORNER_NAMES[corner]} corner. Use the arrow keys to resize the crop area.`,
    value: (crop) => `${percent(crop.width)} wide and ${percent(crop.height)} tall, ${percent(crop.x)} from the left and ${percent(crop.y)} from the top.`,
  };
}

export function sameCrop(first: CropArea | undefined, second: CropArea | undefined): boolean {
  return !!first && !!second && first.x === second.x && first.y === second.y && first.width === second.width && first.height === second.height;
}

export function cropRatio(aspect: number | undefined, natural: { width: number; height: number }): number | undefined {
  return aspect && natural.width && natural.height ? (aspect * natural.height) / natural.width : undefined;
}

export function initialCrop(ratio: number | undefined): CropArea {
  const width = ratio && ratio < 1 ? 0.8 * ratio : 0.8;
  const height = ratio && ratio >= 1 ? 0.8 / ratio : 0.8;
  return tidy({ x: (1 - width) / 2, y: (1 - height) / 2, width, height });
}

export function fitCrop(crop: CropArea, ratio: number | undefined): CropArea {
  if (!ratio || Math.abs(crop.width / crop.height - ratio) < 0.002) return crop;
  const centerX = crop.x + crop.width / 2;
  const centerY = crop.y + crop.height / 2;
  let width = crop.width;
  let height = width / ratio;
  const roomY = 2 * Math.min(centerY, 1 - centerY);
  const roomX = 2 * Math.min(centerX, 1 - centerX);
  if (height > roomY) [height, width] = [roomY, roomY * ratio];
  if (width > roomX) [width, height] = [roomX, roomX / ratio];
  return tidy({ x: centerX - width / 2, y: centerY - height / 2, width, height });
}

export function moveCrop(crop: CropArea, dx: number, dy: number): CropArea {
  return tidy({ ...crop, x: clamp(crop.x + dx, 0, 1 - crop.width), y: clamp(crop.y + dy, 0, 1 - crop.height) });
}

export function handlePoint(crop: CropArea, handle: CropHandle): [number, number] {
  const x = handle.includes("w") ? crop.x : handle.includes("e") ? crop.x + crop.width : crop.x + crop.width / 2;
  const y = handle.includes("n") ? crop.y : handle.includes("s") ? crop.y + crop.height : crop.y + crop.height / 2;
  return [x, y];
}

export function resizeCrop(crop: CropArea, handle: CropHandle, px: number, py: number, { ratio, min, shape }: CropRules, axis?: "x" | "y"): CropArea {
  const right = crop.x + crop.width;
  const bottom = crop.y + crop.height;
  const west = handle.includes("w");
  const east = handle.includes("e");
  const north = handle.includes("n");
  const south = handle.includes("s");
  if (!ratio) {
    const left = west ? clamp(px, 0, right - min) : crop.x;
    const top = north ? clamp(py, 0, bottom - min) : crop.y;
    return tidy({ x: left, y: top, width: (east ? clamp(px, crop.x + min, 1) : right) - left, height: (south ? clamp(py, crop.y + min, 1) : bottom) - top });
  }
  const anchorX = west ? right : east ? crop.x : crop.x + crop.width / 2;
  const anchorY = north ? bottom : south ? crop.y : crop.y + crop.height / 2;
  const roomX = west ? anchorX : east ? 1 - anchorX : 2 * Math.min(anchorX, 1 - anchorX);
  const roomY = north ? anchorY : south ? 1 - anchorY : 2 * Math.min(anchorY, 1 - anchorY);
  const wide = Math.max(0, west ? anchorX - px : px - anchorX);
  const tall = Math.max(0, north ? anchorY - py : py - anchorY) * ratio;
  const weight = (ratio * shape) ** 2;
  const along = axis === "x" ? wide : axis === "y" ? tall : (wide * weight + tall) / (weight + 1);
  const wanted = (west || east) && (north || south) ? along : west || east ? wide : tall;
  const width = Math.min(Math.max(wanted, min, min * ratio), roomX, roomY * ratio);
  const height = width / ratio;
  return tidy({ x: west ? anchorX - width : east ? anchorX : anchorX - width / 2, y: north ? anchorY - height : south ? anchorY : anchorY - height / 2, width, height });
}

export function cropPixels(crop: CropArea, naturalWidth: number, naturalHeight: number): CropArea {
  const x = Math.min(naturalWidth - 1, Math.round(crop.x * naturalWidth));
  const y = Math.min(naturalHeight - 1, Math.round(crop.y * naturalHeight));
  return { x, y, width: Math.max(1, Math.min(naturalWidth - x, Math.round(crop.width * naturalWidth))), height: Math.max(1, Math.min(naturalHeight - y, Math.round(crop.height * naturalHeight))) };
}

export function cropPreview(crop: CropArea): { backgroundSize: string; backgroundPosition: string } {
  const offset = (start: number, length: number) => (length >= 1 ? "0%" : `${fine((start / (1 - length)) * 100)}%`);
  return { backgroundSize: `${fine(100 / crop.width)}% ${fine(100 / crop.height)}%`, backgroundPosition: `${offset(crop.x, crop.width)} ${offset(crop.y, crop.height)}` };
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.crossOrigin = "anonymous";
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error("Could not load the image."));
    image.src = src;
  });
}

export async function cropImage(source: string | HTMLImageElement, crop: CropArea, { type = "image/png", quality, width, height }: CropOutput = {}): Promise<Blob> {
  const image = typeof source === "string" ? await loadImage(source) : source;
  if (!image.complete || !image.naturalWidth) await image.decode();
  const pixels = cropPixels(crop, image.naturalWidth, image.naturalHeight);
  const outWidth = Math.max(1, Math.round(width ?? (height ? (pixels.width * height) / pixels.height : pixels.width)));
  const outHeight = Math.max(1, Math.round(height ?? (width ? (pixels.height * width) / pixels.width : pixels.height)));
  const canvas = document.createElement("canvas");
  canvas.width = outWidth;
  canvas.height = outHeight;
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Canvas is not available.");
  context.imageSmoothingQuality = "high";
  context.drawImage(image, pixels.x, pixels.y, pixels.width, pixels.height, 0, 0, outWidth, outHeight);
  return new Promise((resolve, reject) => canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error("Could not crop the image."))), type, quality));
}

type Grab = { crop: CropArea; handle: CropHandle | null; x: number; y: number; dx: number; dy: number; pointer: number };

export class CropDrag {
  private grab: Grab | null = null;

  constructor(
    private readonly stage: () => HTMLElement | null,
    private readonly current: () => CropArea | undefined,
    private readonly rules: () => CropRules,
    private readonly change: (crop: CropArea, keyboard: boolean) => void,
    private readonly active: (on: boolean) => void
  ) {}

  down(event: PointerEvent) {
    const crop = this.current();
    const stage = this.stage();
    const target = event.target instanceof Element ? event.target.closest<HTMLElement>("[data-crop-handle], [data-crop-box]") : null;
    if (!crop || !stage || !target || this.grab || event.button !== 0) return;
    target.setPointerCapture(event.pointerId);
    const [x, y] = this.at(stage, event);
    const handle = (target.dataset.cropHandle as CropHandle | undefined) ?? null;
    const [handleX, handleY] = handle ? handlePoint(crop, handle) : [x, y];
    this.grab = { crop, handle, x, y, dx: handleX - x, dy: handleY - y, pointer: event.pointerId };
    this.active(true);
  }

  move(event: PointerEvent) {
    const grab = this.grab;
    const stage = this.stage();
    if (!grab || !stage || event.pointerId !== grab.pointer) return;
    const [x, y] = this.at(stage, event);
    this.change(grab.handle ? resizeCrop(grab.crop, grab.handle, x + grab.dx, y + grab.dy, this.rules()) : moveCrop(grab.crop, x - grab.x, y - grab.y), false);
  }

  up(event: PointerEvent) {
    if (event.pointerId !== this.grab?.pointer) return;
    this.grab = null;
    this.active(false);
  }

  key(event: KeyboardEvent) {
    if (event.key === "Escape" && this.grab) {
      event.preventDefault();
      this.change(this.grab.crop, false);
      this.grab = null;
      return this.active(false);
    }
    const crop = this.current();
    const step = STEPS[event.key];
    const target = event.target instanceof HTMLElement ? event.target : null;
    if (!crop || !step || !target || this.grab || event.altKey || event.ctrlKey || event.metaKey) return;
    const handle = target.dataset.cropHandle as CropHandle | undefined;
    if (!handle && !target.hasAttribute("data-crop-box")) return;
    event.preventDefault();
    const size = event.shiftKey ? 0.1 : 0.01;
    const [dx, dy] = [step[0] * size, step[1] * size];
    if (!handle) return this.change(moveCrop(crop, dx, dy), true);
    const [x, y] = handlePoint(crop, handle);
    this.change(resizeCrop(crop, handle, x + dx, y + dy, this.rules(), dx ? "x" : "y"), true);
  }

  private at(stage: HTMLElement, event: PointerEvent): [number, number] {
    const rect = stage.getBoundingClientRect();
    return [(event.clientX - rect.left) / rect.width, (event.clientY - rect.top) / rect.height];
  }
}
