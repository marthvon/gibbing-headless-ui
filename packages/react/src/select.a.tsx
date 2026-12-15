"use client";

import type { CSSProperties, ReactNode } from "react";
import DropdownB from "./dropdown.b";
import { selectChevron, selectMenu, selectTrigger, type SelectOption } from "./_internal/select";
import { DropdownBPreset } from "./presets.client";
import { ify, type Content } from "./utils";

export type { SelectOption } from "./_internal/select";

export type SelectAProps = {
  label: string;
  options: readonly SelectOption[];
  value?: string;
  values?: readonly string[];
  multiple?: boolean;
  summary?: string;
  placeholder?: string;
  clearable?: boolean;
  error?: string | null;
  formId?: string;
  preset?: DropdownBPreset;
  style?: CSSProperties;
  className?: string;
  boxClass?: string;
  menuClass?: string;
  optionClass?: string;
  labelClass?: string;
  caption?: (text: string, invalid: boolean) => ReactNode;
  trigger?: (selected: SelectOption | undefined, shown: string) => ReactNode;
  option?: (option: SelectOption) => ReactNode;
  tick?: Content<[selected: boolean]>;
  chevron?: Content;
  onChange?: (value: string) => void;
  onToggle?: (value: string) => void;
};

export default function SelectA({
  label, options, value = "", values = [], multiple = false, summary = "", placeholder = "—", clearable = false, error,
  formId, preset = DropdownBPreset.BOTTOM, style, className, boxClass, menuClass, optionClass, labelClass, caption, trigger, option, tick, chevron, onChange, onToggle
}: SelectAProps) {
  const selected = multiple ? undefined : options.find((choice) => choice.value === value);
  const empty = multiple ? values.length === 0 : !selected;
  const shown = multiple ? summary : (selected?.label ?? "");

  function pick(next: string, close: () => void) {
    if (multiple) {
      onToggle?.(next);
      return;
    }
    onChange?.(next);
    close();
  }

  const dropdown = (
    <DropdownB
      preset={preset}
      label={label}
      formId={formId}
      stretch
      className="select-dropdown"
      triggerClass="select-button"
      menuClass={ify("select-menu", menuClass)}
      menu={(close) => selectMenu({ options, values, multiple, clearable, placeholder, optionClass, option, tick, pick: (next) => pick(next, close) })}
    >
      {() => (
        <span className={ify("select-trigger select-a-box", boxClass)} data-empty={empty || undefined} data-invalid={error ? true : undefined}>
          {trigger ? trigger(selected, shown) : selectTrigger(selected, shown, option)}
          {selectChevron(chevron)}
        </span>
      )}
    </DropdownB>
  );

  return (
    <div className={ify("select-a", className)} style={style}>
      {dropdown}
      {caption ? caption(error || label, !!error) : <span className={ify(error ? "select-a-error" : "select-a-label", labelClass)}>{error || label}</span>}
    </div>
  );
}
