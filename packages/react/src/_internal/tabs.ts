import type { KeyboardEvent, ReactNode } from "react";
import type { Content } from "../utils";

export type Tab = {
  key: string;
  label: Content<[active: boolean]>;
  panel: ReactNode | ((active: boolean) => ReactNode);
  disabled?: boolean;
};

export type Step = Tab & { summary?: string; done?: boolean };

export type StepState = "complete" | "current" | "upcoming";

export type TabListProps = {
  role: "tablist" | "navigation";
  "aria-label": string | undefined;
  "aria-orientation": "horizontal" | "vertical" | undefined;
  "data-orientation": "horizontal" | "vertical";
  onKeyDown: ((event: KeyboardEvent<HTMLElement>) => void) | undefined;
};

export type TabItemProps = {
  id: string;
  role: "tab" | undefined;
  "aria-controls": string;
  "aria-selected": boolean | undefined;
  "aria-current": "step" | undefined;
  tabIndex: number;
  disabled: boolean | undefined;
  "data-key": string;
  onClick: () => void;
};

export type TabHeaderProps<T extends Tab = Tab> = {
  tabs: readonly T[];
  index: number;
  listClass?: string;
  tabClass?: string;
  list: TabListProps;
  item: (tab: T, at: number) => TabItemProps;
};

export function roveTabs(key: string, list: HTMLElement, vertical: boolean): string | undefined {
  const tabs = Array.from(list.querySelectorAll<HTMLElement>('[role="tab"]:not(:disabled)'));
  if (tabs.length === 0) return;
  const at = tabs.indexOf(document.activeElement as HTMLElement);
  const next = key === (vertical ? "ArrowDown" : "ArrowRight") ? (at + 1) % tabs.length
    : key === (vertical ? "ArrowUp" : "ArrowLeft") ? (at <= 0 ? tabs.length : at) - 1
    : key === "Home" ? 0
    : key === "End" ? tabs.length - 1
    : -1;
  if (next === -1) return;
  tabs[next].focus();
  return tabs[next].dataset.key;
}

export function stepState(step: Step, at: number, index: number): StepState {
  if (at === index) return "current";
  return (step.done ?? at < index) ? "complete" : "upcoming";
}

export function stepOffset(sections: readonly (HTMLElement | null | undefined)[], at: number): number {
  const first = sections.find((section) => section);
  const section = sections[at];
  return section && first ? section.offsetTop - first.offsetTop : 0;
}

export function spyStep(body: HTMLElement, sections: readonly (HTMLElement | null | undefined)[], steps: readonly Step[]): string | undefined {
  const line = body.scrollTop + body.clientHeight / 4;
  const end = body.scrollTop + body.clientHeight >= body.scrollHeight - 1;
  let found: string | undefined;
  for (let at = 0; at < steps.length; at++) {
    if (!sections[at] || steps[at].disabled) continue;
    if (found === undefined || end || stepOffset(sections, at) <= line) found = steps[at].key;
  }
  return found;
}

export function tabPanel(tab: Tab, active: boolean): ReactNode {
  return typeof tab.panel === "function" ? tab.panel(active) : tab.panel;
}

export function pinnedTabs(total: number, width: number, column: number, most: number): number {
  const columns = Math.max(1, Math.floor(width / column));
  return Math.max(0, Math.min(most, columns >= total ? total : columns - 1));
}

export function groupActive(rest: readonly Tab[], active: string | undefined): string | undefined {
  return rest.some((tab) => tab.key === active) ? active : rest.find((tab) => !tab.disabled)?.key;
}
