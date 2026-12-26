"use client";

import type { CSSProperties, FocusEvent, KeyboardEvent, MouseEvent, ReactNode } from "react";
import { useEffect, useRef, useState } from "react";
import { TypeAhead, focusItem, itemOf, tabStop, treeKey, visibleRows, withOpen, type TreeData } from "./_internal/tree";
import { ify } from "./utils";

export type { TreeData } from "./_internal/tree";
export type TreeItem = {
  role: "treeitem";
  tabIndex: 0 | -1;
  "aria-level": number;
  "aria-setsize": number;
  "aria-posinset": number;
  "aria-expanded": boolean | undefined;
  "aria-selected": true | undefined;
  "data-tree-item": string;
};
export type TreeNodeContext<T> = {
  node: T;
  item: TreeItem;
  depth: number;
  branch: boolean;
  expanded: boolean;
  selected: boolean;
  toggle: (open?: boolean) => void;
  select: () => void;
  children: (() => ReactNode) | undefined;
};

export type TreeProps<T extends TreeData<T>> = {
  label: string;
  nodes: readonly T[];
  expanded?: readonly string[];
  selected?: string;
  className?: string;
  groupClass?: string;
  node?: (context: TreeNodeContext<T>) => ReactNode;
  onExpand?: (expanded: string[], node: T, open: boolean) => void;
  onSelect?: (node: T) => void;
};

const NONE: readonly string[] = [];

function defaultNode<T extends TreeData<T>>({ node, item, branch, expanded, toggle, children }: TreeNodeContext<T>) {
  return (
    <>
      <div {...item} className="tree-row" onClick={branch ? () => toggle() : undefined}>
        <span className="tree-chevron" aria-hidden="true">
          {branch ? <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m8 5 5 5-5 5" /></svg> : null}
        </span>
        <span className="tree-label">{node.label}</span>
      </div>
      {expanded && children ? children() : null}
    </>
  );
}

export default function Tree<T extends TreeData<T>>({ label, nodes, expanded, selected, className, groupClass, node = defaultNode, onExpand, onSelect }: TreeProps<T>) {
  const root = useRef<HTMLUListElement>(null);
  const [ownExpanded, setOwnExpanded] = useState<readonly string[]>(NONE);
  const [ownSelected, setOwnSelected] = useState<string>();
  const [active, setActive] = useState<string>();
  const pending = useRef<string>();
  const typeahead = useRef<TypeAhead>();
  typeahead.current ??= new TypeAhead();
  const current = expanded ?? ownExpanded;
  const chosen = selected ?? ownSelected;
  const open = new Set(current);
  const rows = visibleRows(nodes, open);
  const stop = tabStop(rows, nodes, active, chosen);

  useEffect(() => () => typeahead.current?.stop(), []);
  useEffect(() => {
    if (pending.current === undefined) return;
    focusItem(root.current, pending.current);
    pending.current = undefined;
  });

  function setOpen(entries: readonly T[], shown: boolean) {
    const changed = entries.filter((entry) => open.has(entry.id) !== shown);
    if (!changed.length) return;
    let next = [...current];
    for (const entry of changed) {
      next = withOpen(next, [entry.id], shown);
      onExpand?.(next, entry, shown);
    }
    if (expanded === undefined) setOwnExpanded(next);
  }

  function select(entry: T) {
    setActive(entry.id);
    if (selected === undefined) setOwnSelected(entry.id);
    onSelect?.(entry);
  }

  function focus(id: string) {
    setActive(id);
    pending.current = id;
    focusItem(root.current, id);
  }

  function pressed(event: KeyboardEvent<HTMLUListElement>) {
    const target = event.target;
    if (!(target instanceof HTMLElement) || !target.hasAttribute("data-tree-item") || event.altKey || event.ctrlKey || event.metaKey) return;
    const id = target.dataset.treeItem!;
    if (event.key.length === 1 && event.key !== " " && event.key !== "*") {
      const found = typeahead.current!.find(event.key, rows, id);
      if (found !== undefined) focus(found);
      return;
    }
    const move = treeKey(event.key, rows, id, open);
    if (!move) return;
    event.preventDefault();
    const row = rows.find((entry) => entry.node.id === id);
    if (move.expand) setOpen(rows.filter((entry) => move.expand!.includes(entry.node.id)).map((entry) => entry.node), true);
    if (move.collapse && row) setOpen([row.node], false);
    if (move.select && row) select(row.node);
    if (move.focus !== undefined) focus(move.focus);
  }

  function clicked(event: MouseEvent<HTMLUListElement>) {
    const item = itemOf(root.current, event.target);
    const row = item && rows.find((entry) => entry.node.id === item.dataset.treeItem);
    if (row) select(row.node);
  }

  function entered(event: FocusEvent<HTMLUListElement>) {
    const item = itemOf(root.current, event.target);
    if (item) setActive(item.dataset.treeItem);
  }

  function level(entries: readonly T[], depth: number): ReactNode {
    return entries.map((entry, index) => {
      const branch = !!entry.children;
      const shown = branch && open.has(entry.id);
      return (
        <li key={entry.id} role="none" className="tree-node" style={{ "--tree-depth": depth } as CSSProperties}>
          {node({
            node: entry,
            item: {
              role: "treeitem",
              tabIndex: entry.id === stop ? 0 : -1,
              "aria-level": depth + 1,
              "aria-setsize": entries.length,
              "aria-posinset": index + 1,
              "aria-expanded": branch ? shown : undefined,
              "aria-selected": entry.id === chosen ? true : undefined,
              "data-tree-item": entry.id,
            },
            depth,
            branch,
            expanded: shown,
            selected: entry.id === chosen,
            toggle: (next?: boolean) => setOpen([entry], next ?? !open.has(entry.id)),
            select: () => select(entry),
            children: branch ? () => <ul role="group" className={ify("tree-group", groupClass)}>{level(entry.children ?? [], depth + 1)}</ul> : undefined,
          })}
        </li>
      );
    });
  }

  return (
    <ul ref={root} role="tree" aria-label={label} className={ify("tree", className)} onKeyDown={pressed} onClick={clicked} onFocus={entered}>
      {level(nodes, 0)}
    </ul>
  );
}
