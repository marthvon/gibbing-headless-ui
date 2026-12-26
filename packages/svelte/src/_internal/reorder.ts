export type SortablePlace = { list: string; index: number };
export type SortableMove<T> = { item: T; key: string; from: SortablePlace; to: SortablePlace };

export function insertAt<T>(items: readonly T[], index: number, item: T): T[] {
  const next = [...items];
  next.splice(index, 0, item);
  return next;
}

export function reorder<T>(items: readonly T[], move: { from: SortablePlace; to: SortablePlace }): T[] {
  const next = [...items];
  const [moved] = next.splice(move.from.index, 1);
  if (moved !== undefined) next.splice(move.to.index, 0, moved);
  return next;
}

export function applyMove<T, L extends Record<string, readonly T[]>>(lists: L, move: SortableMove<T>): L {
  if (move.from.list === move.to.list) return { ...lists, [move.from.list]: reorder(lists[move.from.list] ?? [], move) };
  const source = [...(lists[move.from.list] ?? [])];
  const [moved] = source.splice(move.from.index, 1);
  return { ...lists, [move.from.list]: source, [move.to.list]: insertAt(lists[move.to.list] ?? [], move.to.index, moved ?? move.item) };
}
