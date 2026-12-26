import { chanceOf, inkOf, kindOf, type CellMark, type ChartBuild, type ChartSeries } from "./chart";

type Box = { left: number; top: number; width: number; height: number };
type Piece<T> = { item: T; amount: number };

export function squarify<T>(pieces: readonly Piece<T>[], box: Box): (Box & { item: T })[] {
  const placed: (Box & { item: T })[] = [];
  let rest = [...pieces].sort((a, b) => b.amount - a.amount);
  let room = { ...box };
  while (rest.length) {
    const total = rest.reduce((sum, { amount }) => sum + amount, 0);
    const scale = (room.width * room.height) / total;
    const side = Math.min(room.width, room.height);
    const worst = (row: readonly Piece<T>[]) => {
      const area = row.reduce((sum, { amount }) => sum + amount, 0) * scale;
      const [most, least] = [row[0].amount * scale, row[row.length - 1].amount * scale];
      return Math.max((side * side * most) / (area * area), (area * area) / (side * side * least));
    };
    let count = 1;
    while (count < rest.length && worst(rest.slice(0, count + 1)) <= worst(rest.slice(0, count))) count++;
    const row = rest.slice(0, count);
    const share = row.reduce((sum, { amount }) => sum + amount, 0) / total;
    const across = room.width >= room.height;
    const depth = (across ? room.width : room.height) * share;
    let reached = 0;
    for (const { item, amount } of row) {
      const length = (amount / (total * share)) * side;
      placed.push(across ? { item, left: room.left, top: room.top + reached, width: depth, height: length } : { item, left: room.left + reached, top: room.top, width: length, height: depth });
      reached += length;
    }
    room = across ? { ...room, left: room.left + depth, width: room.width - depth } : { ...room, top: room.top + depth, height: room.height - depth };
    rest = rest.slice(count);
  }
  return placed;
}

export function buildTreemap({ spec, cells, shared, text, paint, hidden }: ChartBuild) {
  const wide = Number(spec.ratio) || 1.6;
  const value = shared === "x" ? "y" : "x";
  const series = new Map<string, ChartSeries>();
  const groups = new Map<string, Piece<{ cell: (typeof cells)[number]; color: string; ink: string; kind: string }>[]>();
  for (const cell of cells) {
    const amount = Number(cell[value].to);
    if (!(amount > 0)) continue;
    const kind = spec.colorBy ? kindOf(spec, cell.row, cell.index) : (spec.name ?? "");
    const own = typeof spec.color === "function" ? spec.color(cell.row, cell.index) : spec.color;
    const tone = own ? { color: own, ink: inkOf(own) } : paint(kind);
    if (kind && !series.has(kind)) series.set(kind, { name: kind, color: tone.color, mark: "cell", hidden: hidden.has(kind) });
    if (!hidden.has(kind)) groups.set(kind, [...(groups.get(kind) ?? []), { item: { cell, kind, ...tone }, amount }]);
  }
  const sum = (pieces: readonly { amount: number }[]) => pieces.reduce((all, { amount }) => all + amount, 0);
  const whole = sum([...groups.values()].flat());
  const blocks = squarify([...groups.values()].map((pieces) => ({ item: pieces, amount: sum(pieces) })), { left: 0, top: 0, width: wide, height: 1 });
  const used = new Map<string, number>();
  const tiles = blocks.flatMap(({ item: pieces, ...block }) => squarify(pieces, block));
  const marks = tiles.map(({ item: { cell, color, ink, kind }, left, top, width, height }, at): CellMark => {
    const name = String(cell[shared].to ?? cell.index);
    const amount = Number(cell[value].to);
    const copies = used.get(name) ?? 0;
    used.set(name, copies + 1);
    return {
      key: copies ? `${name}~${copies}` : name,
      row: cell.row,
      index: cell.index,
      name: kind,
      series: kind,
      color,
      ink,
      heading: name,
      x: cell.x.to ?? undefined,
      y: cell.y.to ?? undefined,
      value: amount,
      label: text(amount),
      share: amount / whole,
      negative: false,
      active: false,
      slot: null,
      left: left / wide,
      top,
      order: tiles.length > 1 ? at / (tiles.length - 1) : 0,
      chance: chanceOf(cell.index),
      reach: 0,
      width: width / wide,
      height,
      heat: 1,
      cold: false
    };
  });
  return { marks, series: [...series.values()] };
}
