"use client";

import type { ReactNode } from "react";
import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { SortablePreset } from "./presets.client";
import { SortableController, defaultMessages, preview, sortableHub, type SortableAxis, type SortableEntry, type SortableList, type SortableMessages, type SortableMove } from "./_internal/sortable";
import { ify, type Content } from "./utils";

export type { SortableMessages, SortableMove, SortablePlace } from "./_internal/sortable";
export type SortableHandle = {
  "data-sortable-handle"?: string;
  draggable?: "true";
  tabIndex: 0 | -1;
  role?: "button";
  "aria-describedby"?: string;
  "aria-pressed"?: boolean;
};
export type SortableItemContext = { index: number; handle: SortableHandle; lifted: boolean };
export type SortableGhostContext = { index: number; width: number; height: number };

export type SortableProps<T> = {
  label: string;
  items: readonly T[];
  itemKey: (item: T) => string | number;
  itemLabel?: (item: T) => string;
  name?: string;
  group?: string;
  preset?: SortablePreset;
  edge?: number;
  messages?: Partial<SortableMessages<T>>;
  className?: string;
  listClass?: string;
  itemClass?: string | ((item: T, index: number) => string | false | null | undefined);
  item: (item: T, context: SortableItemContext) => ReactNode;
  ghost?: (item: T, context: SortableGhostContext) => ReactNode;
  empty?: Content;
  onMove?: (move: SortableMove<T>) => void;
};

export default function Sortable<T>({
  label, items, itemKey, itemLabel, name, group, preset = SortablePreset.VERTICAL, edge = 48, messages,
  className, listClass, itemClass, item, ghost, empty, onMove
}: SortableProps<T>) {
  const instructionsId = "--tw-sortable-" + useId();
  const listName = name ?? label;
  const axis: SortableAxis = preset === SortablePreset.HORIZONTAL ? "x" : "y";
  const words = { ...defaultMessages(itemLabel ?? ((entry: T) => String(itemKey(entry)))), ...messages } as SortableMessages<T>;
  const root = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const [spoken, setSpoken] = useState("");
  const drag = useSyncExternalStore(sortableHub.subscribe, sortableHub.snapshot, sortableHub.snapshot);
  const latest = useRef({ listName, group, label, axis, edge, items, itemKey, words, onMove });
  latest.current = { listName, group, label, axis, edge, items, itemKey, words, onMove };
  const self = useRef<SortableList>();
  const sortable = (self.current ??= {
    name: () => latest.current.listName,
    group: () => latest.current.group,
    label: () => latest.current.label,
    axis: () => latest.current.axis,
    edge: () => latest.current.edge,
    root: () => root.current,
    items: () => list.current,
    keys: () => latest.current.items.map((entry) => String(latest.current.itemKey(entry))),
    itemOf: (key) => latest.current.items.find((entry) => String(latest.current.itemKey(entry)) === key),
    messages: () => latest.current.words,
    say: (text) => setSpoken((last) => (last.endsWith("\u00a0") ? text : `${text}\u00a0`)),
    release: (move) => latest.current.onMove?.(move as SortableMove<T>),
    receive: () => {},
  });
  const controller = useRef<SortableController>();
  controller.current ??= new SortableController(sortable);

  useEffect(() => {
    const stop = sortableHub.register(sortable);
    return () => {
      stop();
      controller.current?.stop();
    };
  }, []);

  const entries = preview(items, itemKey, listName, drag);
  const classOf = (entry: T, index: number) => (typeof itemClass === "function" ? itemClass(entry, index) : itemClass);
  const context = (entry: SortableEntry<T>): SortableItemContext => ({
    index: entry.index,
    handle: { "data-sortable-handle": entry.key, draggable: "true", tabIndex: 0, role: "button", "aria-describedby": instructionsId, "aria-pressed": entry.kind === "lifted" },
    lifted: entry.kind === "lifted",
  });

  return (
    <div ref={root} className={ify("sortable", preset, className)} data-sortable-list=""
      onPointerDown={(event) => controller.current!.pointerdown(event.nativeEvent)} onKeyDown={(event) => controller.current!.keydown(event.nativeEvent)}
      onBlur={(event) => controller.current!.focusout(event.nativeEvent)} onDragStart={(event) => controller.current!.dragstart(event.nativeEvent)}
      onDragEnter={(event) => controller.current!.dragover(event.nativeEvent)} onDragOver={(event) => controller.current!.dragover(event.nativeEvent)}
      onDrop={(event) => controller.current!.drop(event.nativeEvent)} onDragEnd={() => controller.current!.dragend()}>
      <ul ref={list} className={ify("sortable-items", listClass)} aria-label={label}>
        {entries.map((entry) => entry.kind === "ghost" ? (ghost ? (
          <li key={entry.key} className="sortable-ghost" data-sortable-ghost="" aria-hidden="true">
            {ghost(entry.item, { index: entry.index, width: entry.width, height: entry.height })}
          </li>
        ) : (
          <li key={entry.key} className="sortable-ghost sortable-ghost-box" data-sortable-ghost="" aria-hidden="true"
            style={axis === "y" ? { height: `${entry.height}px` } : { width: `${entry.width}px` }} />
        )) : (
          <li key={entry.key} className={ify("sortable-item", classOf(entry.item, entry.index))} data-sortable-item={entry.key}
            hidden={entry.kind === "hidden"} data-lifted={entry.kind === "lifted" ? "" : undefined}>
            {item(entry.item, context(entry))}
          </li>
        ))}
      </ul>
      {entries.some((entry) => entry.kind !== "hidden") || !empty ? null : typeof empty === "function" ? empty() : <p className="sortable-empty">{empty}</p>}
      <p id={instructionsId} hidden>{words.instructions}</p>
      <p className="sr-only" aria-live="assertive" aria-atomic="true">{spoken}</p>
    </div>
  );
}
