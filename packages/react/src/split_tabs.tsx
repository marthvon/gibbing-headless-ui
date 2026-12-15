"use client";

import type { ReactNode } from "react";
import { useEffect, useRef, useState } from "react";
import { observeSize, unobserveSize } from "./_internal/resize";
import { groupActive, pinnedTabs, type Tab } from "./_internal/tabs";
import { ify } from "./utils";

export type TabGroup = { tabs: readonly Tab[]; active: string | undefined; onChange: (key: string) => void };

export type SplitTabsProps = {
  tabs: readonly Tab[];
  active?: string;
  defaultActive?: string;
  onChange?: (key: string) => void;
  columnWidth?: number;
  maxPinned?: number;
  className?: string;
  columnClass?: string;
  group: (group: TabGroup, pinned: boolean) => ReactNode;
};

export default function SplitTabs({
  tabs, active, defaultActive, onChange, columnWidth = 20, maxPinned = Infinity, className, columnClass, group
}: SplitTabsProps) {
  const root = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  const [chosen, setChosen] = useState(defaultActive);
  const current = active ?? chosen;
  const pinned = width ? pinnedTabs(tabs.length, width, columnWidth, maxPinned) : 0;
  const rest = tabs.slice(pinned);

  useEffect(() => {
    const node = root.current;
    if (!node) return;
    observeSize(node, (entry, rem) => setWidth(entry.contentRect.width / rem));
    return () => unobserveSize(node);
  }, []);

  function pick(key: string) {
    setChosen(key);
    onChange?.(key);
  }

  return (
    <div ref={root} className={ify("split-tabs", className)}>
      {tabs.slice(0, pinned).map((tab) => (
        <div key={tab.key} className={ify("split-tabs-column", columnClass)} data-pinned>{group({ tabs: [tab], active: tab.key, onChange: pick }, true)}</div>
      ))}
      {rest.length ? (
        <div key="--split-tabs-group" className={ify("split-tabs-column", columnClass)}>{group({ tabs: rest, active: groupActive(rest, current), onChange: pick }, false)}</div>
      ) : null}
    </div>
  );
}
