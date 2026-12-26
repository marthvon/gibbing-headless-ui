export type SignaturePoint = readonly [x: number, y: number];
export type SignatureStroke = readonly SignaturePoint[];
export type SignatureImage = { width: number; height: number; penWidth?: number; color?: string; background?: string };

const tenth = (n: number) => Math.round(n * 10) / 10;

export function signaturePath(stroke: SignatureStroke): string {
  const first = stroke[0];
  if (!first) return "";
  if (stroke.length === 1) return `M${first[0]} ${first[1]}l0 0`;
  let path = `M${first[0]} ${first[1]}`;
  for (let at = 1; at < stroke.length - 1; at++) {
    const [x, y] = stroke[at]!;
    const [nextX, nextY] = stroke[at + 1]!;
    path += `Q${x} ${y} ${tenth((x + nextX) / 2)} ${tenth((y + nextY) / 2)}`;
  }
  const last = stroke[stroke.length - 1]!;
  return `${path}L${last[0]} ${last[1]}`;
}

export function signatureSvg(strokes: readonly SignatureStroke[], { width, height, penWidth = 2.5, color = "#000", background }: SignatureImage): string {
  const fill = background ? `<rect width="100%" height="100%" fill="${background}"/>` : "";
  const paths = strokes.map((stroke) => `<path d="${signaturePath(stroke)}"/>`).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">${fill}<g fill="none" stroke="${color}" stroke-width="${penWidth}" stroke-linecap="round" stroke-linejoin="round">${paths}</g></svg>`;
}

export function signaturePng(strokes: readonly SignatureStroke[], { width, height, penWidth = 2.5, color = "#000", background, scale = 2 }: SignatureImage & { scale?: number }): Promise<Blob> {
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(width * scale);
  canvas.height = Math.round(height * scale);
  const context = canvas.getContext("2d");
  if (!context) return Promise.reject(new Error("Canvas is not available."));
  if (background) {
    context.fillStyle = background;
    context.fillRect(0, 0, canvas.width, canvas.height);
  }
  context.scale(scale, scale);
  context.strokeStyle = color;
  context.lineWidth = penWidth;
  context.lineCap = "round";
  context.lineJoin = "round";
  for (const stroke of strokes) context.stroke(new Path2D(signaturePath(stroke)));
  return new Promise((resolve, reject) => canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error("Could not draw the signature."))), "image/png"));
}

export class SignatureDrawing {
  private pointer: number | null = null;
  private points: SignaturePoint[] = [];

  constructor(
    private readonly surface: () => SVGSVGElement | null,
    private readonly live: () => SVGPathElement | null,
    private readonly size: () => readonly [number, number],
    private readonly done: (stroke: SignatureStroke) => void,
    private readonly active: (drawing: boolean) => void
  ) {}

  down(event: PointerEvent) {
    const surface = this.surface();
    if (this.pointer !== null || event.button !== 0 || !surface) return;
    event.preventDefault();
    surface.setPointerCapture(event.pointerId);
    this.pointer = event.pointerId;
    this.points = [];
    this.active(true);
    this.add(event);
  }

  move(event: PointerEvent) {
    if (event.pointerId !== this.pointer) return;
    const coalesced = typeof event.getCoalescedEvents === "function" ? event.getCoalescedEvents() : [];
    for (const each of coalesced.length ? coalesced : [event]) this.add(each);
  }

  up(event: PointerEvent) {
    if (event.pointerId !== this.pointer) return;
    const stroke = this.points;
    this.pointer = null;
    this.points = [];
    this.live()?.setAttribute("d", "");
    this.active(false);
    if (stroke.length) this.done(stroke);
  }

  private add(event: PointerEvent) {
    const matrix = this.surface()?.getScreenCTM();
    if (!matrix) return;
    const [width, height] = this.size();
    const local = new DOMPoint(event.clientX, event.clientY).matrixTransform(matrix.inverse());
    const point: SignaturePoint = [tenth(Math.min(width, Math.max(0, local.x))), tenth(Math.min(height, Math.max(0, local.y)))];
    const last = this.points[this.points.length - 1];
    if (last && Math.hypot(point[0] - last[0], point[1] - last[1]) < 0.5) return;
    this.points.push(point);
    this.live()?.setAttribute("d", signaturePath(this.points));
  }
}
