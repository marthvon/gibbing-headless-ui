export type ChartPace = { time: number; easing: string };
type Point = readonly [number, number];
type Box = { left: number; top: number; width: number; height: number };
type Rest = { box: Box; at: Point; tone: string };
type Plan = { node: HTMLElement; frames: Keyframe[]; pace: ChartPace; room?: Box; late?: boolean };

const BURST = 90;
const LEAST = 50;
const CROWD = 120;
const MOST = 1000;
const BEND = 5;
const SIDES = ["left", "top", "width", "height"] as const;
const MIDDLE: Point = [0.5, 0.5];
const EDGES: Record<string, Point> = { top: [0.5, 0], right: [1, 0.5], bottom: [0.5, 1], left: [0, 0.5] };
const SPOTS = new Set(["chart-dot", "chart-tick", "chart-tick-round", "chart-grid-line", "chart-pie-label", "chart-bar-label"]);
const BOXES = new Set(["chart-bar", "chart-cell", "chart-tile", "chart-rule"]);

const kindOf = (node: Element) => node.classList[0];
const shiftBy = (x: number, y: number) => `${x}px ${y}px`;

export function paceOf(layer: Element, share = 1): ChartPace {
  const { animationDuration, animationTimingFunction } = getComputedStyle(layer);
  return { time: layer.hasAttribute("data-settled") ? parseFloat(animationDuration) * 1000 * share : 0, easing: animationTimingFunction };
}

function partsOf(mark: HTMLElement): HTMLElement[] {
  const kind = kindOf(mark);
  if (kind !== "chart-bar") return SPOTS.has(kind) || BOXES.has(kind) ? [mark] : [];
  const parts = Array.from(mark.children) as HTMLElement[];
  return parts.some((part) => kindOf(part) !== "chart-bar-label" && part.textContent?.trim()) ? [mark] : parts;
}

function nodesOf(layer: Element): HTMLElement[] {
  if (layer.classList.contains("chart-line-layer")) return [];
  const nodes = (Array.from((layer.querySelector(":scope > .chart-disc") ?? layer).children) as HTMLElement[]).flatMap(partsOf);
  return nodes.length > MOST ? [] : nodes;
}

function bends(node: HTMLElement, stretch: readonly number[], room: number): boolean {
  const round = Math.min(room / 2, Math.max(...getComputedStyle(node).borderRadius.split(/[\s/]+/).map(parseFloat)));
  return !stretch.every(Number.isFinite) || Math.max(...stretch.map((by) => Math.abs(by - 1))) * round > BEND;
}

function hold(start: number, size: number, oldStart: number, oldSize: number) {
  const last = Math.abs(oldStart + oldSize - start - size) < Math.abs(oldStart - start);
  const room = Math.max(size, oldSize);
  return { start: last ? start + size - room : start, room, move: last ? oldStart + oldSize - start - size : oldStart - start, cut: (shown: number) => (last ? [room - shown, 0] : [0, room - shown]) };
}

function pointOf(node: HTMLElement, box: Box): Point {
  const parent = node.parentElement!;
  let at = MIDDLE;
  if (kindOf(node) === "chart-bar-label" && node.dataset.at !== "middle") {
    const [x, y] = EDGES[parent.dataset.side ?? ""] ?? MIDDLE;
    at = node.dataset.at === "end" ? [1 - x, 1 - y] : [x, y];
  } else if (kindOf(node) === "chart-tick" && parent.matches(".chart-axis-left, .chart-axis-right")) {
    at = parent.classList.contains("chart-axis-left") === parent.hasAttribute("data-inside") ? EDGES.left : EDGES.right;
  }
  return [box.left + at[0] * box.width, box.top + at[1] * box.height];
}

export class ChartGlide {
  share = 0;
  private from: Map<Element, Map<HTMLElement, Rest>> | null = null;
  private origin: Point = [0, 0];
  private plot: Box | null = null;
  private clipped = new Set<HTMLElement>();
  private veils = new Map<HTMLElement, string>();
  private running = new Map<HTMLElement, Animation[]>();
  private last = -Infinity;
  private until = 0;

  before(root: HTMLElement | null, layers: readonly Element[]) {
    if (this.from) return;
    this.from = new Map();
    const now = performance.now();
    const paces = layers.map((layer) => paceOf(layer).time);
    const most = Math.max(0, ...paces);
    if (now - this.last > BURST) this.until = now + most;
    this.last = now;
    const left = this.until - now;
    const box = root?.getBoundingClientRect();
    const seen = !!box && !document.hidden && box.bottom > 0 && box.right > 0 && box.top < window.innerHeight && box.left < window.innerWidth;
    this.share = seen && left > LEAST ? left / most : 0;
    if (!this.share) return;
    this.origin = [box!.left, box!.top];
    this.plot = layers.find((layer) => layer.classList.contains("chart-layer"))?.getBoundingClientRect() ?? null;
    layers.forEach((layer, index) => {
      if (!paces[index]) return;
      this.from!.set(layer, new Map(nodesOf(layer).map((node) => {
        const box = this.shown(node);
        return [node, { box, at: pointOf(node, box), tone: this.toneOf(node) }];
      })));
    });
  }

