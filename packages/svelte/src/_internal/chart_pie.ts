import { chanceOf, inkOf, type ChartBuild, type ChartSeries } from "./chart";
import type { ArcMark } from "./chart_frame";
import { makeDisc } from "./chart_scale";

export function buildPie({ spec, cells, shared, text, paint, hidden }: ChartBuild) {
  const { start = 0, end = 360, inner = 0, outer = 1, total } = spec as { start?: number; end?: number; inner?: number; outer?: number; total?: number };
  const value = shared === "x" ? "y" : "x";
  const slices = cells.flatMap((cell) => {
    const amount = Number(cell[value].to);
    return Number.isFinite(amount) && amount > 0 ? [{ cell, amount, name: String(cell[shared].to ?? cell.index) }] : [];
  });
  const color = (slice: (typeof slices)[number]) => {
    const own = typeof spec.color === "function" ? spec.color(slice.cell.row, slice.cell.index) : spec.color;
    return own ? { color: own, ink: inkOf(own) } : paint(slice.name);
  };
  const tones = slices.map(color);
  const shown = slices.filter((slice) => !hidden.has(slice.name));
  const whole = Math.max(total ?? 0, shown.reduce((sum, slice) => sum + slice.amount, 0)) || 1;
  const used = new Map<string, number>();
  let reached = 0;
  const marks = shown.map((slice): ArcMark => {
    const { cell, amount, name } = slice;
    const from = start + (reached / whole) * (end - start);
    reached += amount;
    const to = start + (reached / whole) * (end - start);
    const copies = used.get(name) ?? 0;
    used.set(name, copies + 1);
    return {
      key: copies ? `${name}~${copies}` : name,
      row: cell.row,
      index: cell.index,
      name,
      series: name,
      ...tones[slices.indexOf(slice)],
      heading: "",
      x: cell.x.to ?? undefined,
      y: cell.y.to ?? undefined,
      value: amount,
      label: text(amount),
      share: amount / whole,
      negative: false,
      active: false,
      slot: null,
      left: (from + to) / 2,
      top: ((inner + 1) / 2) * outer,
      order: (reached - amount / 2) / whole,
      chance: chanceOf(cell.index),
      reach: 0,
      arc: { start: from, end: to, inner: inner * outer, outer }
    };
  });
  const series = slices.map((slice, index): ChartSeries => ({ name: slice.name, color: tones[index].color, mark: "slice", hidden: hidden.has(slice.name) }));
  return { marks, series, disc: makeDisc({ start, end, inner: inner * outer, outer }) };
}
