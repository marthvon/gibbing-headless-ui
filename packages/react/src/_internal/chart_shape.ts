import { arc, area, curveCatmullRomClosed, curveLinear, curveLinearClosed, curveMonotoneX, curveMonotoneY, curveStep, curveStepAfter, curveStepBefore, line } from "d3-shape";
import type { LineMark } from "./chart";
import { Signal } from "./chart_frame";
import { paceOf, type ChartGlide, type ChartPace } from "./chart_glide";
import { discPoint, discSpot, type ChartDisc } from "./chart_scale";

export type ChartCurve = "linear" | "smooth" | "step" | "step-before" | "step-after" | ((context: any) => any);
export type PathPoint = Pick<LineMark, "key" | "left" | "top" | "fromLeft" | "fromTop">;
export type PathPoints = readonly (PathPoint | null)[];
export type PathShape = { curve: ChartCurve; shared: "x" | "y" | null; disc: ChartDisc | null; live: boolean };
export type ChartArc = { start: number; end: number; inner: number; outer: number };
export type ArcMap = ReadonlyMap<string, ChartArc>;
export type ArcShape = {
  seed: (arc: ChartArc, before: ChartArc | undefined) => ChartArc;
  path: (arc: ChartArc) => string;
  label?: (arc: ChartArc) => Record<string, string | number>;
  live: boolean;
};

const MANY = 2000;
const AT_REST: ArcMap = new Map();

export const PLOT_BOX = "0 0 1000 1000";
export const discBox = (disc: ChartDisc) => [disc.left, disc.top, disc.width, disc.height].map((side) => Math.round(side * 1e5) / 1e3).join(" ");

const turn = Math.PI / 180;
const CURVES = { linear: curveLinear, step: curveStep, "step-before": curveStepBefore, "step-after": curveStepAfter };

export function drawPath(points: PathPoints, curve: ChartCurve, shared: "x" | "y" | null, disc: ChartDisc | null): { line: string; area: string } {
  if (disc) return drawRound(points, curve, disc);
  const shape = typeof curve === "function" ? curve : curve === "smooth" ? (shared === "y" ? curveMonotoneY : curveMonotoneX) : CURVES[curve];
  const known = (point: PathPoint | null) => point !== null;
  const outline = line<PathPoint | null>().defined(known).curve(shape).x((point) => point!.left * 1000).y((point) => point!.top * 1000);
  const filled = area<PathPoint | null>().defined(known).curve(shape);
  if (shared === "y") filled.y((point) => point!.top * 1000).x0((point) => point!.fromLeft * 1000).x1((point) => point!.left * 1000);
  else filled.x((point) => point!.left * 1000).y0((point) => point!.fromTop * 1000).y1((point) => point!.top * 1000);
  return { line: outline(points) ?? "", area: filled(points) ?? "" };
}

function drawRound(points: PathPoints, curve: ChartCurve, disc: ChartDisc): { line: string; area: string } {
  const spot = (left: number, top: number): [number, number] => {
    const { angle, radius } = discSpot(disc, left, top);
    return [Math.sin(angle * turn) * radius * 100, -Math.cos(angle * turn) * radius * 100];
  };
  const whole = Math.abs(disc.end - disc.start) >= 360 && points.every((point) => point !== null);
  const shape = typeof curve === "function" ? curve : curve === "smooth" ? curveCatmullRomClosed : whole ? curveLinearClosed : curveLinear;
  const outline = line<[number, number] | null>().defined((point) => point !== null).curve(shape);
  const rim = outline(points.map((point) => point && spot(point.left, point.top))) ?? "";
  const based = disc.inner > 0 || points.some((point) => point && point.fromTop < 1);
  const core = based ? (outline([...points].reverse().map((point) => point && spot(point.fromLeft, point.fromTop))) ?? "") : "";
  return { line: rim, area: rim + core };
}

