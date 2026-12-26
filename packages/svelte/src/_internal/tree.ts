export type TreeData<T> = { id: string; label: string; children?: readonly T[] };
export type TreeRow<T> = { node: T; depth: number; parent: string | undefined };
export type TreeMove = { focus?: string; expand?: string[]; collapse?: string; select?: boolean };

export function visibleRows<T extends TreeData<T>>(nodes: readonly T[], open: ReadonlySet<string>, depth = 0, parent?: string, rows: TreeRow<T>[] = []): TreeRow<T>[] {
  for (const node of nodes) {
    rows.push({ node, depth, parent });
    if (node.children && open.has(node.id)) visibleRows(node.children, open, depth + 1, node.id, rows);
  }
  return rows;
}

function pathTo<T extends TreeData<T>>(nodes: readonly T[], id: string): string[] | null {
  for (const node of nodes) {
    if (node.id === id) return [id];
    const path = node.children ? pathTo(node.children, id) : null;
    if (path) return [node.id, ...path];
  }
  return null;
}

export function tabStop<T extends TreeData<T>>(rows: readonly TreeRow<T>[], nodes: readonly T[], active: string | undefined, selected: string | undefined): string | undefined {
  const shown = (id: string | undefined) => id !== undefined && rows.some((row) => row.node.id === id);
  if (shown(active)) return active;
  const path = active === undefined ? null : pathTo(nodes, active);
  for (let at = (path?.length ?? 0) - 2; at >= 0; at--) if (shown(path![at])) return path![at];
  return shown(selected) ? selected : rows[0]?.node.id;
}

export function withOpen(expanded: readonly string[], ids: readonly string[], open: boolean): string[] {
  return open ? [...expanded, ...ids.filter((id) => !expanded.includes(id))] : expanded.filter((id) => !ids.includes(id));
}

export function treeKey<T extends TreeData<T>>(key: string, rows: readonly TreeRow<T>[], id: string, open: ReadonlySet<string>): TreeMove | null {
  const at = rows.findIndex((row) => row.node.id === id);
  if (at < 0) return null;
  const { node, parent } = rows[at];
  const shown = !!node.children && open.has(node.id);
  switch (key) {
    case "ArrowDown": return at + 1 < rows.length ? { focus: rows[at + 1].node.id } : {};
    case "ArrowUp": return at > 0 ? { focus: rows[at - 1].node.id } : {};
    case "Home": return { focus: rows[0].node.id };
    case "End": return { focus: rows[rows.length - 1].node.id };
    case "ArrowRight": return !node.children ? {} : !shown ? { expand: [node.id] } : node.children.length ? { focus: node.children[0].id } : {};
    case "ArrowLeft": return shown ? { collapse: node.id } : parent !== undefined ? { focus: parent } : {};
    case "Enter":
    case " ": return { select: true };
    case "*": return { expand: rows.filter((row) => row.parent === parent && row.node.children && !open.has(row.node.id)).map((row) => row.node.id) };
  }
  return null;
}

export class TypeAhead {
  private text = "";
  private timer: ReturnType<typeof setTimeout> | undefined;

  find<T extends TreeData<T>>(key: string, rows: readonly TreeRow<T>[], id: string): string | undefined {
    clearTimeout(this.timer);
    this.timer = setTimeout(() => (this.text = ""), 500);
    this.text += key.toLowerCase();
    const from = rows.findIndex((row) => row.node.id === id) + (this.text.length === 1 ? 1 : 0);
    for (let step = 0; step < rows.length; step++) {
      const row = rows[(from + step) % rows.length];
      if (row.node.label.toLowerCase().startsWith(this.text)) return row.node.id;
    }
    return undefined;
  }

  stop() {
    clearTimeout(this.timer);
  }
}

export function itemOf(root: HTMLElement | null | undefined, target: EventTarget | null): HTMLElement | null {
  const item = target instanceof Element ? target.closest<HTMLElement>("[data-tree-item]") : null;
  return item && root?.contains(item) ? item : null;
}

export function focusItem(root: HTMLElement | null | undefined, id: string) {
  root?.querySelector<HTMLElement>(`[data-tree-item="${CSS.escape(id)}"]`)?.focus();
}
