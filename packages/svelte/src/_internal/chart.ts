import { isoDate, isoText, numberText, type ChartValue } from "./chart_format";
import { makeAxis, makeDisc, slotKey, type ChartAxisView, type ChartDisc, type ChartDomain, type ChartFormat, type ChartPolar, type ChartScale } from "./chart_scale";

export type { ChartValue } from "./chart_format";
export type { ChartDomain, ChartFormat, ChartPolar, ChartScale } from "./chart_scale";
export type ChartPair = readonly [ChartValue, ChartValue];
export type ChartField<T, V = ChartValue> = (keyof T & string) | ((row: T, index: number) => V | null | undefined);
export type ChartSpan<T> = ChartField<T, ChartValue | ChartPair> | readonly [ChartField<T>, ChartField<T>];
export type ChartColor<T> = string | ((row: T, index: number) => string | null | undefined);
export type ChartStacking = "sum" | "share" | "center";
export type ChartTrack = "shared" | "item" | "none";

export type ChartMark<T = any> = {
  key: string;
  row: T;
  index: number;
  name: string;
  color: string;
  heading: string;
  x: ChartValue | undefined;
  y: ChartValue | undefined;
  value: ChartValue | ChartPair;
  label: string;
  share: number | undefined;
  negative: boolean;
  active: boolean;
  path?: string;
};
export type PlacedMark = ChartMark & { slot: string | null; series: string; ink: string; left: number; top: number; order: number; chance: number; reach: number };
export type BarMark = PlacedMark & {
  center: number;
  size: number;
  lane: number;
  from: number;
  to: number;
  side: "top" | "right" | "bottom" | "left" | "all";
  spanned: boolean;
  joined: boolean;
  base: number;
  stretch: number;
  next: number;
};
export type LineMark = PlacedMark & { fromLeft: number; fromTop: number; lone: boolean };
export type CellMark = PlacedMark & { width: number; height: number; heat: number; cold: boolean };

export type ChartSeries = { name: string; color: string; mark: string; hidden: boolean };
export type ChartLayerView = {
  id: string;
  spec: ChartLayerSpec;
  name: string;
  color: string;
  ink: string;
  hidden: boolean;
  marks: readonly PlacedMark[];
  line: readonly (LineMark | null)[];
  disc: ChartDisc | null;
};
export type ChartSlot = { key: string; value: ChartValue; label: string; at: number };
export type ChartRamp = { low: string; high: string; color: string; middle: number; cold: number; hot: number };
export type ChartView = {
  shared: "x" | "y" | null;
  x: ChartAxisView;
  y: ChartAxisView;
  disc: ChartDisc | null;
  round: boolean;
  layers: ReadonlyMap<string, ChartLayerView>;
  slots: readonly ChartSlot[];
  series: readonly ChartSeries[];
  ramp: ChartRamp | null;
  track: ChartTrack;
  based: boolean;
  ruled: boolean;
  clip: boolean;
  empty: boolean;
};

export type ChartLayerSpec = {
  kind: "bars" | "line" | "dots" | "cells" | "rule" | "axis" | "custom";
  mark: string;
  data?: readonly any[];
  x?: ChartSpan<any> | ChartValue | ChartPair;
  y?: ChartSpan<any> | ChartValue | ChartPair;
  value?: ChartField<any, number>;
  itemKey?: (row: any, index: number) => string | number;
  name?: string;
  color?: ChartColor<any>;
  quiet?: boolean;
  stack?: boolean | string;
  overlay?: boolean;
  colorBy?: ChartField<any>;
  filled?: boolean;
  connect?: boolean;
  labelled?: boolean;
  low?: number;
  high?: number;
  middle?: number;
  build?: (layer: ChartBuild) => { marks: PlacedMark[]; series?: ChartSeries[]; disc?: ChartDisc | null };
  [extra: string]: unknown;
};
export type ChartBuild = {
  spec: ChartLayerSpec;
  cells: readonly ChartCell[];
  shared: "x" | "y";
  text: (value: number) => string;
  paint: ChartPaint;
  hidden: ReadonlySet<string>;
};
export type ChartOptions = {
  data?: readonly any[];
  x?: ChartSpan<any>;
  y?: ChartSpan<any>;
  itemKey?: (row: any, index: number) => string | number;
  xDomain?: ChartDomain;
  yDomain?: ChartDomain;
  xScale?: ChartScale;
  yScale?: ChartScale;
  xFormat?: ChartFormat;
  yFormat?: ChartFormat;
  locale?: string;
  padding?: number;
  stacking?: ChartStacking;
  polar?: boolean | ChartPolar;
  track?: ChartTrack;
  hidden?: readonly string[];
};
export type ChartSource = { id: string; spec: ChartLayerSpec };
export type ChartPaint = (name: string) => { color: string; ink: string };