export function drawArc({ start, end, inner, outer }: ChartArc, gap = 0, corner = 0): string {
  const make = arc<unknown>().innerRadius(inner * 100).outerRadius(outer * 100).startAngle(start * turn).endAngle(end * turn).cornerRadius(corner * 100);
  if (gap && Math.abs(end - start) < 360) make.padRadius(outer * 100).padAngle(gap / Math.max(outer, 0.01));
  return make(undefined) ?? "";
}

export function ringPath(disc: ChartDisc, top: number, corners: readonly number[] | null): string {
  if (corners) return drawRound(corners.map((left, index) => ({ key: String(index), left, top, fromLeft: left, fromTop: 1 })), "linear", disc).line;
  const { radius } = discSpot(disc, 0, top);
  return radius > 0 ? drawArc({ start: disc.start, end: disc.end, inner: radius, outer: radius }) : "";
}

function startOf(points: PathPoints, before: PathPoints): PathPoints {
  const old = before.filter((point) => point !== null);
  const known = new Map(old.map((point) => [point.key, point]));
  const pairs = points.flatMap((point) => (point && known.has(point.key) ? [[point, known.get(point.key)!] as const] : []));
  if (!pairs.length) return points.map((point, index) => point && { ...point, ...old[Math.round((index / Math.max(1, points.length - 1)) * (old.length - 1))], key: point.key });
  const [first, last] = [pairs[0], pairs[pairs.length - 1]];
  const drift = (side: "left" | "top", point: PathPoint) => {
    const room = last[0][side] - first[0][side];
    const slope = Math.abs(room) > 1e-6 && side === "left" ? (last[1][side] - first[1][side]) / room : 1;
    return first[1][side] + (point[side] - first[0][side]) * slope;
  };
  return points.map((point) => {
    if (!point) return null;
    const match = known.get(point.key);
    if (match) return match;
    const place = drift("left", point);
    const left = point.left < 0 || point.left > 1 ? place : Math.min(1, Math.max(0, place));
    return { ...point, left, fromLeft: point.fromLeft === point.left ? left : point.fromLeft };
  });
}

const samePoints = (a: PathPoints, b: PathPoints) => a.length === b.length && a.every((point, index) => {
  const other = b[index];
  return point === other || (!!point && !!other && point.key === other.key && point.left === other.left && point.top === other.top && point.fromLeft === other.fromLeft && point.fromTop === other.fromTop);
});

class Tween {
  protected frame = 0;
  private clock: Animation | null = null;

  protected run(layer: HTMLElement, { time, easing }: ChartPace, draw: (progress: number | null) => void) {
    const clock = (this.clock = layer.animate(null, { duration: time, easing }));
    const step = () => {
      const progress = clock.effect?.getComputedTiming().progress ?? null;
      this.frame = progress === null ? 0 : requestAnimationFrame(step);
      draw(progress);
    };
    step();
  }

  stop() {
    this.clock?.cancel();
    cancelAnimationFrame(this.frame);
    this.frame = 0;
  }
}

const mix = (a: number, b: number, share: number) => a + (b - a) * share;

export class ArcTween extends Tween {
  readonly arcs = new Signal(AT_REST);
  private shown: ArcMap = AT_REST;
  private goal: ArcMap | null = null;

