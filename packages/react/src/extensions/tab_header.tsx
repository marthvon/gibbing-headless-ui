import type { TabHeaderProps } from "../_internal/tabs";
import { ify } from "../utils";

export type { TabHeaderProps, TabItemProps, TabListProps } from "../_internal/tabs";

export default function TabHeader({ tabs, index, listClass, tabClass, list, item }: TabHeaderProps) {
  return (
    <div {...list} className={ify("tabs-list", listClass)}>
      {tabs.map((tab, at) => (
        <button key={tab.key} type="button" {...item(tab, at)} className={ify("tabs-tab", tabClass)}>
          {typeof tab.label === "function" ? tab.label(at === index) : tab.label}
        </button>
      ))}
    </div>
  );
}