  remap(layer: Element): ((left: number, top: number) => Point) | null {
    const { plot, origin } = this;
    const [root, now] = [layer.closest(".chart")?.getBoundingClientRect(), layer.getBoundingClientRect()];
    if (!plot || !root || !now.width || !now.height) return null;
    const [x, y] = [plot.left - origin[0] - now.left + root.left, plot.top - origin[1] - now.top + root.top];
    if (Math.max(Math.abs(x), Math.abs(y), Math.abs(plot.width - now.width), Math.abs(plot.height - now.height)) < 0.5) return null;
    return (left, top) => [(x + left * plot.width) / now.width, (y + top * plot.height) / now.height];
  }

  private shown(node: HTMLElement): Box {
    const { left, top, width, height } = node.getBoundingClientRect();
    if (!this.clipped.has(node)) return { left, top, width, height };
    const size = width / node.offsetWidth;
    const [up = 0, right = up, down = up, back = right] = Array.from(getComputedStyle(node).clipPath.split("round")[0].matchAll(/-?[\d.]+(?=px)/g), ([cut]) => Number(cut) * size);
    return { left: left + back, top: top + up, width: width - back - right, height: height - up - down };
  }

  after(root: HTMLElement | null, layers: readonly Element[]) {
    const { from, origin } = this;
    this.from = null;
    if (!from) return;
    this.stop();
    if (!root || !from.size) return;
    const box = root.getBoundingClientRect();
    const size = box.width / root.offsetWidth;
    const zoom = Math.abs(size - 1) > 0.01 ? size : 1;
    const shift: Point = [box.left - origin[0], box.top - origin[1]];
    const plans = layers.flatMap((layer) => {
      const old = from.get(layer);
      if (!old) return [];
      const pace = paceOf(layer, this.share);
      const nodes = nodesOf(layer);
      const moves = nodes.flatMap((node) => (old.has(node) ? this.move(node, old.get(node)!, pace, shift, zoom, nodes.length > CROWD) : []));
      return [...moves, ...nodes.flatMap((node) => (old.has(node) ? [] : this.arrive(node, layer as HTMLElement, pace, zoom))).map((plan) => ({ ...plan, late: moves.length > 0 }))];
    });
    for (const [node, tone] of this.veils) {
      node.style.setProperty("--chart-veil", tone);
      node.style.setProperty("--chart-veil-share", String(this.share));
      node.setAttribute("data-veil", "");
    }
    for (const { node, room } of plans) {
      if (!room) continue;
      for (const side of SIDES) node.style[side] = `${room[side]}px`;
      this.clipped.add(node);
    }
    for (const { node, frames, pace, room, late } of plans) {
      const animation = node.animate(frames, { duration: pace.time * (late ? 0.8 : 1), delay: late ? pace.time * 0.35 : 0, easing: pace.easing, fill: room ? "both" : "backwards" });
      this.running.set(node, [...(this.running.get(node) ?? []), animation]);
      if (room) animation.onfinish = () => this.clear(node, animation);
    }
    if (this.veils.size) root.addEventListener("animationend", this.lifted);
  }

  private clear(node: HTMLElement, animation: Animation) {
    animation.cancel();
    if (this.clipped.delete(node)) for (const side of SIDES) node.style[side] = "";
  }

  private lifted = ({ animationName }: AnimationEvent) => {
    if (animationName === "chart_veil") this.unveil();
  };

  private unveil() {
    for (const node of this.veils.keys()) node.removeAttribute("data-veil");
    this.veils.clear();
  }