  to(next: ArcMap, layer: HTMLElement, glide: ChartGlide, { seed, path, label, live }: ArcShape) {
    const { goal } = this;
    const alike = (a: ChartArc, b: ChartArc | undefined) => !!b && a.start === b.start && a.end === b.end && a.inner === b.inner && a.outer === b.outer;
    if (goal && goal.size === next.size && [...next].every(([key, arc]) => alike(arc, goal.get(key)))) return;
    const shown = new Map([...(goal ?? []), ...this.shown]);
    const moving = this.frame > 0;
    const draw = (arcs: ArcMap) => {
      this.shown = arcs;
      this.arcs.set(live ? arcs : AT_REST);
      if (live) return;
      for (const node of Array.from(layer.querySelectorAll<HTMLElement | SVGElement>(":scope > .chart-disc [data-key]"))) {
        const arc = arcs.get(node.dataset.key ?? "") ?? next.get(node.dataset.key ?? "");
        if (!arc) continue;
        if (node instanceof SVGElement) node.firstElementChild?.setAttribute("d", path(arc));
        else for (const [name, value] of Object.entries(label?.(arc) ?? {})) node.style.setProperty(name, String(value));
      }
    };
    this.stop();
    this.goal = next;
    const pace = paceOf(layer, glide.share);
    if (!pace.time || !shown.size) {
      if (moving) draw(AT_REST);
      return;
    }
    let before: ChartArc | undefined;
    const start = new Map([...next].map(([key, arc]) => {
      const from = shown.get(key) ?? seed(arc, before);
      before = from;
      return [key, from];
    }));
    this.run(layer, pace, (progress) => {
      const at = (key: string, arc: ChartArc, side: keyof ChartArc) => mix(start.get(key)![side], arc[side], progress!);
      draw(progress === null ? AT_REST : new Map([...next].map(([key, arc]) => [key, { start: at(key, arc, "start"), end: at(key, arc, "end"), inner: at(key, arc, "inner"), outer: at(key, arc, "outer") }])));
    });
  }
}

export class PathTween extends Tween {
  readonly points = new Signal<PathPoints>([]);
  private shown: PathPoints = [];
  private goal: PathPoints = [];
  private places = new Map<string, number>();
  private shape: PathShape = { curve: "linear", shared: null, disc: null, live: false };

  to(next: PathPoints, layer: HTMLElement, glide: ChartGlide, shape: PathShape) {
    this.shape = shape;
    if (shape.live) this.points.set(this.shown);
    if (samePoints(next, this.goal)) return;
    const moving = this.frame > 0;
    this.stop();
    this.goal = next;
    this.places = new Map(next.map((point, index) => [point?.key ?? "", index]));
    const pace = paceOf(layer, glide.share);
    if (!pace.time || next.length > MANY || !this.shown.some(Boolean)) {
      this.shown = next;
      if (shape.live) this.points.set(next);
      if (moving) this.draw(layer);
      return;
    }
    const remap = shape.disc ? null : glide.remap(layer);
    const start = startOf(next, !remap ? this.shown : this.shown.map((point) => {
      if (!point) return null;
      const [[left, top], [fromLeft, fromTop]] = [remap(point.left, point.top), remap(point.fromLeft, point.fromTop)];
      return { key: point.key, left, top, fromLeft, fromTop };
    }));
    this.run(layer, pace, (progress) => {
      this.shown = progress === null ? next : next.map((point, index) => {
        const old = start[index];
        return point && old && { key: point.key, left: mix(old.left, point.left, progress), top: mix(old.top, point.top, progress), fromLeft: mix(old.fromLeft, point.fromLeft, progress), fromTop: mix(old.fromTop, point.fromTop, progress) };
      });
      this.draw(layer);
    });
  }

  private draw(layer: HTMLElement) {
    const { shown, goal, places } = this;
    const { curve, shared, disc, live } = this.shape;
    const host = disc ? layer.firstElementChild! : layer;
    if (live) this.points.set(shown);
    else {
      const { line, area } = drawPath(shown, curve, shared, disc);
      host.querySelector(":scope > .chart-svg-line > .chart-line")?.setAttribute("d", line);
      host.querySelector(":scope > .chart-svg-area > .chart-area")?.setAttribute("d", area);
    }
    const spot = ({ left, top }: PathPoint) => {
      if (!disc) return [left, top];
      const { angle, radius } = discSpot(disc, left, top);
      return discPoint(disc, angle, radius);
    };
    for (const dot of Array.from(host.querySelectorAll<HTMLElement>(":scope > .chart-dot"))) {
      const at = places.get(dot.dataset.key ?? "") ?? -1;
      const [now, end] = [shown[at], goal[at]];
      if (!now || !end || now === end) dot.style.removeProperty("translate");
      else {
        const [from, to] = [spot(now), spot(end)];
        dot.style.translate = `${(from[0] - to[0]) * 100}cqw ${(from[1] - to[1]) * 100}cqh`;
      }
    }
  }
}
