"use client";

import type { CSSProperties, ReactNode } from "react";
import { useId, useRef, useState } from "react";
import { ify } from "./utils";
import { TabPreset } from "./presets.client";
import { usePresence } from "./_internal/mount";
import { roveTabs, tabPanel, type Tab, type TabHeaderProps } from "./_internal/tabs";
import TabHeader from "./extensions/tab_header";

export type { Tab, TabHeaderProps } from "./_internal/tabs";

export default function TabA({
  tabs, active, defaultActive, onChange, mount = "always", preset = TabPreset.SLIDE_Y, label,
  vertical = false, className, listClass, tabClass, panelsClass, panelClass, header
}: {
  tabs: readonly Tab[];
  active?: string;
  defaultActive?: string;
  onChange?: (key: string) => void;
  mount?: "always" | "lazy" | "shown";
  preset?: TabPreset;
  label?: string;
  vertical?: boolean;
  className?: string;
  listClass?: string;
  tabClass?: string;
  panelsClass?: string;
  panelClass?: string;
  header?: (props: TabHeaderProps) => ReactNode;
}) {
  const base = "--tw-tabs-" + useId();
  const [chosen, choose] = useState(defaultActive);
  const current = (tabs.find((tab) => tab.key === (active ?? chosen)) ?? tabs[0])?.key ?? null;
  const index = tabs.findIndex((tab) => tab.key === current);
  const panels = useRef<(HTMLDivElement | null)[]>([]);
  const presence = usePresence(current, mount, (key) => panels.current[tabs.findIndex((tab) => tab.key === key)]);

  function select(key: string) {
    if (key === current) return;
    choose(key);
    onChange?.(key);
  }

  const heading: TabHeaderProps = {
    tabs,
    index,
    listClass,
    tabClass,
    list: {
      role: "tablist", "aria-label": label, "aria-orientation": vertical ? "vertical" : "horizontal", "data-orientation": vertical ? "vertical" : "horizontal",
      onKeyDown: (event) => {
        const key = roveTabs(event.key, event.currentTarget, vertical);
        if (key === undefined) return;
        event.preventDefault();
        select(key);
      }
    },
    item: (tab, at) => ({
      id: `${base}-tab-${at}`,
      role: "tab",
      "aria-controls": `${base}-panel-${at}`,
      "aria-selected": at === index,
      "aria-current": undefined,
      tabIndex: at === index ? 0 : -1,
      disabled: tab.disabled,
      "data-key": tab.key,
      onClick: () => select(tab.key)
    })
  };

  return (
    <div className={ify("tabs", preset, vertical && "tabs-vertical", className)}>
      {header ? header(heading) : <TabHeader {...heading} />}
      <div className={ify("tabs-panels", panelsClass)}>
        {tabs.map((tab, at) => (
          <div key={tab.key} ref={(node) => { panels.current[at] = node; }} role="tabpanel" tabIndex={-1} id={`${base}-panel-${at}`} aria-labelledby={`${base}-tab-${at}`} data-active={at === index || undefined}
            style={{ "--tab-offset": Math.sign(at - index) } as CSSProperties} className={ify("tabs-panel", panelClass)}>
            {presence.mounted(mount, tab.key) && tabPanel(tab, at === index)}
          </div>
        ))}
      </div>
    </div>
  );
}
