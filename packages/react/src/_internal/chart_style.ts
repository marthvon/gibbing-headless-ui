import { inkOf, type BarMark, type CellMark, type ChartPair, type ChartRamp, type ChartView, type PlacedMark } from "./chart";
import type { ChartValue } from "./chart_format";
import { isActive, type ChartHovered } from "./chart_frame";
import { discPoint, discSpot, slotKey, type ChartAxisView, type ChartDisc } from "./chart_scale";
import { ringPath, type ChartArc } from "./chart_shape";

export type ChartStyle = Record<string, string | number>;
export type RoundTick = { key: string; value: ChartValue; label: string; path: string; style: ChartStyle };

const turn = Math.PI / 180;
const trim = (value: number) => Math.round(value * 1e5) / 1e5;
const trimmed = (style: ChartStyle): ChartStyle => Object.fromEntries(Object.entries(style).map(([key, value]) => [key, typeof value === "number" ? trim(value) : value]));

export const cssText = (style: ChartStyle) => Object.entries(style).map(([key, value]) => `${key}:${value}`).join(";");

const COLD = { "--chart-color": "var(--chart-cold)", "--chart-text": inkOf("var(--chart-cold)") };
const paint = (mark: PlacedMark) => ({ "--chart-color": mark.color, "--chart-text": mark.ink, "--chart-order": mark.order, "--chart-chance": mark.chance });

export function barStyle(bar: BarMark, size = 1): ChartStyle {
  return trimmed({
    ...paint(bar),
    "--chart-center": bar.center,
    "--chart-size": bar.size,
    "--chart-share": size,
    "--chart-lane": bar.lane,
    "--chart-from": bar.from,
    "--chart-to": bar.to,
    "--chart-base": bar.base,
    "--chart-stretch": bar.stretch,
    "--chart-next": bar.next
  });
}

export function dotStyle(mark: PlacedMark, disc: ChartDisc | null): ChartStyle {
  const spot = disc && discSpot(disc, mark.left, mark.top);
  const [left, top] = spot ? discPoint(disc, spot.angle, spot.radius) : [mark.left, mark.top];
  return trimmed({ ...paint(mark), "--chart-left": left, "--chart-top": top, ...(mark.reach ? { "--chart-dot-size": `${trim(mark.reach * 2)}px` } : undefined) });
}

export function cellStyle(cell: CellMark): ChartStyle {
  return trimmed({ ...paint(cell), ...(cell.cold ? COLD : undefined), "--chart-left": cell.left, "--chart-top": cell.top, "--chart-wide": cell.width, "--chart-tall": cell.height, "--chart-heat": cell.heat });
}

export function rampStyle({ color, middle, cold, hot }: ChartRamp): ChartStyle {
  return trimmed({ "--chart-color": color, "--chart-ramp-middle": middle, "--chart-ramp-cold": cold, "--chart-ramp-hot": hot });
}

export function sliceStyle(mark: PlacedMark): ChartStyle {
  return trimmed(paint(mark));
}

export function sliceSpot({ start, end, inner, outer }: ChartArc, disc: ChartDisc, inside: boolean): ChartStyle {
  const middle = (start + end) / 2;
  const [left, top] = discPoint(disc, middle, inside ? inner + (outer - inner) * (inner ? 0.5 : 0.62) : outer);
  return trimmed({ "--chart-left": left, "--chart-top": top, "--chart-sin": Math.sin(middle * turn), "--chart-cos": Math.cos(middle * turn) });
}

export function layerStyle(view: ChartView, disc = view.disc): ChartStyle {
  const flip = view.shared === "y";
  return trimmed({ "--chart-base": (flip ? view.x : view.y).base, "--chart-flip": flip && !disc ? 1 : 0 });
}

export function discStyle(disc: ChartDisc): ChartStyle {
  const [x, y] = discPoint(disc, 0, 0);
  return trimmed({ "--chart-ratio": disc.width / disc.height, "--chart-hub-x": x, "--chart-hub-y": y, "--chart-start": disc.start, "--chart-span": disc.end - disc.start, "--chart-hole": (disc.inner * disc.outer * 2) / disc.width });
}

export function barArc(bar: BarMark, disc: ChartDisc, shared: "x" | "y" | null, size: number, whole = false): ChartArc {
  const half = (bar.size * size) / 2;
  const middle = bar.center + bar.lane * bar.size;
  const [near, far] = whole ? [bar.base, bar.to < bar.base ? 0 : 1] : [bar.from, bar.to];
  const [a, b] = shared === "y" ? [discSpot(disc, near, middle + half), discSpot(disc, far, middle - half)] : [discSpot(disc, middle - half, near), discSpot(disc, middle + half, far)];
  return { start: a.angle, end: b.angle, inner: a.radius, outer: b.radius };
}

