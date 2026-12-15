import type { ReactNode } from "react";
import { ify, type Content } from "../utils";

export type SelectOption = { value: string; label: string };

export function selectMenu({ options, values, multiple, clearable, placeholder, optionClass, option, tick, pick }: {
  options: readonly SelectOption[];
  values: readonly string[];
  multiple: boolean;
  clearable: boolean;
  placeholder: string;
  optionClass?: string;
  option?: (option: SelectOption) => ReactNode;
  tick?: Content<[selected: boolean]>;
  pick: (value: string) => void;
}) {
  const menu = options.map((choice) => {
    const on = values.includes(choice.value);
    return (
      <button
        key={`option-${choice.value}`}
        type="button"
        className={ify("select-option", optionClass)}
        aria-pressed={multiple ? on : undefined}
        onClick={() => pick(choice.value)}
      >
        {multiple ? (typeof tick === "function" ? tick(on) : <span className="select-tick">{on ? tick ?? "✓" : ""}</span>) : null}
        {option ? option(choice) : choice.label}
      </button>
    );
  });
  if (clearable && !multiple)
    menu.unshift(
      <button key="clear" type="button" className={ify("select-option", optionClass)} onClick={() => pick("")}>{placeholder}</button>
    );
  return menu;
}

export function selectChevron(chevron: Content | undefined) {
  if (typeof chevron === "function") return chevron();
  return (
    <span className="select-chevron" aria-hidden="true">
      {chevron ?? <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-4"><path d="m5 8 5 5 5-5" /></svg>}
    </span>
  );
}

export function selectTrigger(selected: SelectOption | undefined, shown: string, option?: (option: SelectOption) => ReactNode) {
  return option && selected ? option(selected) : <span className="select-value" title={shown}>{shown}</span>;
}