type Reading = ChartValue | null;
type Reach = { from: Reading; to: Reading; pair: boolean };
export type ChartCell = { row: any; index: number; x: Reach; y: Reach };
type Layer = ChartSource & { cells: ChartCell[]; name: string; hidden: boolean };
type Side = "x" | "y";

export function inkOf(color: string): string {
  const slot = /^var\(--chart-(\d|other|hot|cold)\)$/.exec(color.trim());
  return `var(--chart-${slot ? `${slot[1]}-` : ""}ink, var(--chart-surface, Canvas))`;
}
const SERIES: ReadonlySet<string> = new Set(["bars", "line", "dots", "cells"]);

function isPair(value: unknown): value is readonly [any, any] {
  return Array.isArray(value);
}

function clean(value: unknown): Reading {
  if (value === null || value === undefined || value === "" || (typeof value === "number" && !Number.isFinite(value))) return null;
  if (value instanceof Date) return Number.isNaN(+value) ? null : value;
  return typeof value === "number" ? value : String(value);
}

export function pick<V>(field: ChartField<any, V> | undefined, row: any, index: number): V | null | undefined {
  return typeof field === "function" ? field(row, index) : field === undefined ? undefined : row?.[field];
}

export function kindOf({ colorBy }: ChartLayerSpec, row: any, index: number): string {
  return String(pick(colorBy, row, index) ?? "");
}

function reach(field: ChartSpan<any> | undefined, row: any, index: number): Reach {
  const value = isPair(field) ? [pick(field[0], row, index), pick(field[1], row, index)] : pick(field as ChartField<any, ChartValue | ChartPair>, row, index);
  if (!isPair(value)) return { from: null, to: clean(value), pair: false };
  const [from, to] = [clean(value[0]), clean(value[1])];
  return from === null || to === null ? { from: null, to: null, pair: true } : { from, to, pair: true };
}

function amountOf(value: Reading): number {
  return value === null ? NaN : isoText(value) ? +isoDate(value) : +value;
}

function stretchOf(bar: BarMark, end: number): number {
  return Math.abs(end - bar.base) < 1e-9 ? 1 : ((end < bar.base ? 0 : 1) - bar.base) / (end - bar.base);
}

export function chanceOf(index: number): number {
  let mixed = Math.imul(index + 1, 0x9e3779b1);
  mixed = Math.imul(mixed ^ (mixed >>> 15), 0x85ebca6b);
  mixed = Math.imul(mixed ^ (mixed >>> 13), 0xc2b2ae35);
  return ((mixed ^ (mixed >>> 16)) >>> 0) / 2 ** 32;
}

function readLayers(sources: readonly ChartSource[], options: ChartOptions): Layer[] {
  return sources.map(({ id, spec }) => {
    const [x, y] = [(spec.x ?? options.x) as ChartSpan<any>, (spec.y ?? options.y) as ChartSpan<any>];
    const rows = spec.kind === "rule" || spec.kind === "axis" ? [] : (spec.data ?? options.data ?? []);
    return { id, spec, cells: rows.map((row, index) => ({ row, index, x: reach(x, row, index), y: reach(y, row, index) })), name: spec.name ?? "", hidden: false };
  });
}