export function roundTicks(view: ChartView, axis: ChartAxisView, along: "x" | "y", values: readonly ChartValue[], labels: readonly string[]): RoundTick[] {
  const disc = view.disc!;
  const whole = Math.abs(disc.end - disc.start) >= 360;
  const corners = view.round ? null : view.x.values.map((value) => view.x.at(value));
  return values.flatMap((value, index) => {
    const at = axis.at(value);
    if (along === "x" && whole && index > 0 && at > 1 - 1e-6) return [];
    const { angle, radius } = along === "x" ? { angle: disc.start + at * (disc.end - disc.start), radius: disc.outer } : { angle: disc.start, radius: discSpot(disc, 0, at).radius };
    const [left, top] = discPoint(disc, angle, radius);
    const [sin, cos] = [Math.sin(angle * turn), Math.cos(angle * turn)];
    const path = along === "x" ? `M${trim(sin * disc.inner * disc.outer * 100)},${trim(-cos * disc.inner * disc.outer * 100)}L${trim(sin * radius * 100)},${trim(-cos * radius * 100)}` : ringPath(disc, at, corners);
    return [{ key: slotKey(value), value, label: labels[index], path, style: trimmed({ "--chart-left": left, "--chart-top": top, "--chart-sin": sin, "--chart-cos": cos }) }];
  });
}

export function cursorLines(view: ChartView, hover: ChartHovered, cross: boolean): { along: "x" | "y"; wide: boolean; style: ChartStyle }[] {
  const lead = view.shared ?? "x";
  const slot = hover.layer === null ? view.slots.find(({ key }) => key === hover.key) : undefined;
  const layers = [...view.layers.values()].filter((layer) => !layer.hidden && !layer.spec.quiet && !(layer.disc && !view.disc));
  const mark = layers.flatMap((layer) => layer.marks.filter((entry) => isActive(layer.id, entry, hover))).at(0);
  if (!mark) return [];
  const cell = "width" in mark ? (mark as CellMark) : undefined;
  const spot = { x: mark.left + (cell ? cell.width / 2 : 0), y: mark.top + (cell ? cell.height / 2 : 0) };
  if (slot) spot[lead] = slot.at;
  const line = (along: "x" | "y") => {
    const size = view[along].width || (slot ? 1 / Math.max(1, view.slots.length - 1) : 0);
    return {
      along,
      wide: size > 0,
      style: trimmed({
        "--chart-at": spot[along],
        "--chart-size": size,
        ...(view.disc ? { "--chart-angle": `${trim(view.disc.start + spot.x * (view.disc.end - view.disc.start))}deg`, "--chart-radius-y": view.disc.outer / view.disc.height } : undefined)
      })
    };
  };
  return cross && !view.disc ? [line(lead), line(lead === "x" ? "y" : "x")] : [line(lead)];
}

function ruleEnds(view: ChartView, along: "x" | "y", value: ChartValue | ChartPair): [number, number] {
  const axis = view[along];
  const [first, last] = Array.isArray(value) ? value : [value, value];
  const [a, b] = [axis.at(first), axis.at(last)];
  const half = Array.isArray(value) ? axis.width / 2 : 0;
  return [Math.min(a, b) - half, Math.max(a, b) + half];
}

export function ruleStyle(view: ChartView, along: "x" | "y", value: ChartValue | ChartPair): { style: ChartStyle; band: boolean; late: boolean } | null {
  const [from, to] = ruleEnds(view, along, value);
  return Number.isFinite(from + to) ? { style: trimmed({ "--chart-from": from, "--chart-to": to }), band: Array.isArray(value), late: from > 0.7 } : null;
}

export function rulePath(view: ChartView, along: "x" | "y", value: ChartValue | ChartPair): string {
  const [from, to] = ruleEnds(view, along, value);
  if (!view.disc || !Number.isFinite(from + to)) return "";
  if (along === "y") return [...new Set([from, to])].map((at) => ringPath(view.disc!, at, view.round ? null : view.x.values.map((entry) => view.x.at(entry)))).join("");
  const { start, end, inner, outer } = view.disc;
  return [...new Set([from, to])].map((at) => {
    const angle = (start + at * (end - start)) * turn;
    return `M${trim(Math.sin(angle) * inner * outer * 100)},${trim(-Math.cos(angle) * inner * outer * 100)}L${trim(Math.sin(angle) * outer * 100)},${trim(-Math.cos(angle) * outer * 100)}`;
  }).join("");
}