  private move(node: HTMLElement, rest: Rest, pace: ChartPace, shift: Point, zoom: number, crowded: boolean): Plan[] {
    const plans: Plan[] = [];
    const kind = kindOf(node);
    if (node.matches(".chart-node, .chart-pie-label")) return plans;
    const box = node.getBoundingClientRect();
    const [wide, tall] = [box.width / zoom, box.height / zoom];
    const [oldWide, oldTall] = [rest.box.width / zoom, rest.box.height / zoom];
    const sized = Math.max(Math.abs(oldWide - wide), Math.abs(oldTall - tall)) >= 0.5;
    if (rest.tone && rest.tone !== this.toneOf(node)) this.veils.set(node.firstElementChild as HTMLElement, rest.tone);
    if (!sized || SPOTS.has(kind)) {
      const at = pointOf(node, box);
      const [x, y] = [(rest.at[0] + shift[0] - at[0]) / zoom, (rest.at[1] + shift[1] - at[1]) / zoom];
      if (Math.hypot(x, y) >= 0.5) plans.push({ node, frames: [{ translate: shiftBy(x, y) }, { translate: shiftBy(0, 0) }], pace });
      const fill = kind === "chart-dot" && sized && wide ? node.querySelector<HTMLElement>(":scope > .chart-dot-fill[data-sized]") : null;
      if (fill) plans.push({ node: fill, frames: [{ scale: String(oldWide / wide) }, { scale: "1" }], pace });
      return plans;
    }
    const [x, y] = [(rest.box.left + shift[0] - box.left) / zoom, (rest.box.top + shift[1] - box.top) / zoom];
    const stretch = [oldWide / wide, oldTall / tall];
    const solid = kind === "chart-bar-fill";
    if (!crowded && (solid ? bends(node, stretch, Math.min(wide, tall)) : BOXES.has(kind))) {
      const host = node.offsetParent!.getBoundingClientRect();
      const [left, top] = [(box.left - host.left) / zoom, (box.top - host.top) / zoom];
      if (solid) {
        const [across, down] = [hold(left, wide, left + x, oldWide), hold(top, tall, top + y, oldTall)];
        const round = getComputedStyle(node).borderRadius;
        const frame = (moveX: number, moveY: number, wide: number, tall: number) => {
          const [[back, front], [up, low]] = [across.cut(wide), down.cut(tall)];
          return { translate: shiftBy(moveX, moveY), clipPath: `inset(${up}px ${front}px ${low}px ${back}px round ${round})` };
        };
        plans.push({ node, frames: [frame(across.move, down.move, oldWide, oldTall), frame(0, 0, wide, tall)], pace, room: { left: across.start, top: down.start, width: across.room, height: down.room } });
      } else {
        const frame = (left: number, top: number, wide: number, tall: number) => ({ left: `${left}px`, top: `${top}px`, width: `${wide}px`, height: `${tall}px` });
        plans.push({ node, frames: [frame(left + x, top + y, oldWide, oldTall), frame(left, top, wide, tall)], pace });
      }
    } else if (stretch.every(Number.isFinite)) {
      plans.push({ node, frames: [{ translate: shiftBy(x + (oldWide - wide) / 2, y + (oldTall - tall) / 2), scale: stretch.join(" ") }, { translate: shiftBy(0, 0), scale: "1 1" }], pace });
    }
    return plans;
  }

  private arrive(node: HTMLElement, layer: HTMLElement, pace: ChartPace, zoom: number): Plan[] {
    if (layer.classList.contains("chart-still")) return [];
    const kind = kindOf(node);
    const [across, down] = EDGES[node.parentElement!.dataset.side ?? ""] ?? MIDDLE;
    if (kind === "chart-dot") return [{ node, frames: [{ offset: 0, opacity: 0, scale: "0" }], pace }];
    if (kindOf(node.parentElement!) !== "chart-bar" || node.parentElement!.classList.contains("chart-bar-track") || kind === "chart-bar-label" || across === down) return [{ node, frames: [{ offset: 0, opacity: 0 }], pace }];
    const [box, plot, base] = [node.getBoundingClientRect(), layer.getBoundingClientRect(), Number(layer.style.getPropertyValue("--chart-base"))];
    const upright = across === MIDDLE[0];
    const home = upright ? plot.top + base * plot.height - (box.top + box.height / 2) : plot.left + base * plot.width - (box.left + box.width / 2);
    return [{ node, frames: [{ offset: 0, translate: upright ? shiftBy(0, home / zoom) : shiftBy(home / zoom, 0), scale: upright ? "1 0" : "0 1" }], pace }];
  }

  private toneOf(node: HTMLElement): string {
    const fill = node.firstElementChild;
    if (!fill || kindOf(fill) !== "chart-cell-fill") return "";
    const { backgroundColor } = getComputedStyle(fill);
    if (!fill.hasAttribute("data-veil")) return backgroundColor;
    const veil = getComputedStyle(fill, "::before");
    return `color-mix(in srgb, ${veil.backgroundColor} ${Number(veil.opacity) * 100}%, ${backgroundColor})`;
  }

  stop() {
    this.from = null;
    for (const [node, animations] of this.running) for (const animation of animations) this.clear(node, animation);
    this.running.clear();
    this.unveil();
  }
}