function sharedSide(options: ChartOptions, layers: readonly Layer[]): Side | null {
  if ((options.x === undefined) !== (options.y === undefined)) return options.x === undefined ? "y" : "x";
  const some = (layer: Layer, side: Side, test: (value: ChartValue) => boolean) => layer.cells.some((cell) => cell[side].to !== null && test(cell[side].to!));
  for (const layer of layers) {
    if (layer.spec.kind !== "bars" && layer.spec.kind !== "line" && layer.spec.kind !== "dots") continue;
    for (const test of [(value: ChartValue) => typeof value === "string" && !isoText(value), (value: ChartValue) => typeof value !== "number"]) {
      if (some(layer, "x", test)) return "x";
      if (some(layer, "y", test)) return "y";
    }
    if (layer.spec.kind !== "dots") return layer.cells.some((cell) => cell.y.pair && !cell.x.pair) && layer.spec.kind === "bars" && options.x === undefined ? "y" : "x";
  }
  return null;
}

const stackOf = ({ spec }: Layer) => (spec.stack ? `${spec.kind}:${spec.stack === true ? "" : spec.stack}` : null);

function stackUp(layers: readonly Layer[], shared: Side, value: Side, stacking: ChartStacking): Map<string, Map<number, readonly [number, number]>> {
  const groups = new Map<string, Layer[]>();
  for (const layer of layers) {
    const stack = stackOf(layer);
    if (stack) groups.set(stack, [...(groups.get(stack) ?? []), layer]);
  }
  const placed = new Map<string, Map<number, readonly [number, number]>>();
  for (const group of groups.values()) {
    const pieces = group.flatMap((layer) =>
      layer.cells.flatMap((cell) => (cell[shared].to === null || Number.isNaN(amountOf(cell[value].to)) ? [] : [{ layer, cell, key: slotKey(cell[shared].to), amount: amountOf(cell[value].to) }]))
    );
    const totals = new Map<string, number>();
    for (const { key, amount } of pieces) totals.set(key, (totals.get(key) ?? 0) + Math.abs(amount));
    const reached = new Map<string, number>();
    for (const { layer, cell, key, amount } of pieces) {
      const total = totals.get(key) || 1;
      const size = stacking === "share" ? amount / total : amount;
      const end = stacking === "center" ? key : `${key}${amount < 0 ? "-" : "+"}`;
      const from = reached.get(end) ?? (stacking === "center" ? -total / 2 : 0);
      reached.set(end, from + size);
      if (!placed.has(layer.id)) placed.set(layer.id, new Map());
      placed.get(layer.id)!.set(cell.index, [from, from + size]);
    }
  }
  return placed;
}

function packLanes(cells: readonly ChartCell[], shared: Side, value: Side): { lanes: ReadonlyMap<number, number>; count: number; crowded: boolean } {
  const rows = new Map<string, { index: number; from: number; to: number }[]>();
  for (const cell of cells) {
    const at = cell[shared].to;
    if (at === null || !cell[value].pair) continue;
    const ends = [amountOf(cell[value].from), amountOf(cell[value].to)];
    rows.set(slotKey(at), [...(rows.get(slotKey(at)) ?? []), { index: cell.index, from: Math.min(...ends), to: Math.max(...ends) }]);
  }
  const lanes = new Map<number, number>();
  let count = 1;
  let crowded = false;
  for (const row of rows.values()) {
    crowded ||= row.length > 1;
    const ends: number[] = [];
    for (const { index, from, to } of row.sort((a, b) => a.from - b.from)) {
      const free = ends.findIndex((end) => end <= from);
      const lane = free < 0 ? ends.length : free;
      ends[lane] = to;
      lanes.set(index, lane);
    }
    count = Math.max(count, ends.length);
  }
  return { lanes, count, crowded };
}

export function computeView(options: ChartOptions, sources: readonly ChartSource[], paint: ChartPaint, last: ChartView | null): ChartView {
  const layers = readLayers(sources, options);
  const hidden = new Set(options.hidden ?? []);
  const shared = sharedSide(options, layers);
  const along: Side = shared ?? "x";
  const value: Side = along === "x" ? "y" : "x";
  const disc = options.polar ? makeDisc({ outer: layers.some(({ spec }) => spec.kind === "axis" && spec.side === "x") ? 0.8 : 1, ...(options.polar === true ? undefined : options.polar) }) : null;
  for (const layer of layers) {
    const field = layer.spec.kind === "cells" ? layer.spec.value : (layer.spec[value] ?? options[value]);
    if (typeof field === "string") layer.name ||= field;
    if (layer.spec.colorBy) layer.cells = layer.cells.filter((cell) => !hidden.has(kindOf(layer.spec, cell.row, cell.index)));
    else if (SERIES.has(layer.spec.kind)) layer.hidden = !!layer.name && hidden.has(layer.name);
  }
  const live = layers.filter((layer) => !layer.hidden && (SERIES.has(layer.spec.kind) || layer.spec.kind === "rule"));
  const [bars, lines, dots, cells, rules] = (["bars", "line", "dots", "cells", "rule"] as const).map((kind) => live.filter((layer) => layer.spec.kind === kind));
  const stacking = options.stacking ?? "sum";
  const stacks = stackUp(live, along, value, stacking);
  const share = stacking === "share" && stacks.size > 0;
  const grown = [...bars, ...lines.filter((layer) => layer.spec.filled)];

  const axis = (side: Side) => {
    const stacked = (layer: Layer) => (side === value ? stacks.get(layer.id) : undefined);
    const banded = [...cells, ...(side === shared ? bars : [])];
    const role = shared === null || (side === shared && !bars.length && !lines.length) ? "free" : side === shared ? "shared" : "value";
    return makeAxis({
      side,
      role,
      band: banded.some((layer) => layer.cells.some((cell) => cell[side].to !== null && !cell[side].pair)),
      point: side === "y" || lines.length > 0,
      room: side === value && live.some((layer) => layer.spec.labelled) ? (side === "y" ? 0.07 : 0.12) : 0,
      zero: side === value && grown.some((layer) => !stacks.has(layer.id) && layer.cells.some((cell) => cell[value].to !== null && !cell[value].pair)),
      nice: role !== "shared" && !(side === value && stacking === "center" && stacks.size > 0),
      share: side === value && share,
      padding: options.padding ?? (bars.length ? 0.25 : cells.length ? 0.06 : 0),
      edge: options.padding ?? (side === "x" ? 0 : 0.5),
      wrap: !!disc && side === "x",
      values: live.flatMap((layer) => stacked(layer) ? [...stacked(layer)!.values()].flat() : layer.cells.flatMap((cell) => [cell[side].from, cell[side].to])).filter((entry) => entry !== null),
      marks: rules.flatMap((layer) => [layer.spec[side]].flat().map(clean)).filter((entry) => entry !== null),
      scale: options[`${side}Scale`],
      domain: options[`${side}Domain`],
      format: options[`${side}Format`],
      locale: options.locale
    });
  };
  const axes = { x: axis("x"), y: axis("y") };
  const [sharedAxis, valueAxis] = [axes[along], axes[value]];
  const number = numberText(options.locale, false);
  const spot = (at: number, reached: number): [number, number] => (along === "x" ? [at, reached] : [reached, at]);

  const views = new Map<string, ChartLayerView>();
  const series = new Map<string, ChartSeries>();
  const slots = new Map<string, ChartSlot>();
  const lanes = [...new Set(bars.filter((layer) => !layer.spec.overlay).map((layer) => stackOf(layer) ?? layer.id))];
  const widest = Math.max(0, ...dots.flatMap((layer) => (layer.spec.value ? layer.cells.map((cell) => Math.abs(Number(pick(layer.spec.value, cell.row, cell.index))) || 0) : [])));
  let ramp: ChartRamp | null = null;
  let crowded = false;

  for (const layer of layers) {
    const { id, spec, name } = layer;
    const plain = typeof spec.color === "string";
    if (spec.kind === "axis") continue;
    const painted = plain || !SERIES.has(spec.kind) || spec.kind === "cells" || spec.colorBy ? undefined : paint(name || id);
    const color = plain ? (spec.color as string) : (painted?.color ?? (spec.kind === "cells" ? "var(--chart-hot)" : "currentColor"));
    const view = {
      id,
      spec,
      name,
      color,
      ink: painted?.ink ?? inkOf(color),
      hidden: layer.hidden,
      marks: [] as PlacedMark[],
      line: [] as (LineMark | null)[],
      disc
    };
    views.set(id, view);
    const list = (entry: ChartSeries) => {
      if (!spec.quiet && entry.name && !series.has(entry.name)) series.set(entry.name, entry);
    };
    if (spec.kind === "rule") continue;
    if (spec.kind === "custom") {
      const built = spec.build!({ spec, cells: layer.cells, shared: along, text: valueAxis.text as (value: number) => string, paint, hidden });
      view.marks = built.marks;
      view.disc = built.disc ?? null;
      built.series?.forEach(list);
      continue;
    }
    if (!spec.colorBy && spec.kind !== "cells") list({ name, color: view.color, mark: spec.mark, hidden: layer.hidden });
    if (layer.hidden) {
      const before = last?.layers.get(id);
      if (before) Object.assign(view, { marks: before.marks, line: before.line });
      continue;
    }

    const used = new Map<string, number>();
    const stacked = stacks.get(id);
    const keyed = spec.itemKey ?? (spec.data ? undefined : options.itemKey);
    const mark = (cell: ChartCell, order: number, left: number, top: number): PlacedMark => {
      const [at, to] = [cell[along], cell[value]];
      const piece = share ? stacked?.get(cell.index) : undefined;
      const own = typeof spec.color === "function" ? spec.color(cell.row, cell.index) : undefined;
      const kind = spec.colorBy ? kindOf(spec, cell.row, cell.index) : undefined;
      const each = kind === undefined ? undefined : paint(kind);
      const base = keyed ? String(keyed(cell.row, cell.index)) : shared === null || at.to === null ? String(cell.index) : slotKey(at.to);
      const copies = used.get(base) ?? 0;
      used.set(base, copies + 1);
      const words = share ? number : valueAxis.text;
      return {
        key: copies ? `${base}~${copies}` : base,
        row: cell.row,
        index: cell.index,
        name: kind ?? name,
        series: kind ?? name,
        color: own ?? each?.color ?? view.color,
        ink: own ? inkOf(own) : (each?.ink ?? view.ink),
        heading: at.to === null ? "" : at.pair ? sharedAxis.range(at.from!, at.to) : sharedAxis.text(at.to),
        x: cell.x.to ?? undefined,
        y: cell.y.to ?? undefined,
        value: to.pair ? [to.from!, to.to!] : to.to!,
        label: to.pair ? valueAxis.range(to.from!, to.to!) : (words as (value: any) => string)(share ? amountOf(to.to) : to.to!),
        share: piece && Math.abs(piece[1] - piece[0]),
        negative: to.pair ? amountOf(to.to) < amountOf(to.from) : amountOf(to.to) < 0,
        active: false,
        slot: at.to === null ? null : slotKey(at.to),
        left,
        top,
        order: Math.min(1, Math.max(0, order || 0)),
        chance: chanceOf(cell.index),
        reach: 0
      };
    };
    const note = (made: PlacedMark, at: number) => {
      if (made.slot !== null && !spec.quiet && !slots.has(made.slot)) slots.set(made.slot, { key: made.slot, value: made[along]!, label: made.heading, at });
    };

    if (spec.kind === "bars") {
      const packed = packLanes(layer.cells, along, value);
      crowded ||= packed.crowded;
      const count = (spec.overlay ? 1 : lanes.length) * packed.count;
      const first = spec.overlay ? 0 : lanes.indexOf(stackOf(layer) ?? id) * packed.count;
      const made: BarMark[] = [];
      for (const cell of layer.cells) {
        const [at, to] = [cell[along], cell[value]];
        const ends: readonly [Reading, Reading] = stacked?.get(cell.index) ?? [to.from, to.to];
        if (at.to === null || ends[1] === null) continue;
        const [from, end] = [ends[0] === null ? valueAxis.base : valueAxis.at(ends[0]), valueAxis.at(ends[1])];
        const [near, far] = [at.pair ? sharedAxis.at(at.from!) : NaN, sharedAxis.at(at.to)];
        const center = at.pair ? (near + far) / 2 : far;
        if (!Number.isFinite(from + end + center)) continue;
        const bar: BarMark = {
          ...mark(cell, center, ...spot(center, end)),
          center,
          size: (at.pair ? Math.abs(far - near) : sharedAxis.width) / count,
          lane: first + (packed.lanes.get(cell.index) ?? 0) - (count - 1) / 2,
          from,
          to: end,
          side: to.pair || stacking === "center" ? "all" : along === "x" ? (end <= from ? "top" : "bottom") : end >= from ? "right" : "left",
          spanned: at.pair,
          joined: false,
          base: to.pair ? from : valueAxis.base,
          stretch: 1,
          next: 1
        };
        bar.stretch = stretchOf(bar, end);
        made.push(bar);
        note(bar, center);
      }
      made.forEach((bar, index) => {
        const next = made[index + 1];
        if (next && bar.to !== bar.from) bar.next = Math.min(1, Math.abs((next.to - next.from) / (bar.to - bar.from)));
      });
      view.marks = made;
    } else if (spec.kind === "line") {
      const points = layer.cells.map((cell): LineMark | null => {
        const [at, to] = [cell[along], cell[value]];
        const ends: readonly [Reading, Reading] = stacked?.get(cell.index) ?? [to.from, to.to];
        if (at.to === null || ends[1] === null) return null;
        const [where, end] = [sharedAxis.at(at.to), valueAxis.at(ends[1])];
        if (!Number.isFinite(where + end)) return null;
        const [fromLeft, fromTop] = spot(where, ends[0] === null ? valueAxis.base : valueAxis.at(ends[0]));
        const point: LineMark = { ...mark(cell, where, ...spot(where, end)), fromLeft, fromTop, lone: false };
        note(point, where);
        return point;
      });
      view.line = spec.connect ? points.filter((point) => point !== null) : points;
      view.line.forEach((point, index) => point && (point.lone = !view.line[index - 1] && !view.line[index + 1]));
      view.marks = view.line.filter((point) => point !== null);
    } else if (spec.kind === "dots") {
      const [small, large] = [spec.low ?? 6, spec.high ?? 40];
      view.marks = layer.cells.flatMap((cell) => {
        if (cell.x.to === null || cell.y.to === null) return [];
        const at = sharedAxis.at(cell[along].to!);
        const [left, top] = spot(at, valueAxis.at(stacked?.get(cell.index)?.[1] ?? cell[value].to!));
        if (!Number.isFinite(left + top)) return [];
        const size = Math.abs(Number(pick(spec.value, cell.row, cell.index))) || 0;
        const dot = { ...mark(cell, at, left, top), reach: spec.value ? Math.max(small, widest ? Math.sqrt(size / widest) * large : 0) / 2 : 0 };
        if (shared) note(dot, at);
        return [dot];
      });
    } else {
      const heats = layer.cells.map((cell) => clean(pick(spec.value, cell.row, cell.index))).map(amountOf);
      const known = heats.filter(Number.isFinite);
      const low = spec.low ?? known.reduce((least, heat) => Math.min(least, heat), Infinity);
      const high = spec.high ?? known.reduce((most, heat) => Math.max(most, heat), -Infinity);
      const middle = spec.middle ?? low;
      const room = Math.max(middle - low, high - middle);
      if (known.length && !spec.quiet) ramp ??= { low: number(low), high: number(high), color: view.color, middle: high > low ? Math.max(0, (middle - low) / (high - low)) : 0, cold: room ? Math.max(0, middle - low) / room : 0, hot: room ? Math.max(0, high - middle) / room : 1 };
      view.marks = layer.cells.flatMap((cell, index): CellMark[] => {
        const heat = heats[index];
        if (cell.x.to === null || cell.y.to === null || !Number.isFinite(heat)) return [];
        const edges = (side: Side): [number, number] => {
          const { from, to, pair } = cell[side];
          const [near, far] = [pair ? axes[side].at(from!) : NaN, axes[side].at(to!)];
          return pair ? [Math.min(near, far), Math.abs(far - near)] : [far - axes[side].width / 2, axes[side].width];
        };
        const [[left, width], [top, height]] = [edges("x"), edges("y")];
        if (!Number.isFinite(left + top)) return [];
        const cold = heat < middle;
        return [{
          ...mark(cell, (left + top) / 2, left, top),
          key: `${slotKey(cell.x.to)}|${slotKey(cell.y.to)}`,
          heading: `${axes.x.text(cell.x.to)}, ${axes.y.text(cell.y.to)}`,
          value: heat,
          label: number(heat),
          negative: heat < 0,
          width,
          height,
          heat: room > 0 ? Math.min(1, Math.max(0, Math.abs(heat - middle) / room)) : 1,
          cold
        }];
      });
    }
    if (!spec.colorBy) continue;
    (spec.data ?? options.data ?? []).forEach((row, index) => {
      const kind = kindOf(spec, row, index);
      const own = typeof spec.color === "function" ? spec.color(row, index) : undefined;
      list({ name: kind, color: own ?? paint(kind).color, mark: spec.mark, hidden: hidden.has(kind) });
    });
  }

  const outermost = new Map<string, BarMark>();
  for (const layer of bars) {
    if (!stackOf(layer)) continue;
    for (const bar of views.get(layer.id)!.marks as BarMark[]) {
      bar.joined = true;
      if (bar.from !== bar.to) outermost.set(`${stackOf(layer)}${bar.slot}${bar.negative && stacking !== "center"}`, bar);
    }
  }
  for (const layer of bars) {
    const stack = stackOf(layer);
    if (stack) for (const bar of views.get(layer.id)!.marks as BarMark[]) bar.stretch = stretchOf(bar, outermost.get(`${stack}${bar.slot}${bar.negative && stacking !== "center"}`)?.to ?? bar.to);
  }
  for (const bar of outermost.values()) bar.joined = false;

  const steady = shared && !crowded && (bars.length || lines.length || (dots.length && sharedAxis.discrete));
  const track = options.track ?? (steady ? "shared" : "item");
  return {
    shared,
    x: axes.x,
    y: axes.y,
    disc,
    round: bars.length > 0 || !axes.x.discrete,
    layers: views,
    slots: [...slots.values()].sort((a, b) => a.at - b.at),
    series: [...series.values()],
    ramp,
    track: track === "shared" && !shared ? "item" : track,
    based: stacking !== "center",
    ruled: !sources.some(({ spec }) => spec.kind === "cells"),
    clip: (!!options.xDomain || !!options.yDomain) && [...views.values()].some((entry) => !entry.disc && entry.marks.some((mark) => Math.min(mark.left, mark.top) < -1e-3 || Math.max(mark.left, mark.top) > 1.001)),
    empty: ![...views.values()].some((view) => !view.hidden && view.marks.length)
  };
}
